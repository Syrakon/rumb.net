#!/bin/bash
# rumb's installer, served as https://rumb.net/install.sh
#
#   curl -fsSL https://rumb.net/install.sh | bash
#   curl -fsSL https://rumb.net/install.sh | bash -s -- --prefix DIR
#   curl -fsSL https://rumb.net/install.sh | bash -s -- --uninstall
#
# It asks rumb's server which release is on offer, and believes it only if one
# of the keys below signed it: the same keys rumb checks its own updates with.
# The file is downloaded, checked against the SHA-256 the signed release names,
# and handed to the install.sh written out further down, which installs it in
# ~/.local/lib/rumb, where rumb then updates itself. Nothing here needs root.
#
# Written by packaging/release/web-installer.sh from web-install.sh.in.
#
# Everything is inside main, called on the last line: a download cut short
# runs nothing.

url=https://syrakon-api.svitrio.com/api/p/rumb/releases
trusted=KjpXqhcGE6Fnc8fyRING6QWHr2pPgCFRmRfkzk7avBo=,DPgKbrTSNtUFmlNKMbIRHae+61zVS4l+egraLErfOn8=
channel=stable
platform=linux-x86_64

fail() { echo "rumb: $*" >&2; exit 1; }
say() { echo "rumb: $*"; }

usage() {
    echo "usage: install.sh [--prefix DIR]     install rumb, by default in ~/.local/lib/rumb"
    echo "       install.sh --uninstall [--prefix DIR]"
}

main() {
    set -euo pipefail
    local arg next= uninstall=
    for arg in "$@"; do
        if [ -n "$next" ]; then next=; continue; fi
        case $arg in
            --uninstall) uninstall=1 ;;
            --prefix) next=1 ;;
            --prefix=*) ;;
            -h | --help) usage; return 0 ;;
            *) usage >&2; fail "unknown argument $arg" ;;
        esac
    done
    [ -z "$next" ] || fail "--prefix needs a folder"
    [ "$(id -u)" != 0 ] || fail "run this as yourself, not as root: rumb is installed for one user"

    work=$(mktemp -d)
    trap 'rm -r -- "$work"' EXIT
    mkdir -- "$work/files"
    write_files "$work/files"

    if [ -n "$uninstall" ]; then
        bash "$work/files/install.sh" "$@"
        return 0
    fi

    [ "$(uname -s)-$(uname -m)" = Linux-x86_64 ] || fail "rumb is only built for Linux on x86_64 for now"
    local tool missing=
    for tool in curl openssl python3 zstd sha256sum flock; do
        command -v "$tool" > /dev/null || missing="$missing $tool"
    done
    [ -z "$missing" ] || fail "this needs$missing: install them with the package manager, and try again"
    # Ed25519 over the bytes as they are came with OpenSSL 3.
    openssl pkeyutl -help 2>&1 | grep -q -- -rawin || fail "OpenSSL is too old to check the release: 3.0 or later is needed"

    say "asking which rumb is on offer"
    local code
    code=$(curl -sS -o "$work/envelope.json" -w '%{http_code}' "$url/$channel/$platform") \
        || fail "cannot reach $url"
    [ "$code" = 200 ] || fail "there is no rumb on offer right now (HTTP $code)"

    # The manifest as it was signed, and each signature in a file of its own.
    python3 -I - "$work" <<'P' || fail "the server's answer is not a release"
import base64, json, pathlib, sys
work = pathlib.Path(sys.argv[1])
envelope = json.loads((work / "envelope.json").read_text())
(work / "signed").write_bytes(b"rumb-release-v1\n" + envelope["manifest"].encode())
for i, signature in enumerate(envelope["signatures"]):
    (work / f"signature.{i}").write_bytes(base64.b64decode(signature))
P
    local good= key signature keys
    IFS=, read -ra keys <<< "$trusted"
    for key in "${keys[@]}"; do
        # An Ed25519 public key in DER is this header and its 32 bytes.
        { printf '\x30\x2a\x30\x05\x06\x03\x2b\x65\x70\x03\x21\x00'; base64 -d <<< "$key"; } > "$work/public.der"
        for signature in "$work"/signature.*; do
            [ -e "$signature" ] || continue
            if openssl pkeyutl -verify -rawin -pubin -keyform DER -inkey "$work/public.der" \
                -in "$work/signed" -sigfile "$signature" > /dev/null 2>&1; then good=1; fi
        done
    done
    [ -n "$good" ] || fail "no key of rumb's signed the release on offer: it is not installed"

    local fields version sha256 size
    fields=$(python3 -I - "$work" "$channel" "$platform" <<'P'
import json, pathlib, re, sys
work, channel, platform = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3]
manifest = json.loads((work / "signed").read_bytes().split(b"\n", 1)[1])
if (manifest["channel"], manifest["platform"]) != (channel, platform):
    sys.exit(f"rumb: the release is for {manifest['channel']}/{manifest['platform']}")
version, sha256, size = manifest["version"], manifest["file_sha256"], manifest["file_size"]
if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?", version):
    sys.exit(f"rumb: {version!r} is no version")
if not re.fullmatch(r"[0-9a-f]{64}", sha256) or not isinstance(size, int):
    sys.exit("rumb: the release names no file")
print(version, sha256, size)
P
    ) || fail "the release cannot be installed"
    read -r version sha256 size <<< "$fields"

    say "downloading rumb $version ($((size / 1048576)) MB)"
    curl -fsS --progress-bar -o "$work/rumb.zst" "$url/files/$sha256" \
        || fail "the download failed: try again in a while"
    [ "$(sha256sum "$work/rumb.zst" | cut -d ' ' -f 1)" = "$sha256" ] \
        || fail "the file downloaded is not the one that was signed: it is not installed"

    bash "$work/files/install.sh" "$@" "$work/rumb.zst"
}

# install.sh, the menu entry and the icon, as they are in rumb's packaging.
write_files() {
    cat > "$1/install.sh" <<'RUMB_EMBEDDED_END'
#!/bin/bash
# install.sh [--prefix DIR] [BINARY]: install rumb in a folder of the user's,
# where it updates itself.
# install.sh --uninstall [--prefix DIR]: take it away again.
#
# The folder (DIR, by default ~/.local/lib/rumb) is laid out as rumb expects to
# find it to update itself (Place::of in crates/rumb-shell/src/updates.rs):
#   DIR/versions/VERSION/rumb   one folder for each version
#   DIR/current                 a link to the one in use
# A menu entry and a link in ~/.local/bin start DIR/current/rumb.
#
# BINARY is the build to install, packed with zstd or not; by default the rumb
# or rumb.zst beside this script. Installing again, the same version or another,
# only moves the link: the version before stays to go back to.
#
# Before anything is written, the libraries rumb is linked to and the
# GStreamer plugins it uses are looked for. A missing library stops the
# install, as rumb could not start; a missing plugin is only reported, as what
# is lost is some video, audio or calls.
#
# Nothing here needs root, and the user's data (~/.local/share/rumb) is never
# touched, not even to uninstall.
set -euo pipefail

here=$(dirname "$(readlink -f "$0")")
data_home=${XDG_DATA_HOME:-$HOME/.local/share}
root=$HOME/.local/lib/rumb
applications=$data_home/applications
icons=$data_home/icons/hicolor/256x256/apps
bin_dir=$HOME/.local/bin

fail() { echo "install: $*" >&2; exit 1; }
say() { echo "install: $*"; }

uninstall=
binary=
while [ $# -gt 0 ]; do
    case $1 in
        --uninstall) uninstall=1 ;;
        --prefix) [ $# -ge 2 ] || fail "--prefix needs a folder"; root=$2; shift ;;
        --prefix=*) root=${1#--prefix=} ;;
        -h | --help) sed -n '2,/^set /p' "$0" | sed '$d; s/^# \{0,1\}//'; exit 0 ;;
        -*) fail "unknown option $1" ;;
        *) [ -z "$binary" ] || fail "one binary at a time"; binary=$1 ;;
    esac
    shift
done

# The menu entry runs the path as it is: keep to what needs no quoting there.
case $root in
    /*) ;;
    *) root=$PWD/$root ;;
esac
case $root in
    *[!A-Za-z0-9/._+-]*) fail "the folder may only have letters, digits and / . _ + - in it: $root" ;;
esac
root=${root%/}
[ -n "$root" ] || fail "the folder cannot be /"

desktop=$applications/rumb.desktop
icon=$icons/rumb.png
bin_link=$bin_dir/rumb

# Whether $1 is a link to a path in $root.
points_into_root() {
    [ -L "$1" ] && case $(readlink "$1") in "$root"/*) true ;; *) false ;; esac
}

refresh_menus() {
    # Only refreshes caches the desktop rebuilds by itself sooner or later: a
    # failure here leaves the install as it is, and is reported.
    if command -v update-desktop-database > /dev/null; then
        update-desktop-database -q "$applications" || say "update-desktop-database failed; the menu may take a while to show the change"
    fi
}

if [ -n "$uninstall" ]; then
    [ -L "$root/current" ] && [ -d "$root/versions" ] || fail "$root is no install of rumb's"
    points_into_root "$bin_link" && rm -- "$bin_link"
    if [ -f "$desktop" ] && grep -q "^Exec=$root/current/rumb" "$desktop"; then
        rm -f -- "$desktop" "$icon"
        refresh_menus
    fi
    rm -r -- "${root:?}/versions" "${root:?}/current"
    rm -f -- "$root/updates.json" "$root/.current.new"
    rmdir -- "$root" 2> /dev/null || say "$root is left: it has files that are not rumb's"
    say "rumb is uninstalled. Its data, in $data_home/rumb, is still there."
    exit 0
fi

work=$(mktemp -d)
trap 'rm -r -- "$work"' EXIT

# The build to install, unpacked.
if [ -z "$binary" ]; then
    if [ -f "$here/rumb" ]; then binary=$here/rumb
    elif [ -f "$here/rumb.zst" ]; then binary=$here/rumb.zst
    else fail "no rumb beside this script: say which binary to install"
    fi
fi
[ -f "$binary" ] || fail "no file $binary"
if [ "$(head -c 4 "$binary" | od -An -tx1 | tr -d ' ')" = 28b52ffd ]; then
    command -v zstd > /dev/null || fail "$binary is packed with zstd, and there is no zstd to unpack it"
    zstd -q -d "$binary" -o "$work/rumb"
else
    cp -- "$binary" "$work/rumb"
fi
chmod 755 "$work/rumb"
[ "$(head -c 4 "$work/rumb" | od -An -tx1 | tr -d ' ')" = 7f454c46 ] || fail "$binary is no program"

# The libraries it is linked to. ldd only reads, for a program in the usual
# format: it does not run it.
gst_lib=
if command -v ldd > /dev/null; then
    ldd "$work/rumb" > "$work/ldd" 2>&1 || fail "rumb does not run here: $(head -n 3 "$work/ldd")"
    missing=$(awk '/not found/ { print $1 }' "$work/ldd")
    if [ -n "$missing" ]; then
        echo "install: these libraries are missing, and rumb cannot start without them:" >&2
        sed 's/^/  /' <<< "$missing" >&2
        fail "install them with the package manager, and try again"
    fi
    gst_lib=$(awk '$1 ~ /^libgstreamer-1\.0\.so/ { print $3 }' "$work/ldd")
else
    say "there is no ldd: the libraries are not looked for"
fi

# It has to say its version, which names its folder.
answer=$(timeout 20 "$work/rumb" --version 2>&1) || fail "rumb does not start here: $answer"
version=${answer#rumb }
[[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$ ]] \
    || fail "rumb did not say its version, but: $answer"

# The GStreamer plugins, which are loaded as they are needed: their absence
# shows only when a page plays something.
os_family() {
    local id= id_like=
    if [ -r /etc/os-release ]; then
        id=$(. /etc/os-release && echo "${ID:-}")
        id_like=$(. /etc/os-release && echo "${ID_LIKE:-}")
    fi
    case " $id $id_like " in
        *" arch "*) echo arch ;;
        *" debian "* | *" ubuntu "*) echo debian ;;
        *" fedora "* | *" rhel "*) echo fedora ;;
        *) echo other ;;
    esac
}
# The package each group of plugins comes in.
package() {
    case $(os_family)/$1 in
        arch/base) echo gst-plugins-base ;;
        arch/gl) echo gst-plugins-base-libs ;;
        arch/good | arch/pulse) echo gst-plugins-good ;;
        arch/bad) echo gst-plugins-bad ;;
        arch/dav1d) echo gst-plugin-dav1d ;;
        arch/libav) echo gst-libav ;;
        debian/base) echo gstreamer1.0-plugins-base ;;
        debian/gl) echo gstreamer1.0-gl ;;
        debian/good) echo gstreamer1.0-plugins-good ;;
        debian/pulse) echo gstreamer1.0-pulseaudio ;;
        debian/bad | debian/dav1d) echo gstreamer1.0-plugins-bad ;;
        debian/libav) echo gstreamer1.0-libav ;;
        fedora/base | fedora/gl) echo gstreamer1-plugins-base ;;
        fedora/good | fedora/pulse) echo gstreamer1-plugins-good ;;
        fedora/bad | fedora/dav1d) echo gstreamer1-plugins-bad-free ;;
        fedora/libav) echo gstreamer1-plugin-libav ;;
        */*) echo "GStreamer's plugins-$1" ;;
    esac
}
# plugin group what-is-lost
plugins="
coreelements      base  video and audio
playback          base  video and audio
app               base  video and audio
audioconvert      base  audio
audioresample     base  audio
videoconvertscale base  video
opengl            gl    video
autodetect        good  audio
pulseaudio        pulse audio
interleave        good  Web Audio
audiobuffersplit  bad   Web Audio
proxy             bad   the camera and microphone
webrtc            bad   calls
opus              base  Opus audio
vpx               good  VP8 and VP9 video
dav1d             dav1d AV1 video
libav             libav H.264 video and AAC audio
"
plugin_dirs=${GST_PLUGIN_SYSTEM_PATH_1_0:-${GST_PLUGIN_SYSTEM_PATH:-}}
[ -n "$gst_lib" ] && plugin_dirs=$plugin_dirs:$(dirname "$gst_lib")/gstreamer-1.0
plugin_dirs=${GST_PLUGIN_PATH_1_0:-${GST_PLUGIN_PATH:-}}:$plugin_dirs
lost=
packages=
while read -r plugin group what; do
    [ -n "$plugin" ] || continue
    found=
    IFS=: read -ra dirs <<< "$plugin_dirs"
    for dir in "${dirs[@]}"; do
        [ -n "$dir" ] && [ -e "$dir/libgst$plugin.so" ] && found=1 && break
    done
    if [ -z "$found" ]; then
        lost="$lost  $plugin: $what"$'\n'
        case " $packages " in
            *" $(package "$group") "*) ;;
            *) packages="$packages $(package "$group")" ;;
        esac
    fi
done <<< "$plugins"
if [ -n "$gst_lib" ] && [ -n "$lost" ]; then
    echo "install: some GStreamer plugins are missing; without them rumb cannot play:"
    printf '%s' "$lost"
    echo "install: they come in:$packages"
elif [ -z "$gst_lib" ]; then
    say "GStreamer was not found, so its plugins are not looked for"
fi

# In place. The lock is the one rumb takes while it updates itself.
mkdir -p "$root/versions"
exec 9> "$root/versions/.lock"
flock -n 9 || fail "rumb is updating itself right now: try again in a while"

incoming=$root/versions/.incoming-install
rm -rf -- "${incoming:?}"
mkdir -- "$incoming"
cp -- "$work/rumb" "$incoming/rumb"
# Run once more from where it stays: the folder may be on a disk that does not
# run programs.
timeout 20 "$incoming/rumb" --version > /dev/null 2>&1 \
    || fail "rumb does not start from $root: is it on a disk mounted noexec?"

target=$root/versions/$version
if [ -e "$target" ]; then
    # The version may be running: its folder is moved aside, not emptied.
    rm -rf -- "${incoming:?}.old"
    mv -T -- "$target" "$incoming.old"
fi
mv -T -- "$incoming" "$target"
rm -rf -- "${incoming:?}.old"

previous=
[ -L "$root/current" ] && previous=$(readlink "$root/current")
ln -sfn "versions/$version" "$root/.current.new"
mv -T -- "$root/.current.new" "$root/current"
exec 9>&-

# The menu entry, and its icon.
mkdir -p "$applications" "$icons"
sed "s|^Exec=.*|Exec=$root/current/rumb %U|" "$here/rumb.desktop" > "$work/rumb.desktop"
grep -q "^Exec=$root/current/rumb %U\$" "$work/rumb.desktop" || fail "$here/rumb.desktop has no Exec line"
mv -- "$work/rumb.desktop" "$desktop"
cp -- "$here/rumb.png" "$icon"
refresh_menus

# The command, when nothing else is there under the name.
if [ -e "$bin_link" ] || [ -L "$bin_link" ]; then
    points_into_root "$bin_link" || say "$bin_link is not rumb's, and is left as it is"
else
    mkdir -p "$bin_dir"
    ln -s "$root/current/rumb" "$bin_link"
fi

case $previous in
    "") say "rumb $version is installed in $root" ;;
    "versions/$version") say "rumb $version is installed again in $root" ;;
    *) say "rumb $version is installed in $root, in place of ${previous#versions/}" ;;
esac
case ":$PATH:" in
    *":$bin_dir:"*) ;;
    *) say "$bin_dir is not in PATH: rumb starts from the menu, or as $root/current/rumb" ;;
esac
if command -v xdg-settings > /dev/null && [ "$(xdg-settings get default-web-browser 2> /dev/null)" != rumb.desktop ]; then
    say "to have it open links: xdg-settings set default-web-browser rumb.desktop"
fi
RUMB_EMBEDDED_END
    cat > "$1/rumb.desktop" <<'RUMB_EMBEDDED_END'
[Desktop Entry]
Type=Application
Name=rumb
GenericName=Web Browser
GenericName[es]=Navegador web
Comment=Browse the web
Comment[es]=Navega por la web
Exec=rumb %U
Icon=rumb
Terminal=false
Categories=Network;WebBrowser;
MimeType=text/html;application/xhtml+xml;x-scheme-handler/http;x-scheme-handler/https;
StartupNotify=true
RUMB_EMBEDDED_END
    base64 -d > "$1/rumb.png" <<'RUMB_EMBEDDED_END'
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
RUMB_EMBEDDED_END
}

main "$@"

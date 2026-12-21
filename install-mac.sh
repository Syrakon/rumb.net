#!/bin/bash
# rumb's installer for macOS, served as https://rumb.net/install-mac.sh
#
#   curl -fsSL https://rumb.net/install-mac.sh | bash
#   curl -fsSL https://rumb.net/install-mac.sh | bash -s -- --uninstall
#
# It downloads the disk image of one release, checks it against the SHA-256
# written below, and copies rumb.app to /Applications, or to ~/Applications
# when /Applications cannot be written. A file curl downloads is not put in
# quarantine, so macOS opens rumb without the warning a browser download gets.
#
# A stock Mac has no python3 and no OpenSSL that checks Ed25519, so unlike
# install.sh this does not check the release's signature: it trusts the
# SHA-256 below as much as the page of rumb.net that shows it.
#
# Written by packaging/release/web-installer-mac.sh from web-install-mac.sh.in,
# again for each new disk image. It runs in the bash 3.2 of macOS.
#
# Everything is inside main, called on the last line: a download cut short
# runs nothing.

url=https://syrakon-api.svitrio.com/api/p/rumb/releases
version=0.7.0
sha256=5becd35f2ea5fa15e896bb5e2056364220f7bb808bf34e3f6709bfee5be665b8
size=134980581

fail() { echo "rumb: $*" >&2; exit 1; }
say() { echo "rumb: $*"; }

usage() {
    echo "usage: install-mac.sh                install rumb $version in /Applications"
    echo "       install-mac.sh --uninstall    remove it; your data stays"
}

# The work folder, and the disk image while it is mounted in it.
work=
mounted=

clean_up() {
    if [ -n "$mounted" ]; then
        hdiutil detach -quiet "$mounted" || hdiutil detach -quiet -force "$mounted" ||
            echo "rumb: the disk image is still mounted at $mounted" >&2
    fi
    if [ -n "$work" ]; then rm -r -- "$work"; fi
}

# Where rumb.app is installed, if it is.
installed() {
    local dir
    for dir in /Applications "$HOME/Applications"; do
        if [ -d "$dir/rumb.app" ]; then echo "$dir"; return 0; fi
    done
    return 1
}

running() {
    pgrep -f '/rumb\.app/Contents/MacOS/rumb' > /dev/null
}

main() {
    set -euo pipefail
    local uninstall= arg
    for arg in "$@"; do
        case $arg in
            --uninstall) uninstall=1 ;;
            -h | --help) usage; return 0 ;;
            *) usage >&2; fail "unknown argument $arg" ;;
        esac
    done
    [ "$(uname -s)" = Darwin ] || fail "this is the installer for macOS; on Linux, use https://rumb.net/install.sh"
    [ "$(id -u)" != 0 ] || fail "run this as yourself, not with sudo"

    work=$(mktemp -d)
    trap clean_up EXIT

    local dir
    if [ -n "$uninstall" ]; then
        dir=$(installed) || { say "rumb is not installed"; return 0; }
        ! running || fail "quit rumb first, and run this again"
        # Moved into the work folder, which goes when this ends.
        mv -- "$dir/rumb.app" "$work/old.app"
        say "rumb is removed from $dir"
        say "your data stays in ~/Library/Application Support/rumb and ~/Library/Caches/rumb"
        return 0
    fi

    local major
    major=$(sw_vers -productVersion | cut -d . -f 1)
    [ "$major" -ge 13 ] 2> /dev/null || fail "rumb needs macOS 13 or later"
    case $(uname -m) in
        x86_64) ;;
        arm64)
            # rumb is built for Intel; Apple silicon runs it through Rosetta.
            /usr/bin/arch -x86_64 /usr/bin/true 2> /dev/null ||
                fail "rumb is built for Intel and needs Rosetta: install it with
    softwareupdate --install-rosetta --agree-to-license
and run this again"
            say "rumb is built for Intel and runs through Rosetta; on Apple silicon it has not been tried yet" ;;
        *) fail "rumb is not built for $(uname -m)" ;;
    esac

    if dir=$(installed); then
        ! running || fail "quit rumb first, and run this again"
    elif [ -w /Applications ]; then
        dir=/Applications
    else
        dir=$HOME/Applications
        mkdir -p -- "$dir"
    fi

    say "downloading rumb $version ($((size / 1048576)) MB)"
    # A connection cut halfway is picked up where it stopped, a few times.
    local tries=0 got=0
    : > "$work/rumb.dmg"
    while :; do
        if curl -fL --progress-bar -C - -o "$work/rumb.dmg" "$url/files/$sha256"; then break; fi
        got=$(wc -c < "$work/rumb.dmg" | tr -d ' ')
        tries=$((tries + 1))
        [ "$got" -lt "$size" ] && [ "$tries" -lt 6 ] || fail "the download failed: try again in a while"
        # On a line of its own, not after what is left of the progress bar.
        echo >&2
        say "the connection was cut at $((got / 1048576)) MB; going on in a few seconds"
        sleep 3
    done
    [ "$(wc -c < "$work/rumb.dmg" | tr -d ' ')" = "$size" ] &&
        [ "$(shasum -a 256 "$work/rumb.dmg" | cut -d ' ' -f 1)" = "$sha256" ] ||
        fail "the file downloaded is not rumb $version: it is not installed"

    mkdir -- "$work/image"
    hdiutil attach -quiet -nobrowse -readonly -noautoopen -mountpoint "$work/image" "$work/rumb.dmg" ||
        fail "macOS cannot open the disk image"
    mounted=$work/image
    [ -d "$work/image/rumb.app" ] || fail "the disk image has no rumb.app"

    say "copying rumb.app to $dir"
    ditto "$work/image/rumb.app" "$work/rumb.app" || fail "cannot copy rumb.app"
    # The old copy goes to the work folder first, so a failure leaves it there.
    if [ -d "$dir/rumb.app" ]; then mv -- "$dir/rumb.app" "$work/old.app"; fi
    mv -- "$work/rumb.app" "$dir/rumb.app" || {
        if [ -d "$work/old.app" ]; then mv -- "$work/old.app" "$dir/rumb.app"; fi
        fail "cannot write $dir/rumb.app"
    }
    say "rumb $version is in $dir; open it from Launchpad, or with: open -a rumb"
}

main "$@"

import{B as e,C as t,F as n,H as r,J as i,P as a,S as o,U as s,V as c,W as l,Z as u,_ as d,b as f,c as p,f as m,g as h,k as g,q as _,x as v,y,z as b}from"../chunks/C5HXyGWV.js";import"../chunks/xihTtKlq.js";import{r as x,t as S}from"../chunks/CQ50A1Uu.js";import{n as C,r as w,t as T}from"../chunks/s0vD2SFE.js";var E={"stage-1-readback":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Stage 1: every frame Servo paints is copied down into system memory, swapped from BGRA to RGBA, and uploaded back to the GPU before GPUI can draw it.">
	<defs>
		<marker id="s1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="s1-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<!-- lanes -->
	<rect x="1" y="30" width="718" height="110" rx="3" fill="none" stroke="currentColor"
		stroke-opacity="0.18" />
	<rect x="1" y="196" width="718" height="94" rx="3" fill="none" stroke="#d98f5e"
		stroke-opacity="0.35" stroke-dasharray="4 4" />
	<text x="12" y="22" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.55"
		letter-spacing="1.5">GPU</text>
	<text x="12" y="188" font-size="11" font-family="monospace" fill="#d98f5e" letter-spacing="1.5">SYSTEM MEMORY</text>

	<!-- GPU lane boxes -->
	<rect x="34" y="59" width="132" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="100" y="90" font-size="13" text-anchor="middle" fill="currentColor">Servo</text>

	<rect x="252" y="59" width="150" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="327" y="84" font-size="13" text-anchor="middle" fill="currentColor">offscreen</text>
	<text x="327" y="100" font-size="13" text-anchor="middle" fill="currentColor">framebuffer</text>

	<rect x="552" y="59" width="134" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="619" y="90" font-size="13" text-anchor="middle" fill="currentColor">GPUI</text>

	<!-- Servo -> framebuffer -->
	<line x1="166" y1="85" x2="246" y2="85" stroke="currentColor" marker-end="url(#s1-arrow)" />
	<text x="206" y="76" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.7">paints</text>

	<!-- the detour: framebuffer -> system memory -> GPUI -->
	<polyline points="327,111 327,222" fill="none" stroke="#d98f5e" marker-end="url(#s1-arrow-warn)" />
	<text x="337" y="150" font-size="11" font-family="monospace" fill="#d98f5e">read_to_image</text>
	<text x="337" y="166" font-size="11" font-family="monospace" fill="#d98f5e" fill-opacity="0.75">every frame</text>

	<rect x="252" y="222" width="216" height="44" rx="2" fill="none" stroke="#d98f5e" />
	<text x="360" y="249" font-size="13" text-anchor="middle" fill="#d98f5e">copy, then R↔B swap</text>

	<polyline points="468,244 619,244 619,117" fill="none" stroke="#d98f5e"
		marker-end="url(#s1-arrow-warn)" />
	<text x="611" y="264" font-size="11" text-anchor="end" font-family="monospace" fill="#d98f5e">upload as a texture</text>

	<!-- what the detour costs, said once -->
	<text x="708" y="188" font-size="11" text-anchor="end" font-family="monospace" fill="#d98f5e"
		fill-opacity="0.8">a full round trip, per frame</text>
</svg>
`,"stage-2-dma-buf":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Stage 2: Servo exports its framebuffer as a dma-buf file descriptor with a fence, GPUI imports it as a texture, and system memory is never touched.">
	<defs>
		<marker id="s2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="s2-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<!-- lanes: identical geometry to stage 1, so the difference is the path -->
	<rect x="1" y="30" width="718" height="110" rx="3" fill="none" stroke="currentColor"
		stroke-opacity="0.18" />
	<rect x="1" y="196" width="718" height="94" rx="3" fill="none" stroke="currentColor"
		stroke-opacity="0.12" stroke-dasharray="4 4" />
	<text x="12" y="22" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.55"
		letter-spacing="1.5">GPU</text>
	<text x="12" y="188" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.35"
		letter-spacing="1.5">SYSTEM MEMORY</text>

	<rect x="34" y="59" width="132" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="100" y="90" font-size="13" text-anchor="middle" fill="currentColor">Servo</text>

	<rect x="252" y="59" width="150" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="327" y="84" font-size="13" text-anchor="middle" fill="currentColor">offscreen</text>
	<text x="327" y="100" font-size="13" text-anchor="middle" fill="currentColor">framebuffer</text>

	<rect x="552" y="59" width="134" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="619" y="90" font-size="13" text-anchor="middle" fill="currentColor">GPUI</text>

	<line x1="166" y1="85" x2="246" y2="85" stroke="currentColor" marker-end="url(#s2-arrow)" />
	<text x="206" y="76" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.7">paints</text>

	<!-- the whole change: the hop that used to dip now goes straight across -->
	<line x1="402" y1="85" x2="546" y2="85" stroke="#7CFF99" stroke-width="1.5"
		marker-end="url(#s2-arrow-live)" />
	<text x="474" y="74" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">dma-buf fd</text>
	<text x="474" y="106" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">+ fence</text>

	<!-- the empty lane is the claim -->
	<text x="360" y="248" font-size="13" text-anchor="middle" fill="currentColor" fill-opacity="0.4">nothing crosses here any more</text>
</svg>
`,"input-round-trip":`<svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Input travels one way and the cursor comes back the other: GPUI translates pointer and key events into webview coordinates and pushes them into Servo, and Servo tells GPUI which cursor to show.">
	<defs>
		<marker id="in-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
		<marker id="in-arrow-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<!-- the user, off to the left -->
	<text x="18" y="80" font-size="12" font-family="monospace" fill="currentColor" fill-opacity="0.6">pointer</text>
	<text x="18" y="98" font-size="12" font-family="monospace" fill="currentColor" fill-opacity="0.6">keys</text>
	<text x="18" y="116" font-size="12" font-family="monospace" fill="currentColor" fill-opacity="0.6">scroll</text>
	<line x1="92" y1="96" x2="158" y2="96" stroke="currentColor" marker-end="url(#in-arrow-dim)" />

	<rect x="164" y="60" width="164" height="72" rx="2" fill="none" stroke="currentColor" />
	<text x="246" y="88" font-size="13" text-anchor="middle" fill="currentColor">GPUI window</text>
	<text x="246" y="110" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">owns the drawable</text>

	<rect x="472" y="60" width="164" height="72" rx="2" fill="none" stroke="currentColor" />
	<text x="554" y="88" font-size="13" text-anchor="middle" fill="currentColor">Servo WebView</text>
	<text x="554" y="110" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">owns the page</text>

	<!-- events out -->
	<line x1="328" y1="80" x2="466" y2="80" stroke="#7CFF99" stroke-width="1.5"
		marker-end="url(#in-arrow)" />
	<text x="397" y="70" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">notify_input_event</text>

	<!-- cursor back -->
	<line x1="466" y1="116" x2="328" y2="116" stroke="currentColor" marker-end="url(#in-arrow-dim)" />
	<text x="397" y="134" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.75">notify_cursor_changed</text>

	<!-- the translation that makes the outbound arrow work -->
	<text x="397" y="180" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.5">element-relative physical pixels → webview coordinates</text>
	<line x1="397" y1="150" x2="397" y2="166" stroke="currentColor" stroke-opacity="0.3" />
</svg>
`,"tabs-one-webview-each":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Each tab owns a Servo WebView painting into its own offscreen framebuffer. Only the active tab's frame reaches the compositor, and a discarded tab drops its WebView and framebuffer entirely.">
	<defs>
		<marker id="tb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
		<marker id="tb-arrow-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<!-- active tab -->
	<text x="14" y="52" font-size="11" font-family="monospace" fill="#7CFF99">active</text>
	<rect x="84" y="30" width="150" height="44" rx="2" fill="none" stroke="#7CFF99" />
	<text x="159" y="57" font-size="13" text-anchor="middle" fill="#7CFF99">WebView</text>
	<line x1="234" y1="52" x2="288" y2="52" stroke="#7CFF99" marker-end="url(#tb-arrow)" />
	<rect x="294" y="30" width="150" height="44" rx="2" fill="none" stroke="#7CFF99" />
	<text x="369" y="57" font-size="13" text-anchor="middle" fill="#7CFF99">framebuffer</text>

	<!-- background tab, alive but not drawn -->
	<text x="14" y="132" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">background</text>
	<rect x="84" y="110" width="150" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.55" />
	<text x="159" y="137" font-size="13" text-anchor="middle" fill="currentColor" fill-opacity="0.7">WebView</text>
	<line x1="234" y1="132" x2="288" y2="132" stroke="currentColor" stroke-opacity="0.55"
		marker-end="url(#tb-arrow-dim)" />
	<rect x="294" y="110" width="150" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.55" />
	<text x="369" y="137" font-size="13" text-anchor="middle" fill="currentColor" fill-opacity="0.7">framebuffer</text>

	<!-- discarded tab: the boxes are gone, and that is the point -->
	<text x="14" y="212" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.45">discarded</text>
	<rect x="84" y="190" width="360" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.3" stroke-dasharray="5 5" />
	<text x="264" y="217" font-size="13" text-anchor="middle" fill="currentColor" fill-opacity="0.45">dropped — title and URL kept</text>

	<!-- only the active frame reaches the compositor -->
	<rect x="544" y="88" width="150" height="52" rx="2" fill="none" stroke="currentColor" />
	<text x="619" y="119" font-size="13" text-anchor="middle" fill="currentColor">GPUI</text>
	<polyline points="444,52 494,52 494,114 538,114" fill="none" stroke="#7CFF99" stroke-width="1.5"
		marker-end="url(#tb-arrow)" />
	<text x="500" y="44" font-size="11" font-family="monospace" fill="#7CFF99">dma-buf</text>

	<text x="619" y="164" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">one frame drawn,</text>
	<text x="619" y="180" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">whatever the tab count</text>

	<text x="264" y="268" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.5">a sleeping tab gives its GPU memory back; reopening it reloads the page</text>
</svg>
`,"context-ownership":`<svg viewBox="0 0 720 290" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Two renderers share one display connection but not one surface: GPUI owns the window's visible drawable, while Servo's context is built from the same display handle and given a surface that is never presented, so the offscreen framebuffer is the only thing it can hand over.">
	<defs>
		<marker id="co-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="co-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<!-- the one thing they share -->
	<rect x="250" y="18" width="220" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="360" y="43" font-size="13" text-anchor="middle" fill="currentColor">host display handle</text>
	<text x="360" y="72" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">shared — one connection, two contexts</text>

	<line x1="300" y1="58" x2="180" y2="104" stroke="currentColor" marker-end="url(#co-arrow)" />
	<line x1="420" y1="58" x2="540" y2="104" stroke="currentColor" marker-end="url(#co-arrow)" />

	<!-- GPUI side -->
	<rect x="40" y="110" width="248" height="118" rx="2" fill="none" stroke="currentColor" />
	<text x="164" y="134" font-size="13" text-anchor="middle" fill="currentColor">GPUI context</text>
	<rect x="66" y="150" width="196" height="40" rx="2" fill="none" stroke="#7CFF99" />
	<text x="164" y="175" font-size="12" text-anchor="middle" fill="#7CFF99">visible drawable</text>
	<text x="164" y="211" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.85">presented to the compositor</text>

	<!-- Servo side -->
	<rect x="432" y="110" width="248" height="118" rx="2" fill="none" stroke="currentColor" />
	<text x="556" y="134" font-size="13" text-anchor="middle" fill="currentColor">Servo context</text>
	<rect x="458" y="150" width="196" height="40" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.45" stroke-dasharray="4 4" />
	<text x="556" y="168" font-size="12" text-anchor="middle" fill="currentColor" fill-opacity="0.55">Generic surface</text>
	<text x="556" y="183" font-size="11" text-anchor="middle" fill="currentColor" fill-opacity="0.45">never presented</text>
	<text x="556" y="211" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">exists so the context is legal</text>

	<!-- the only thing that crosses -->
	<rect x="458" y="244" width="196" height="34" rx="2" fill="none" stroke="#7CFF99" />
	<text x="556" y="266" font-size="12" text-anchor="middle" fill="#7CFF99">offscreen framebuffer</text>
	<polyline points="458,261 300,261 200,261" fill="none" stroke="#7CFF99" stroke-width="1.5"
		marker-end="url(#co-arrow-live)" />
	<text x="330" y="253" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">the only thing handed over</text>
</svg>
`,"fence-one-frame":`<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="A fence is consumed once: Servo paints, glFenceSync yields a sync file descriptor, and the first consumer to take the handle waits on it. Any later consumer of the same frame gets nothing and falls back to a coarser barrier; a consumer that waits on neither can sample a half-written frame.">
	<defs>
		<marker id="fn-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="fn-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
		<marker id="fn-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<!-- the timeline of one frame -->
	<line x1="40" y1="60" x2="680" y2="60" stroke="currentColor" stroke-opacity="0.25" />
	<text x="40" y="40" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">ONE FRAME</text>

	<circle cx="96" cy="60" r="4" fill="currentColor" />
	<text x="96" y="84" font-size="12" text-anchor="middle" fill="currentColor">Servo paints</text>

	<circle cx="290" cy="60" r="4" fill="#7CFF99" />
	<text x="290" y="84" font-size="12" text-anchor="middle" fill="#7CFF99">glFenceSync</text>
	<text x="290" y="100" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">→ sync fd</text>

	<circle cx="530" cy="60" r="4" fill="currentColor" />
	<text x="530" y="84" font-size="12" text-anchor="middle" fill="currentColor">writes have landed</text>

	<!-- the handle is taken once -->
	<rect x="150" y="140" width="200" height="44" rx="2" fill="none" stroke="#7CFF99" />
	<text x="250" y="160" font-size="12" text-anchor="middle" fill="#7CFF99">first consumer</text>
	<text x="250" y="176" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">takes the fd, waits</text>
	<line x1="290" y1="104" x2="262" y2="134" stroke="#7CFF99" marker-end="url(#fn-arrow-live)" />

	<rect x="400" y="140" width="200" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="500" y="160" font-size="12" text-anchor="middle" fill="currentColor" fill-opacity="0.75">any later consumer</text>
	<text x="500" y="176" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">gets None → coarser barrier</text>
	<line x1="350" y1="162" x2="394" y2="162" stroke="currentColor" stroke-opacity="0.5"
		marker-end="url(#fn-arrow)" />

	<!-- the failure the fence exists to prevent -->
	<text x="360" y="222" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">wait on neither and you sample a half-written frame</text>
	<line x1="250" y1="196" x2="250" y2="210" stroke="#d98f5e" stroke-opacity="0.5" />
	<line x1="500" y1="196" x2="500" y2="210" stroke="#d98f5e" stroke-opacity="0.5" />
	<line x1="250" y1="210" x2="500" y2="210" stroke="#d98f5e" stroke-opacity="0.5" />
</svg>
`,"scale-mismatch":`<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Servo painted at the logical size while GPUI drew into a target of logical size times the scale factor, so the sampler stretched one into the other and every glyph blurred. Painting at the same device pixels the target has makes the mapping one to one.">
	<!-- WRONG -->
	<text x="40" y="34" font-size="11" font-family="monospace" fill="#d98f5e" letter-spacing="1.2">BEFORE</text>

	<rect x="40" y="48" width="120" height="76" rx="2" fill="none" stroke="#d98f5e" />
	<text x="100" y="82" font-size="12" text-anchor="middle" fill="#d98f5e">Servo</text>
	<text x="100" y="98" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">1280 × 800</text>
	<text x="100" y="140" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e"
		fill-opacity="0.75">logical size</text>

	<rect x="216" y="34" width="168" height="104" rx="2" fill="none" stroke="#d98f5e" />
	<text x="300" y="78" font-size="12" text-anchor="middle" fill="#d98f5e">GPUI target</text>
	<text x="300" y="94" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">1792 × 1120</text>
	<text x="300" y="154" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e"
		fill-opacity="0.75">logical × scale factor</text>

	<line x1="160" y1="86" x2="210" y2="86" stroke="#d98f5e" stroke-dasharray="3 3" />
	<text x="185" y="76" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">↔</text>
	<text x="212" y="196" font-size="11" font-family="monospace" fill="#d98f5e">the sampler stretches one into the other — every glyph soft</text>

	<!-- divider -->
	<line x1="420" y1="30" x2="420" y2="210" stroke="currentColor" stroke-opacity="0.15" />

	<!-- RIGHT -->
	<text x="452" y="34" font-size="11" font-family="monospace" fill="#7CFF99" letter-spacing="1.2">AFTER</text>

	<rect x="452" y="48" width="104" height="76" rx="2" fill="none" stroke="#7CFF99" />
	<text x="504" y="82" font-size="12" text-anchor="middle" fill="#7CFF99">Servo</text>
	<text x="504" y="98" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">1792 × 1120</text>

	<rect x="580" y="48" width="104" height="76" rx="2" fill="none" stroke="#7CFF99" />
	<text x="632" y="82" font-size="12" text-anchor="middle" fill="#7CFF99">GPUI target</text>
	<text x="632" y="98" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">1792 × 1120</text>

	<line x1="556" y1="86" x2="576" y2="86" stroke="#7CFF99" />
	<text x="568" y="140" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">1 : 1</text>
	<text x="568" y="196" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.85">paint the device pixels the target has</text>
</svg>
`,"keystroke-ladder":`<svg viewBox="0 0 720 290" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="A keystroke is offered to three owners in order: the shell's own shortcuts, then the URL bar if it holds focus, and only then the page. Each of the first two consumes the key outright, so a shortcut the shell claims never reaches Servo.">
	<defs>
		<marker id="kl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="kl-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="12" font-family="monospace" fill="currentColor" fill-opacity="0.65">a key is pressed</text>
	<line x1="120" y1="52" x2="120" y2="76" stroke="currentColor" marker-end="url(#kl-arrow)" />

	<!-- rung 1 -->
	<rect x="40" y="80" width="230" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="155" y="100" font-size="12" text-anchor="middle" fill="currentColor">shell shortcuts</text>
	<text x="155" y="116" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">Cmd/Ctrl+L, tab switching…</text>
	<line x1="270" y1="103" x2="380" y2="103" stroke="currentColor" marker-end="url(#kl-arrow)" />
	<text x="325" y="95" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">consumed</text>
	<line x1="155" y1="126" x2="155" y2="152" stroke="currentColor" marker-end="url(#kl-arrow)" />
	<text x="165" y="145" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5">otherwise</text>

	<!-- rung 2 -->
	<rect x="40" y="156" width="230" height="46" rx="2" fill="none" stroke="currentColor" />
	<text x="155" y="176" font-size="12" text-anchor="middle" fill="currentColor">URL bar, if focused</text>
	<text x="155" y="192" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">url_focused</text>
	<line x1="270" y1="179" x2="380" y2="179" stroke="currentColor" marker-end="url(#kl-arrow)" />
	<text x="325" y="171" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">consumed</text>
	<line x1="155" y1="202" x2="155" y2="228" stroke="#7CFF99" marker-end="url(#kl-arrow-live)" />
	<text x="165" y="221" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8">otherwise</text>

	<!-- rung 3 -->
	<rect x="40" y="232" width="230" height="46" rx="2" fill="none" stroke="#7CFF99" />
	<text x="155" y="252" font-size="12" text-anchor="middle" fill="#7CFF99">the page</text>
	<text x="155" y="268" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">map_key → Servo</text>

	<!-- the consequence, said once -->
	<rect x="386" y="80" width="294" height="122" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.25" stroke-dasharray="4 4" />
	<text x="533" y="128" font-size="12" text-anchor="middle" fill="currentColor" fill-opacity="0.7">never reaches Servo</text>
	<text x="533" y="150" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.5">the page cannot see</text>
	<text x="533" y="166" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.5">a key the shell claimed</text>
</svg>
`,"pointer-coordinates":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="A click arrives in window coordinates and has to reach Servo in render-target coordinates: subtract the chrome bands to get the content rect, then rescale into the target. Skip the rescale and the error grows the further down the page you click.">
	<defs>
		<marker id="pc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<!-- the window, with its chrome bands subtracted -->
	<text x="40" y="30" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">WINDOW</text>
	<rect x="40" y="40" width="250" height="200" rx="2" fill="none" stroke="currentColor" />
	<rect x="40" y="40" width="250" height="26" fill="currentColor" fill-opacity="0.09" />
	<rect x="40" y="66" width="250" height="26" fill="currentColor" fill-opacity="0.09" />
	<text x="165" y="58" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">tab strip</text>
	<text x="165" y="84" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">URL bar</text>
	<rect x="40" y="92" width="250" height="148" fill="none" stroke="#7CFF99" />
	<text x="165" y="170" font-size="12" text-anchor="middle" fill="#7CFF99">content rect</text>
	<circle cx="228" cy="206" r="4" fill="#7CFF99" />
	<text x="222" y="226" font-size="10" text-anchor="end" font-family="monospace" fill="#7CFF99">click</text>

	<!-- the two steps -->
	<line x1="296" y1="140" x2="360" y2="140" stroke="#7CFF99" marker-end="url(#pc-arrow)" />
	<text x="328" y="130" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99">− chrome</text>

	<line x1="428" y1="140" x2="492" y2="140" stroke="#7CFF99" marker-end="url(#pc-arrow)" />
	<text x="460" y="130" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99">× rescale</text>

	<rect x="366" y="104" width="56" height="72" rx="2" fill="none" stroke="#7CFF99"
		stroke-opacity="0.6" />
	<text x="394" y="196" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.55">content</text>

	<text x="498" y="30" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">SERVO RENDER TARGET</text>
	<rect x="498" y="40" width="182" height="200" rx="2" fill="none" stroke="#7CFF99" />
	<circle cx="646" cy="192" r="4" fill="#7CFF99" />
	<text x="640" y="212" font-size="10" text-anchor="end" font-family="monospace" fill="#7CFF99">same point</text>

	<!-- the bug the transform fixes -->
	<text x="360" y="272" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">skip the rescale and the error grows the further down you click</text>
</svg>
`,"tab-lifecycle":`<svg viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="A tab moves between four states: active, background where it is throttled and hidden, discarded where its WebView and framebuffer are dropped and only the title and URL remain, and woken, which reloads the page from scratch. Playing audio or holding unsubmitted input blocks the edge into discarded.">
	<defs>
		<marker id="tl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="tl-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<rect x="34" y="60" width="150" height="56" rx="2" fill="none" stroke="#7CFF99" />
	<text x="109" y="84" font-size="13" text-anchor="middle" fill="#7CFF99">active</text>
	<text x="109" y="102" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">drawn every frame</text>

	<rect x="256" y="60" width="150" height="56" rx="2" fill="none" stroke="currentColor" />
	<text x="331" y="84" font-size="13" text-anchor="middle" fill="currentColor">background</text>
	<text x="331" y="102" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">throttled, hidden</text>

	<rect x="500" y="60" width="186" height="56" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.45" stroke-dasharray="5 5" />
	<text x="593" y="84" font-size="13" text-anchor="middle" fill="currentColor" fill-opacity="0.6">discarded</text>
	<text x="593" y="102" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.5">title and URL only</text>

	<!-- the edges -->
	<line x1="184" y1="80" x2="250" y2="80" stroke="currentColor" marker-end="url(#tl-arrow)" />
	<text x="217" y="72" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">switch away</text>
	<line x1="250" y1="100" x2="190" y2="100" stroke="#7CFF99" marker-end="url(#tl-arrow-live)" />
	<text x="220" y="114" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.85">select</text>

	<line x1="406" y1="88" x2="494" y2="88" stroke="currentColor" marker-end="url(#tl-arrow)" />
	<text x="450" y="80" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">idle long enough</text>

	<!-- what the discard gives back -->
	<text x="593" y="146" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">WebView and framebuffer dropped</text>

	<!-- waking costs a reload -->
	<polyline points="593,116 593,196 109,196 109,122" fill="none" stroke="currentColor"
		stroke-opacity="0.6" marker-end="url(#tl-arrow)" />
	<text x="350" y="212" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.65">waking reloads the page — the state inside it is gone</text>

	<!-- what blocks the discard edge -->
	<text x="450" y="252" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">playing audio, or holding input nobody submitted, blocks this edge</text>
	<line x1="450" y1="96" x2="450" y2="238" stroke="#d98f5e" stroke-opacity="0.35"
		stroke-dasharray="3 3" />
</svg>
`,"drop-targets":`<svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="The tab strip is a map of drop targets: the leading edge of each tab, the leading edge of a group's pill, the inside of an expanded group, and the add-tab button, which means insert at the end. Every target resolves to one insertion point, drawn as a thin line rather than a filled zone.">
	<defs>
		<marker id="dt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<text x="34" y="30" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">THE STRIP</text>

	<!-- a plain tab -->
	<rect x="34" y="44" width="118" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="93" y="69" font-size="12" text-anchor="middle" fill="currentColor">tab</text>

	<!-- a group: pill plus two members -->
	<rect x="168" y="36" width="250" height="56" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.35" />
	<rect x="178" y="44" width="58" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="207" y="69" font-size="11" text-anchor="middle" fill="currentColor">pill</text>
	<rect x="246" y="44" width="80" height="40" rx="2" fill="none" stroke="currentColor" />
	<rect x="332" y="44" width="80" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="293" y="112" font-size="10" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.5">an expanded group</text>

	<!-- the add button -->
	<rect x="434" y="44" width="40" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="454" y="70" font-size="16" text-anchor="middle" fill="currentColor">+</text>

	<!-- the insertion points, each a line and not a zone -->
	<line x1="34" y1="40" x2="34" y2="88" stroke="#7CFF99" stroke-width="2" />
	<line x1="178" y1="40" x2="178" y2="88" stroke="#7CFF99" stroke-width="2" />
	<line x1="246" y1="40" x2="246" y2="88" stroke="#7CFF99" stroke-width="2" />
	<line x1="332" y1="40" x2="332" y2="88" stroke="#7CFF99" stroke-width="2" />
	<line x1="434" y1="40" x2="434" y2="88" stroke="#7CFF99" stroke-width="2" />

	<text x="34" y="146" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99">before</text>
	<text x="178" y="146" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99">before</text>
	<text x="178" y="160" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99">the group</text>
	<text x="289" y="146" font-size="10" text-anchor="middle" font-family="monospace" fill="#7CFF99">inside it</text>
	<text x="440" y="146" font-size="10" text-anchor="start" font-family="monospace" fill="#7CFF99">at the end</text>

	<line x1="34" y1="92" x2="34" y2="132" stroke="#7CFF99" stroke-opacity="0.4" />
	<line x1="178" y1="92" x2="178" y2="132" stroke="#7CFF99" stroke-opacity="0.4" />
	<line x1="289" y1="92" x2="289" y2="132" stroke="#7CFF99" stroke-opacity="0.4" />
	<line x1="434" y1="92" x2="440" y2="132" stroke="#7CFF99" stroke-opacity="0.4" />

	<text x="360" y="200" font-size="11" text-anchor="middle" font-family="monospace"
		fill="currentColor" fill-opacity="0.6">a cursor, not a highlighted zone — the reader is told exactly where it lands</text>
</svg>
`,"request-filter-path":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Where the embedder is asked about a request: main_fetch consults the synchronous RequestFilter after HSTS and before the RequestInterceptor, so a blocked request never reaches the network and every redirect hop is asked again. The interceptor can still substitute a whole response, at the cost of a round trip per request.">
	<defs>
		<marker id="rf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="rf-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
		<marker id="rf-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<text x="40" y="36" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">MAIN_FETCH, ONE REQUEST</text>

	<!-- the pipeline -->
	<rect x="40" y="56" width="120" height="40" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="100" y="81" font-size="12" text-anchor="middle" fill="currentColor">HSTS</text>

	<line x1="160" y1="76" x2="194" y2="76" stroke="currentColor" marker-end="url(#rf-arrow)" />

	<rect x="200" y="56" width="150" height="40" rx="2" fill="none" stroke="#7CFF99" />
	<text x="275" y="75" font-size="12" text-anchor="middle" fill="#7CFF99">RequestFilter</text>
	<text x="275" y="90" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">synchronous</text>

	<line x1="350" y1="76" x2="384" y2="76" stroke="currentColor" marker-end="url(#rf-arrow)" />

	<rect x="390" y="56" width="170" height="40" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="475" y="75" font-size="12" text-anchor="middle" fill="currentColor">RequestInterceptor</text>
	<text x="475" y="90" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">a channel round trip</text>

	<line x1="560" y1="76" x2="594" y2="76" stroke="currentColor" marker-end="url(#rf-arrow)" />

	<rect x="600" y="56" width="80" height="40" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="640" y="81" font-size="12" text-anchor="middle" fill="currentColor">network</text>

	<!-- the cheap answer -->
	<rect x="200" y="150" width="150" height="58" rx="2" fill="none" stroke="#7CFF99" />
	<text x="275" y="170" font-size="12" text-anchor="middle" fill="#7CFF99">allow / block</text>
	<text x="275" y="186" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">no channel,</text>
	<text x="275" y="200" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">no response body</text>
	<line x1="275" y1="100" x2="275" y2="144" stroke="#7CFF99" marker-end="url(#rf-arrow-live)" />

	<text x="275" y="232" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">blocked here and the network is never reached</text>

	<!-- every hop is asked again -->
	<path d="M 620 100 C 620 128, 275 128, 275 56" fill="none" stroke="currentColor"
		stroke-opacity="0.35" stroke-dasharray="3 3" marker-end="url(#rf-arrow)" />
	<text x="470" y="124" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">each redirect hop, asked again</text>

	<!-- what the filter cannot see on its own -->
	<text x="40" y="272" font-size="11" font-family="monospace" fill="#d98f5e">a WebSocket arrives with an HTTP scheme and an empty destination:</text>
	<text x="40" y="288" font-size="11" font-family="monospace" fill="#d98f5e" fill-opacity="0.8">only FilteredRequest::is_websocket, read off the request mode, tells it apart</text>
</svg>
`,"session-scope":`<svg viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="What a temporary session holds: cookies, the HTTP cache, the HSTS list, credentials and site storage, all in memory and shared only with the webviews of the same session. A webview opened by a page joins its opener's session; closing the session and the last of its webviews leaves nothing behind, and only the public session has a disk tier.">
	<defs>
		<marker id="ss-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="ss-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<!-- the public session -->
	<rect x="40" y="52" width="280" height="150" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="56" y="40" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">PUBLIC SESSION</text>
	<text x="56" y="76" font-size="12" fill="currentColor">cookies · HTTP cache · HSTS</text>
	<text x="56" y="94" font-size="12" fill="currentColor">credentials · site storage</text>
	<line x1="56" y1="110" x2="304" y2="110" stroke="currentColor" stroke-opacity="0.2" />
	<text x="56" y="130" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">memory tier, bounded by bytes</text>
	<text x="56" y="148" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">disk tier under Opts::cache_dir</text>
	<text x="56" y="178" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5">survives a restart</text>

	<!-- a temporary session -->
	<rect x="400" y="52" width="280" height="150" rx="2" fill="none" stroke="#7CFF99" />
	<text x="416" y="40" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8"
		letter-spacing="1.2">TEMPORARY SESSION, ID THE EMBEDDER PICKS</text>
	<text x="416" y="76" font-size="12" fill="#7CFF99">cookies · HTTP cache · HSTS</text>
	<text x="416" y="94" font-size="12" fill="#7CFF99">credentials · site storage</text>
	<line x1="416" y1="110" x2="664" y2="110" stroke="#7CFF99" stroke-opacity="0.3" />
	<text x="416" y="130" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8">in memory only</text>
	<text x="416" y="148" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8">no disk tier</text>
	<text x="416" y="178" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.7">gone on close_temporary_session</text>

	<!-- who is inside -->
	<text x="40" y="236" font-size="12" fill="currentColor">WebViewBuilder::temporary_session puts one webview in a session of its own.</text>
	<text x="40" y="256" font-size="12" fill="currentColor">A webview a page opens lands in the session of its opener, not the public one.</text>
	<line x1="330" y1="127" x2="392" y2="127" stroke="#7CFF99" stroke-opacity="0.6"
		stroke-dasharray="3 3" />
	<text x="361" y="118" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.7">nothing shared</text>
</svg>
`,"source-buffer-pipeline":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="How appended bytes reach the screen: each SourceBuffer demuxes what is appended with a pipeline of its own and keeps the coded frames per track, which is where the buffered ranges come from. Playback is fed from those frames through one appsrc per track inside servomediasourcesrc, starting at the keyframe before the position after a seek.">
	<defs>
		<marker id="sb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="sb-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<text x="40" y="36" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">SCRIPT</text>
	<text x="400" y="36" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8"
		letter-spacing="1.2">GSTREAMER BACKEND</text>

	<!-- the two source buffers -->
	<rect x="40" y="52" width="170" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="125" y="71" font-size="12" text-anchor="middle" fill="currentColor">SourceBuffer, video</text>
	<text x="125" y="87" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">appendBuffer()</text>

	<rect x="40" y="112" width="170" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="125" y="131" font-size="12" text-anchor="middle" fill="currentColor">SourceBuffer, audio</text>
	<text x="125" y="147" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">appendBuffer()</text>

	<line x1="210" y1="74" x2="248" y2="74" stroke="currentColor" marker-end="url(#sb-arrow)" />
	<line x1="210" y1="134" x2="248" y2="134" stroke="currentColor" marker-end="url(#sb-arrow)" />

	<!-- one demux pipeline each -->
	<rect x="254" y="52" width="150" height="44" rx="2" fill="none" stroke="#7CFF99" />
	<text x="329" y="71" font-size="12" text-anchor="middle" fill="#7CFF99">demux pipeline</text>
	<text x="329" y="87" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">one per buffer</text>

	<rect x="254" y="112" width="150" height="44" rx="2" fill="none" stroke="#7CFF99" />
	<text x="329" y="131" font-size="12" text-anchor="middle" fill="#7CFF99">demux pipeline</text>
	<text x="329" y="147" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">one per buffer</text>

	<line x1="404" y1="74" x2="442" y2="74" stroke="#7CFF99" marker-end="url(#sb-arrow-live)" />
	<line x1="404" y1="134" x2="442" y2="134" stroke="#7CFF99" marker-end="url(#sb-arrow-live)" />

	<!-- coded frames, per track -->
	<rect x="448" y="52" width="150" height="104" rx="2" fill="none" stroke="#7CFF99" />
	<text x="523" y="80" font-size="12" text-anchor="middle" fill="#7CFF99">coded frames,</text>
	<text x="523" y="96" font-size="12" text-anchor="middle" fill="#7CFF99">per track</text>
	<text x="523" y="124" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">the buffered ranges</text>
	<text x="523" y="140" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">are read off these</text>

	<line x1="598" y1="104" x2="636" y2="104" stroke="#7CFF99" marker-end="url(#sb-arrow-live)" />

	<!-- playback -->
	<rect x="642" y="52" width="38" height="104" rx="2" fill="none" stroke="#7CFF99" />
	<text x="661" y="100" font-size="11" font-family="monospace" fill="#7CFF99" transform="rotate(-90 661 100)"
		text-anchor="middle">appsrc / track</text>

	<text x="40" y="200" font-size="12" fill="currentColor">servomediasourcesrc feeds playback from those frames, starting at the keyframe</text>
	<text x="40" y="220" font-size="12" fill="currentColor">before the position after a seek. Fragmented MP4 and WebM are taken.</text>

	<text x="40" y="256" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">readyState comes from the buffered ranges around the playback position,</text>
	<text x="40" y="272" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">and metadata and duration from the MediaSource rather than the player</text>
</svg>
`,"cluster-time-zero":`<svg viewBox="0 0 720 286" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Why a quality change killed playback: matroskademux maps the first cluster it is given to time zero in its segment, so WebM frames appended from the middle of the media were stored as if they started at zero, far from the playback position. Taking the timestamps of WebM frames as they come keeps them where they belong.">
	<defs>
		<marker id="cz-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="cz-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">A NEW MEDIASOURCE, APPENDED FROM THE PLAYBACK POSITION</text>

	<!-- the media timeline -->
	<line x1="40" y1="76" x2="680" y2="76" stroke="currentColor" stroke-opacity="0.25" />
	<text x="40" y="100" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5">0s</text>
	<circle cx="400" cy="76" r="4" fill="currentColor" />
	<text x="400" y="62" font-size="12" text-anchor="middle" fill="currentColor">playback position</text>
	<text x="400" y="100" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">where the append starts</text>

	<!-- what was stored -->
	<rect x="40" y="130" width="150" height="40" rx="2" fill="none" stroke="#d98f5e" />
	<text x="115" y="148" font-size="12" text-anchor="middle" fill="#d98f5e">stored at zero</text>
	<text x="115" y="164" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e"
		fill-opacity="0.8">first cluster → t=0</text>
	<path d="M 396 86 C 300 110, 160 110, 118 124" fill="none" stroke="#d98f5e" stroke-opacity="0.7"
		marker-end="url(#cz-arrow-warn)" />
	<text x="250" y="126" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e"
		fill-opacity="0.8">matroskademux rebases the segment</text>

	<text x="40" y="200" font-size="11" font-family="monospace" fill="#d98f5e">nothing is buffered around the position, so the element never plays</text>

	<!-- the fix -->
	<line x1="40" y1="222" x2="680" y2="222" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="246" font-size="12" fill="currentColor">The timestamps of WebM frames are now taken as they come, and</text>
	<text x="40" y="266" font-size="12" fill="currentColor">changeType to another container is no longer refused.</text>
</svg>
`,"favicon-ladder":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Three ways a tab icon was lost. A page that declares no icon link now falls back to /favicon.ico once it reaches the interactive ready state. A vector icon rasterizes off the main thread, and its completion message is delivered even though a favicon has no node in the list layout keeps. And the icon is dropped when a new top-level load starts, instead of outliving the document it belonged to.">
	<defs>
		<marker id="fl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="fl-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">ONE DOCUMENT, ONE ICON</text>

	<!-- where the icon comes from -->
	<rect x="40" y="54" width="180" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="130" y="73" font-size="12" text-anchor="middle" fill="currentColor">&lt;link rel=icon&gt;</text>
	<text x="130" y="89" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">all Servo ever read</text>

	<rect x="40" y="118" width="180" height="58" rx="2" fill="none" stroke="#7CFF99" />
	<text x="130" y="138" font-size="12" text-anchor="middle" fill="#7CFF99">/favicon.ico</text>
	<text x="130" y="154" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">no link seen, and</text>
	<text x="130" y="168" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">interactive reached</text>

	<line x1="220" y1="76" x2="258" y2="104" stroke="currentColor" marker-end="url(#fl-arrow)" />
	<line x1="220" y1="147" x2="258" y2="120" stroke="#7CFF99" marker-end="url(#fl-arrow-live)" />

	<!-- rasterization -->
	<rect x="264" y="92" width="190" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="359" y="111" font-size="12" text-anchor="middle" fill="currentColor">rasterize, off-thread</text>
	<text x="359" y="127" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">first call returns None</text>

	<line x1="454" y1="114" x2="492" y2="114" stroke="#7CFF99" marker-end="url(#fl-arrow-live)" />

	<rect x="498" y="92" width="182" height="44" rx="2" fill="none" stroke="#7CFF99" />
	<text x="589" y="111" font-size="12" text-anchor="middle" fill="#7CFF99">completion delivered</text>
	<text x="589" y="127" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">to the tab bar</text>

	<text x="264" y="166" font-size="11" font-family="monospace" fill="#d98f5e">a favicon has no node in pending_images_for_rasterization,</text>
	<text x="264" y="182" font-size="11" font-family="monospace" fill="#d98f5e" fill-opacity="0.85">so the message used to be dropped and the icon never arrived</text>

	<!-- the lifetime -->
	<line x1="40" y1="214" x2="680" y2="214" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="240" font-size="12" fill="currentColor">The icon belongs to the document: a top-level load starting drops it and tells the</text>
	<text x="40" y="260" font-size="12" fill="currentColor">embedder, so a tab no longer keeps the icon of the first page that had one.</text>
	<text x="40" y="288" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">and in an SVG icon, a generic font family now resolves to an installed font, not a Windows one</text>
</svg>
`,"a11y-bridge":`<svg viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="How a GPUI window reaches a screen reader. An element that declares a role and a label emits an AccessNode during paint; the nodes accumulate in the frame in paint order, the window turns each presented frame's list into an AccessKit tree, and accesskit_unix speaks AT-SPI over D-Bus. Because the bridge is D-Bus rather than Wayland or X11, both backends share it.">
	<defs>
		<marker id="ab-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="ab-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">ONE PRESENTED FRAME</text>

	<rect x="40" y="54" width="150" height="58" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="115" y="74" font-size="12" text-anchor="middle" fill="currentColor">an element</text>
	<text x="115" y="92" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.7">.a11y(Button,</text>
	<text x="115" y="106" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.7">"Recargar")</text>

	<line x1="190" y1="83" x2="228" y2="83" stroke="#7CFF99" marker-end="url(#ab-arrow-live)" />

	<rect x="234" y="54" width="160" height="58" rx="2" fill="none" stroke="#7CFF99" />
	<text x="314" y="74" font-size="12" text-anchor="middle" fill="#7CFF99">AccessNode</text>
	<text x="314" y="92" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">role · label · value</text>
	<text x="314" y="106" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">bounds · focus handle</text>

	<line x1="394" y1="83" x2="432" y2="83" stroke="#7CFF99" marker-end="url(#ab-arrow-live)" />

	<rect x="438" y="54" width="110" height="58" rx="2" fill="none" stroke="#7CFF99" />
	<text x="493" y="80" font-size="12" text-anchor="middle" fill="#7CFF99">AccessKit</text>
	<text x="493" y="98" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">tree</text>

	<line x1="548" y1="83" x2="586" y2="83" stroke="#7CFF99" marker-end="url(#ab-arrow-live)" />

	<rect x="592" y="54" width="88" height="58" rx="2" fill="none" stroke="#7CFF99" />
	<text x="636" y="80" font-size="12" text-anchor="middle" fill="#7CFF99">AT-SPI</text>
	<text x="636" y="98" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.8">over D-Bus</text>

	<text x="40" y="146" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">nodes accumulate in the frame in paint order; nothing else in GPUI's element tree says a div is a button</text>

	<!-- both backends -->
	<rect x="40" y="172" width="300" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.4" />
	<text x="190" y="191" font-size="12" text-anchor="middle" fill="currentColor">Wayland window · X11 window</text>
	<text x="190" y="207" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">one shared bridge, because D-Bus is neither</text>
	<path d="M 340 194 C 420 194, 560 160, 636 118" fill="none" stroke="currentColor"
		stroke-opacity="0.35" stroke-dasharray="3 3" marker-end="url(#ab-arrow)" />

	<text x="40" y="250" font-size="12" fill="currentColor">The tree is one level deep: a root node for the window, labelled with its title,</text>
	<text x="40" y="270" font-size="12" fill="currentColor">and the annotated elements of the frame beneath it.</text>
</svg>
`,"cache-two-tiers":`<svg viewBox="0 0 720 290" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="The HTTP cache in two tiers. The memory tier is bounded by the bytes of the bodies it holds rather than by a count of entries; the disk tier keeps complete responses across restarts under Opts::cache_dir, and only the public session has one. Each file is written under a temporary name and renamed into place, so a crash mid-write leaves the previous file intact.">
	<defs>
		<marker id="ct-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="ct-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="#d98f5e" fill-opacity="0.9"
		letter-spacing="1.2">BEFORE: EVERY RESPONSE IN MEMORY, COUNTED BY ENTRIES, LOST AT EXIT</text>

	<line x1="40" y1="50" x2="680" y2="50" stroke="currentColor" stroke-opacity="0.15" />

	<!-- memory tier -->
	<rect x="40" y="76" width="300" height="80" rx="2" fill="none" stroke="#7CFF99" />
	<text x="56" y="100" font-size="12" fill="#7CFF99">memory tier</text>
	<text x="56" y="122" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8">bounded by the bytes of its bodies</text>
	<text x="56" y="140" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8">network_http_cache_memory_size</text>

	<!-- disk tier -->
	<rect x="380" y="76" width="300" height="80" rx="2" fill="none" stroke="#7CFF99" />
	<text x="396" y="100" font-size="12" fill="#7CFF99">disk tier</text>
	<text x="396" y="122" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8">complete responses under cache_dir</text>
	<text x="396" y="140" font-size="11" font-family="monospace" fill="#7CFF99" fill-opacity="0.8">network_http_cache_disk_size</text>

	<line x1="340" y1="116" x2="374" y2="116" stroke="#7CFF99" marker-end="url(#ct-arrow-live)" />

	<text x="530" y="178" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99"
		fill-opacity="0.7">survives a restart · public session only</text>

	<!-- the write -->
	<rect x="380" y="198" width="300" height="44" rx="2" fill="none" stroke="currentColor"
		stroke-opacity="0.5" />
	<text x="530" y="217" font-size="12" text-anchor="middle" fill="currentColor">temporary name, then rename</text>
	<text x="530" y="233" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">a crash mid-write keeps the previous file</text>
	<line x1="530" y1="156" x2="530" y2="192" stroke="currentColor" stroke-opacity="0.5"
		marker-end="url(#ct-arrow)" />

	<text x="40" y="214" font-size="12" fill="currentColor">The cookie jar, the HSTS list</text>
	<text x="40" y="234" font-size="12" fill="currentColor">and the auth cache take the same</text>
	<text x="40" y="254" font-size="12" fill="currentColor">route, written every 30 seconds</text>
	<text x="40" y="274" font-size="12" fill="currentColor">when changed, not only at exit.</text>
</svg>
`,"import-per-fence":`<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Why a resize went black on NVIDIA: the import of a dmabuf was kept for as long as the buffer id stayed the same, so an import held across a write by the producer went on showing what the buffer held before. The producer hands out a fence once per write, so a frame that gets one imports the buffer again and frames with nothing new reuse the import.">
	<defs>
		<marker id="ip-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="ip-arrow-live" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#7CFF99" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">SAME BUFFER ID, THREE FRAMES</text>

	<line x1="40" y1="70" x2="680" y2="70" stroke="currentColor" stroke-opacity="0.25" />

	<circle cx="130" cy="70" r="4" fill="#7CFF99" />
	<text x="130" y="56" font-size="12" text-anchor="middle" fill="#7CFF99">fence</text>
	<text x="130" y="94" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">import</text>

	<circle cx="370" cy="70" r="4" fill="currentColor" />
	<text x="370" y="56" font-size="12" text-anchor="middle" fill="currentColor">no fence</text>
	<text x="370" y="94" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.7">reuse the import</text>

	<circle cx="610" cy="70" r="4" fill="#7CFF99" />
	<text x="610" y="56" font-size="12" text-anchor="middle" fill="#7CFF99">fence</text>
	<text x="610" y="94" font-size="11" text-anchor="middle" font-family="monospace" fill="#7CFF99">import again</text>

	<text x="40" y="132" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">the producer hands out a fence once per write, which is the only signal that the contents moved</text>

	<!-- what the old rule did -->
	<rect x="40" y="156" width="640" height="48" rx="2" fill="none" stroke="#d98f5e" />
	<text x="56" y="176" font-size="12" fill="#d98f5e">the old rule: keep the import while the buffer id is unchanged</text>
	<text x="56" y="194" font-size="11" font-family="monospace" fill="#d98f5e" fill-opacity="0.85">a write under a kept import shows the previous contents — a black page after a resize on NVIDIA</text>

	<text x="40" y="236" font-size="12" fill="currentColor">The buffer id says which buffer it is. It never said whether anything was written to it.</text>
</svg>
`,"user-scripts-per-head":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Why the user scripts ran 57 times on a YouTube watch page: load_script ran them every time a head element was bound to a tree, including the head of a document made by DOMParser or createHTMLDocument, which shares the window of the page that made it. Each run wrapped JSON.stringify once more, until a call went through 342 wrappers and took 1200 ms instead of 24 ms. The scripts now run once in a window, for a document with a browsing context only.">
	<defs>
		<marker id="us-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="us-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">ONE WINDOW, MANY HEADS</text>

	<!-- the window and the heads bound into it -->
	<rect x="40" y="52" width="180" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="130" y="76" font-size="12" text-anchor="middle" fill="currentColor">the page's window</text>

	<rect x="40" y="116" width="180" height="30" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.6" />
	<text x="130" y="135" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">&lt;head&gt; of the page</text>
	<rect x="40" y="154" width="180" height="30" rx="2" fill="none" stroke="#d98f5e" />
	<text x="130" y="173" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">&lt;head&gt; from DOMParser</text>
	<rect x="40" y="192" width="180" height="30" rx="2" fill="none" stroke="#d98f5e" />
	<text x="130" y="211" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">&lt;head&gt; from createHTMLDocument</text>

	<!-- each head runs the scripts, each run adds a wrapper -->
	<path d="M 226 131 L 330 131" fill="none" stroke="currentColor" stroke-opacity="0.6" marker-end="url(#us-arrow)" />
	<path d="M 226 169 L 330 145" fill="none" stroke="#d98f5e" stroke-opacity="0.8" marker-end="url(#us-arrow-warn)" />
	<path d="M 226 207 L 330 160" fill="none" stroke="#d98f5e" stroke-opacity="0.8" marker-end="url(#us-arrow-warn)" />
	<text x="278" y="236" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e"
		fill-opacity="0.8">load_script, per head bound</text>

	<rect x="340" y="110" width="150" height="20" rx="2" fill="none" stroke="#d98f5e" stroke-opacity="0.5" />
	<rect x="346" y="116" width="150" height="20" rx="2" fill="none" stroke="#d98f5e" stroke-opacity="0.7" />
	<rect x="352" y="122" width="150" height="20" rx="2" fill="none" stroke="#d98f5e" stroke-opacity="0.85" />
	<rect x="358" y="128" width="150" height="40" rx="2" fill="none" stroke="#d98f5e" />
	<text x="433" y="146" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">JSON.stringify</text>
	<text x="433" y="161" font-size="11" text-anchor="middle" font-family="monospace" fill="#d98f5e">342 wrappers</text>

	<text x="530" y="128" font-size="12" fill="currentColor">57 runs</text>
	<text x="530" y="148" font-size="11" font-family="monospace" fill="#d98f5e">325 kB: 1200 ms</text>
	<text x="530" y="164" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">not 24 ms</text>
	<text x="530" y="184" font-size="11" font-family="monospace" fill="#d98f5e">video still 0.8 s</text>

	<!-- the fix -->
	<line x1="40" y1="250" x2="680" y2="250" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="274" font-size="12" fill="currentColor">The scripts now run once in a window, for the head of a document</text>
	<text x="40" y="292" font-size="12" fill="currentColor">with a browsing context only.</text>
</svg>
`,"player-weak-handlers":`<svg viewBox="0 0 720 280" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="Why no media player was ever freed: the inner player owns the signal adapter and the pipeline handlers, and those handlers held the inner player strongly, a cycle nothing could break. Holding the player weakly lets it go with its media element: eight loads and eight MediaSource attachments went from 16 player threads, 8 NVDEC sessions and 1645 MB to 1, 1 and 632 MB.">
	<defs>
		<marker id="pw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="pw-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">BEFORE: A CYCLE</text>
	<text x="380" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">AFTER: A WEAK BACK-REFERENCE</text>

	<!-- before -->
	<rect x="40" y="56" width="130" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="105" y="80" font-size="12" text-anchor="middle" fill="currentColor">inner player</text>
	<rect x="40" y="150" width="130" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="105" y="174" font-size="12" text-anchor="middle" fill="currentColor">handlers</text>
	<path d="M 90 100 L 90 146" fill="none" stroke="currentColor" marker-end="url(#pw-arrow)" />
	<text x="82" y="128" font-size="11" text-anchor="end" font-family="monospace" fill="currentColor" fill-opacity="0.6">owns</text>
	<path d="M 120 146 L 120 100" fill="none" stroke="#d98f5e" marker-end="url(#pw-arrow-warn)" />
	<text x="128" y="128" font-size="11" font-family="monospace" fill="#d98f5e">strong</text>
	<text x="40" y="216" font-size="11" font-family="monospace" fill="#d98f5e">16 threads · 8 NVDEC · 1645 MB</text>

	<!-- after -->
	<rect x="380" y="56" width="130" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="445" y="80" font-size="12" text-anchor="middle" fill="currentColor">inner player</text>
	<rect x="380" y="150" width="130" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="445" y="174" font-size="12" text-anchor="middle" fill="currentColor">handlers</text>
	<path d="M 430 100 L 430 146" fill="none" stroke="currentColor" marker-end="url(#pw-arrow)" />
	<text x="422" y="128" font-size="11" text-anchor="end" font-family="monospace" fill="currentColor" fill-opacity="0.6">owns</text>
	<path d="M 460 146 L 460 100" fill="none" stroke="currentColor" stroke-dasharray="4 3" marker-end="url(#pw-arrow)" />
	<text x="468" y="128" font-size="11" font-family="monospace" fill="currentColor">weak</text>
	<text x="380" y="216" font-size="11" font-family="monospace" fill="currentColor">1 thread · 1 NVDEC · 632 MB</text>

	<line x1="40" y1="234" x2="680" y2="234" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="258" font-size="12" fill="currentColor">Eight loads of a file and eight MediaSource attachments, measured after each.</text>
</svg>
`,"passkey-relying-party":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="How relying_party decides whom a page may speak for. The origin comes from Servo, not from the page. The scheme must be https, or http to localhost. The host must be a domain name, not an address. The relying party id the page asks for must be the host or a parent of it, and registrable by the public suffix list. A page that fails any check is refused and learns only that it was.">
	<defs>
		<marker id="rp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="rp-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">FOUR CHECKS, ON AN ORIGIN THE PAGE CANNOT STATE</text>

	<!-- the input -->
	<rect x="40" y="56" width="140" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="110" y="74" font-size="12" text-anchor="middle" fill="currentColor">origin from Servo</text>
	<text x="110" y="89" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">+ rp id asked</text>

	<!-- the four checks -->
	<rect x="210" y="56" width="110" height="40" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="265" y="74" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">https, or</text>
	<text x="265" y="89" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">http localhost</text>
	<rect x="335" y="56" width="110" height="40" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="390" y="74" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">a domain,</text>
	<text x="390" y="89" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">not an address</text>
	<rect x="460" y="56" width="110" height="40" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="515" y="74" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">rp id is host</text>
	<text x="515" y="89" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">or its parent</text>
	<rect x="585" y="56" width="100" height="40" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="635" y="74" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">registrable</text>
	<text x="635" y="89" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">(public suffix)</text>

	<path d="M 184 76 L 206 76" fill="none" stroke="currentColor" marker-end="url(#rp-arrow)" />
	<path d="M 322 76 L 332 76" fill="none" stroke="currentColor" marker-end="url(#rp-arrow)" />
	<path d="M 447 76 L 457 76" fill="none" stroke="currentColor" marker-end="url(#rp-arrow)" />
	<path d="M 572 76 L 582 76" fill="none" stroke="currentColor" marker-end="url(#rp-arrow)" />

	<!-- any failure is refused -->
	<path d="M 265 100 L 265 140" fill="none" stroke="#d98f5e" stroke-opacity="0.7" marker-end="url(#rp-arrow-warn)" />
	<path d="M 390 100 L 390 140" fill="none" stroke="#d98f5e" stroke-opacity="0.7" marker-end="url(#rp-arrow-warn)" />
	<path d="M 515 100 L 515 140" fill="none" stroke="#d98f5e" stroke-opacity="0.7" marker-end="url(#rp-arrow-warn)" />
	<path d="M 635 100 L 635 140" fill="none" stroke="#d98f5e" stroke-opacity="0.7" marker-end="url(#rp-arrow-warn)" />
	<rect x="210" y="146" width="475" height="30" rx="2" fill="none" stroke="#d98f5e" />
	<text x="447" y="166" font-size="12" text-anchor="middle" fill="#d98f5e">refused: the page learns only that it was</text>

	<!-- all pass -->
	<text x="40" y="214" font-size="12" fill="currentColor">All four pass: the shell's own box names the site by that relying party</text>
	<text x="40" y="232" font-size="12" fill="currentColor">and origin, and asks the user.</text>

	<line x1="40" y1="252" x2="680" y2="252" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="276" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">example.org may ask for example.org · login.example.org may ask for example.org · nobody may ask for co.uk</text>
</svg>
`,"vault-key-tree":`<svg viewBox="0 0 720 310" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="The keys of the vault. Argon2id stretches the master password, with the salt and cost in vault.kdf, into a master key that encrypts nothing and is wiped once HKDF has derived from it a page key for the database and one key per kind of item. Each item's secret is sealed under a random key of its own, stored wrapped under the key of its kind. Listing reads what items are for and decrypts no secret; opening one item unwraps one key.">
	<defs>
		<marker id="vk-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">FROM ONE PASSWORD TO ONE SECRET</text>

	<!-- password to master key -->
	<rect x="40" y="56" width="140" height="36" rx="2" fill="none" stroke="currentColor" />
	<text x="110" y="78" font-size="12" text-anchor="middle" fill="currentColor">master password</text>
	<path d="M 184 74 L 236 74" fill="none" stroke="currentColor" marker-end="url(#vk-arrow)" />
	<text x="210" y="66" font-size="10" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.6">Argon2id</text>
	<rect x="240" y="56" width="130" height="36" rx="2" fill="none" stroke="currentColor" stroke-dasharray="4 3" />
	<text x="305" y="72" font-size="12" text-anchor="middle" fill="currentColor">master key</text>
	<text x="305" y="86" font-size="10" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.6">wiped after HKDF</text>
	<text x="110" y="108" font-size="10" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.6">salt, cost: vault.kdf</text>

	<!-- HKDF fan-out -->
	<path d="M 305 96 L 120 150" fill="none" stroke="currentColor" stroke-opacity="0.6" marker-end="url(#vk-arrow)" />
	<path d="M 305 96 L 305 150" fill="none" stroke="currentColor" stroke-opacity="0.6" marker-end="url(#vk-arrow)" />
	<path d="M 305 96 L 480 150" fill="none" stroke="currentColor" stroke-opacity="0.6" marker-end="url(#vk-arrow)" />
	<text x="395" y="122" font-size="10" font-family="monospace" fill="currentColor" fill-opacity="0.6">HKDF</text>

	<rect x="40" y="154" width="160" height="36" rx="2" fill="none" stroke="currentColor" />
	<text x="120" y="176" font-size="12" text-anchor="middle" fill="currentColor">page key (inro)</text>
	<rect x="240" y="154" width="130" height="36" rx="2" fill="none" stroke="currentColor" />
	<text x="305" y="176" font-size="12" text-anchor="middle" fill="currentColor">key: logins</text>
	<rect x="410" y="154" width="140" height="36" rx="2" fill="none" stroke="currentColor" />
	<text x="480" y="176" font-size="12" text-anchor="middle" fill="currentColor">key: SSH, passkey…</text>

	<!-- per-item keys -->
	<path d="M 280 194 L 262 228" fill="none" stroke="currentColor" stroke-opacity="0.6" marker-end="url(#vk-arrow)" />
	<path d="M 330 194 L 348 228" fill="none" stroke="currentColor" stroke-opacity="0.6" marker-end="url(#vk-arrow)" />
	<rect x="210" y="232" width="90" height="30" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="255" y="251" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">item key</text>
	<rect x="310" y="232" width="90" height="30" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" />
	<text x="355" y="251" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor">item key</text>
	<text x="430" y="244" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">random, wrapped under</text>
	<text x="430" y="258" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">the key of its kind</text>

	<line x1="40" y1="276" x2="680" y2="276" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="298" font-size="12" fill="currentColor">Listing decrypts no secret. Opening one item unwraps one key.</text>
</svg>
`,"site-lock":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="A content process per site: the pages of one site run in a process shut in by Landlock and seccomp, and everything it asks of the browser goes through site_lock, which passes on to the network, storage and the embedder only what concerns that process's own site. A message that claims another site, such as a passkey for bank.example asked by a process of news.example, is refused.">
	<defs>
		<marker id="sl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="sl-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">CONTENT PROCESS</text>
	<text x="300" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">MAIN PROCESS</text>

	<!-- the jail -->
	<rect x="40" y="52" width="190" height="168" rx="2" fill="none" stroke="currentColor" stroke-dasharray="4 3" />
	<text x="52" y="72" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">Landlock + seccomp</text>
	<rect x="64" y="92" width="142" height="44" rx="2" fill="none" stroke="currentColor" />
	<text x="135" y="112" font-size="12" text-anchor="middle" fill="currentColor">pages of</text>
	<text x="135" y="127" font-size="12" text-anchor="middle" font-family="monospace" fill="currentColor">news.example</text>
	<text x="52" y="168" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">no home, no profile,</text>
	<text x="52" y="184" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.6">no TCP, no SSH agent</text>

	<!-- the lock -->
	<rect x="300" y="92" width="110" height="88" rx="2" fill="none" stroke="currentColor" stroke-width="1.5" />
	<text x="355" y="132" font-size="12" text-anchor="middle" font-family="monospace" fill="currentColor">site_lock</text>
	<text x="355" y="150" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor" fill-opacity="0.6">own site only</text>
	<path d="M 206 114 L 296 114" fill="none" stroke="currentColor" marker-end="url(#sl-arrow)" />

	<!-- what it guards -->
	<rect x="500" y="52" width="180" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="590" y="76" font-size="12" text-anchor="middle" fill="currentColor">network, cookies</text>
	<rect x="500" y="116" width="180" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="590" y="140" font-size="12" text-anchor="middle" fill="currentColor">storage, history</text>
	<rect x="500" y="180" width="180" height="40" rx="2" fill="none" stroke="currentColor" />
	<text x="590" y="204" font-size="12" text-anchor="middle" fill="currentColor">tabs, vault, passkeys</text>
	<path d="M 410 112 L 496 74" fill="none" stroke="currentColor" marker-end="url(#sl-arrow)" />
	<path d="M 410 136 L 496 136" fill="none" stroke="currentColor" marker-end="url(#sl-arrow)" />
	<path d="M 410 160 L 496 198" fill="none" stroke="currentColor" marker-end="url(#sl-arrow)" />

	<!-- a lie, refused -->
	<path d="M 206 152 L 296 166" fill="none" stroke="#d98f5e" marker-end="url(#sl-arrow-warn)" />
	<text x="300" y="206" font-size="11" font-family="monospace" fill="#d98f5e">"passkey for bank.example"</text>
	<text x="300" y="222" font-size="11" font-family="monospace" fill="#d98f5e">refused</text>

	<line x1="40" y1="246" x2="680" y2="246" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="270" font-size="12" fill="currentColor">A message is judged by the process that sent it, not by what it says about itself.</text>
</svg>
`,"support-key":`<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" role="img"
	aria-label="A support request from rumb: rumb sends what you wrote, the page address and its version to the server, which answers once with a reference and a key. rumb keeps both in support.json in your profile; the server keeps the reference and only a hash of the key. Later, rumb shows the key to read the thread, answer in it or archive it.">
	<defs>
		<marker id="sk-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
		</marker>
		<marker id="sk-arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
			orient="auto-start-reverse">
			<path d="M 0 0 L 10 5 L 0 10 z" fill="#d98f5e" />
		</marker>
	</defs>

	<text x="40" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">RUMB, ON YOUR COMPUTER</text>
	<text x="500" y="34" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5"
		letter-spacing="1.2">SUPPORT SERVER</text>

	<!-- rumb's side -->
	<rect x="40" y="52" width="180" height="56" rx="2" fill="none" stroke="currentColor" />
	<text x="130" y="76" font-size="12" text-anchor="middle" fill="currentColor">the support box</text>
	<text x="130" y="94" font-size="11" text-anchor="middle" font-family="monospace" fill="currentColor"
		fill-opacity="0.6">☰ → Support</text>
	<rect x="40" y="140" width="180" height="80" rx="2" fill="none" stroke="currentColor" stroke-width="1.5" />
	<text x="130" y="162" font-size="12" text-anchor="middle" font-family="monospace" fill="currentColor">support.json</text>
	<text x="56" y="186" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.7">ref  TKT-7QK2MD</text>
	<text x="56" y="204" font-size="11" font-family="monospace" fill="#d98f5e">key  k3Xw…f9Qa</text>

	<!-- the server's side -->
	<rect x="500" y="52" width="180" height="168" rx="2" fill="none" stroke="currentColor" />
	<text x="590" y="76" font-size="12" text-anchor="middle" fill="currentColor">ticket</text>
	<text x="516" y="102" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.7">ref  TKT-7QK2MD</text>
	<text x="516" y="120" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.7">hash(key)</text>
	<text x="516" y="146" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5">no email,</text>
	<text x="516" y="162" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.5">no account</text>
	<text x="516" y="196" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.7">thread</text>

	<!-- opening: once -->
	<path d="M 220 70 L 496 70" fill="none" stroke="currentColor" marker-end="url(#sk-arrow)" />
	<text x="236" y="62" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.7">what you wrote, page, version</text>
	<path d="M 496 96 L 224 150" fill="none" stroke="#d98f5e" marker-end="url(#sk-arrow-warn)" />
	<text x="300" y="152" font-size="11" font-family="monospace" fill="#d98f5e">ref + key, once</text>

	<!-- every time after -->
	<path d="M 220 192 L 496 192" fill="none" stroke="currentColor" marker-end="url(#sk-arrow)" />
	<text x="236" y="184" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.7">key: read, answer, archive</text>
	<path d="M 496 210 L 224 210" fill="none" stroke="currentColor" marker-end="url(#sk-arrow)" />
	<text x="236" y="228" font-size="11" font-family="monospace" fill="currentColor" fill-opacity="0.7">the thread, with our answer</text>

	<line x1="40" y1="246" x2="680" y2="246" stroke="currentColor" stroke-opacity="0.15" />
	<text x="40" y="270" font-size="12" fill="currentColor">The key leaves the server once. From then on, only its hash stays there.</text>
</svg>
`};function D(e){return E[e]??null}var O=t(`<li><a> </a></li>`),k=t(`<nav class="toc svelte-qd3mtf"><ol class="svelte-qd3mtf"></ol></nav>`);function A(t,c){i(c,!0);let l=s(``);n(()=>{if(typeof window>`u`||typeof IntersectionObserver>`u`||c.toc.length===0)return;let e=c.toc.map(e=>document.getElementById(e.id)).filter(e=>e!==null);if(e.length===0)return;let t=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&r(l,t.target.id,!0)},{rootMargin:`-96px 0px -70% 0px`,threshold:0});for(let n of e)t.observe(n);return()=>t.disconnect()});var h=o(),x=e(h),S=e=>{var t=k(),n=b(t);d(n,21,()=>c.toc,e=>e.id,(e,t)=>{var n=O(),r=b(n);let i;var o=b(r,!0);u(r),u(n),a(()=>{p(r,`href`,`#${g(t).id??``}`),i=m(r,1,`svelte-qd3mtf`,null,i,{current:g(t).id===g(l)}),f(o,g(t).title)}),v(e,n)}),u(n),u(t),a(()=>p(t,`aria-label`,c.label)),v(e,t)};y(x,e=>{c.toc.length>0&&e(S)}),v(t,h),_()}var j=t(`<span aria-hidden="true">·</span> `,1),M=t(`<figure class="diagram svelte-15z2j7q"><!> <figcaption class="svelte-15z2j7q"> </figcaption></figure>`),N=t(`<!> <section class="band"><div class="container"><a class="back mono svelte-15z2j7q"> </a> <p class="entry-meta mono muted svelte-15z2j7q"> <!></p> <h1 class="entry-title svelte-15z2j7q"> </h1> <div class="doc svelte-15z2j7q"><!> <div class="doc-main svelte-15z2j7q"><div class="prose svelte-15z2j7q"></div> <!></div></div></div></section>`,1);function P(t,n){i(n,!0);let r=l(()=>`/${n.data.locale}`),s=l(()=>n.data.entry),m=l(()=>S(x(n.data.chrome,`log.reading_time`,``),g(s).readingMinutes)),E=l(()=>C({locale:n.data.locale,path:`/log/${g(s).slug}`,title:g(s).title,description:g(s).description,type:`article`,jsonLd:w(g(s),n.data.locale)}));var O=N(),k=e(O);T(k,{get seo(){return g(E)}});var P=c(k,2),F=b(P),I=b(F),L=b(I);u(I);var R=c(I,2),z=b(R,!0),B=c(z),V=t=>{var n=j(),r=c(e(n),1,!0);a(()=>f(r,g(m))),v(t,n)};y(B,e=>{g(m)&&e(V)}),u(R);var H=c(R,2),U=b(H,!0);u(H);var W=c(H,2),G=b(W);{let e=l(()=>x(n.data.ui,`log.contents`,`On this page`));A(G,{get toc(){return g(s).toc},get label(){return g(e)}})}var K=c(G,2),q=b(K);h(q,()=>g(s).html,!0),u(q);var J=c(q,2);d(J,17,()=>g(s).figures,e=>e.src,(t,n)=>{let r=l(()=>D(g(n).src));var i=o(),s=e(i),d=e=>{var t=M(),i=b(t);h(i,()=>g(r));var o=c(i,2),s=b(o,!0);u(o),u(t),a(()=>f(s,g(n).caption)),v(e,t)};y(s,e=>{g(r)&&e(d)}),v(t,i)}),u(K),u(W),u(F),u(P),a(e=>{p(I,`href`,`${g(r)??``}/log`),f(L,`← ${e??``}`),f(z,g(s).date),f(U,g(s).title)},[()=>x(n.data.ui,`log.back`)]),v(t,O),_()}export{P as component};
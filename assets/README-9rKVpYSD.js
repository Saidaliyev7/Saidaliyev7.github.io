var e={slug:`README`,title:`Qat`,description:`A frontend framework in which a component function runs once. What changes afterwards goes straight to the DOM nodes that depend on it: there is no render…`,html:`<h1 id="qat">Qat</h1>
<p>A frontend framework in which a component function runs once. What changes afterwards goes
straight to the DOM nodes that depend on it: there is no render pass to repeat and nothing to
memoize. You write JSX; state, derived values, data loading, routing, forms and stores are words
of the language and packages of the framework, typed together.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="12 lines, 2 reactive names">12 lines, 2 reactive names</span><a class="try" href="/play#src=Ly8gY291bnRlci5xeApleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBDb3VudGVyKHsgc3RhcnQgPSAwIH0pIHsKICBsZXQgY291bnQgPSBzdGF0ZShzdGFydCkKICBsZXQgZG91YmxlID0gZGVyaXZlZChjb3VudCAqIDIpCiAgbW91bnQoKCkgPT4gY29uc29sZS5sb2coJ2luIHRoZSBkb2N1bWVudCcpKQoKICByZXR1cm4gKAogICAgPGJ1dHRvbiBvbjpjbGljaz17KCkgPT4gY291bnQrK30-CiAgICAgIHtjb3VudH0gw5cgMiA9IHtkb3VibGV9CiAgICA8L2J1dHRvbj4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// counter.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Counter</span>(<span class="hljs-params">{ start = <span class="hljs-number">0</span> }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="count">count</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(start)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-derived" data-id="double">double</span> = <span class="hljs-title function_"><span class="q-call q-derived">derived</span></span>(<span class="q-id q-state" data-id="count">count</span> * <span class="hljs-number">2</span>)</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">'in the document'</span>))</span>
<span class="l"></span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> <span class="q-id q-state" data-id="count">count</span>++}&gt;</span></span>
<span class="l"><span class="language-xml">      {<span class="q-id q-state" data-id="count">count</span>} × 2 = {<span class="q-id q-derived" data-id="double">double</span>}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>count</code> state</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>double</code> derived</span></div></div>
<p><code>Counter</code> runs once. Clicking updates one text node.</p>
<h2 id="getting-started">Getting started</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">npm create qatjs my-app     <span class="hljs-comment"># a new app: package.json, index.html, routes, two pages</span></span>
<span class="l"><span class="hljs-built_in">cd</span> my-app &amp;&amp; npm install</span>
<span class="l">npx qatjs dev               <span class="hljs-comment"># the dev server; qatjs compress builds, qatjs check checks</span></span></code></pre></div>
<p>Nothing is on npm yet (0.9.0-rc.2 is in this repository only). Inside it,
<code>node packages/toolchain/bin/qatjs.js init examples/my-app</code> does the same, and <code>examples/</code> resolves
the workspace's packages without an install. The rest is in <a href="/dev">dev.md</a>.</p>
<h2 id="the-words">The words</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Word</th>
<th>What it is</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>state(init)</code></td>
<td>a value that changes: read it as a variable, assign to it</td>
</tr>
<tr>
<td><code>derived(expr)</code></td>
<td>a value computed from others, kept up to date</td>
</tr>
<tr>
<td><code>load(fn)</code></td>
<td>data from a promise: <code>loading</code>, <code>data</code>, <code>error</code>, <code>reload()</code></td>
</tr>
<tr>
<td><code>effect(fn)</code></td>
<td>runs after mount and when what it reads changes</td>
</tr>
<tr>
<td><code>watch(src, fn)</code></td>
<td>runs when <code>src</code> changes, with the value before</td>
</tr>
<tr>
<td><code>mount(fn)</code> / <code>unmount(fn)</code></td>
<td>when the component's DOM is in the document, and when it leaves</td>
</tr>
<tr>
<td><code>{if}</code> <code>{for}</code> <code>{switch}</code> <code>{try}</code></td>
<td>blocks in the markup: conditions, keyed lists, error boundaries</td>
</tr>
<tr>
<td><code>class</code>, <code>for</code>, <code>on:click</code>, <code>bind:value</code></td>
<td>attributes as HTML names them; events and two-way bindings</td>
</tr>
<tr>
<td><code>provide</code> / <code>inject</code></td>
<td>a value for the components below</td>
</tr>
</tbody>
</table></div>
<p><strong>Reserved in <code>.qx</code> files</strong> (compiler globals — they cannot be imported, declared or shadowed):
<code>state derived load effect watch mount unmount idle visible resize lazy emits emit expose provide inject raw shallow ref untrack batch defer transition invariant static</code>. (<code>lazy</code> is reserved, not an API: a component that renders only in a closed
<code>{if}</code> is loaded on first render, automatically — <a href="/compress#on-first-render">compress</a>.)</p>
<h2 id="the-one-rule-to-remember">The one rule to remember</h2>
<p>Inside a closure, a <code>state</code> variable is read <strong>live</strong>. Passed to a function, it passes its current
<strong>value</strong>; to pass the signal itself, write <code>ref(x)</code>. An imported signal or store, or one a call
gave (<code>const q = query('q', '')</code>), reads the same way in the JSX and in a function beside it.
Details: <a href="/reactivity">reactivity.md</a>.</p>
<h2 id="what-is-in-it">What is in it</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Piece</th>
<th>Where</th>
</tr>
</thead>
<tbody>
<tr>
<td>The runtime: signals, templates, blocks, keyed lists, events, custom elements</td>
<td><code>@qatjs/core</code></td>
</tr>
<tr>
<td>The <code>.qx</code> language and its checks</td>
<td><code>@qatjs/compiler</code>, <code>qatjs check</code></td>
</tr>
<tr>
<td>Router, data, stores, forms, the document head</td>
<td><code>@qatjs/router</code>, <code>@qatjs/load</code>, <code>@qatjs/store</code>, <code>@qatjs/form</code>, <code>@qatjs/head</code></td>
</tr>
<tr>
<td>The toolchain, with no configuration file</td>
<td><code>qatjs init</code>, <code>dev</code>, <code>compress</code>, <code>preview</code>, <code>test</code></td>
</tr>
<tr>
<td>Rendering on a server: server, static, island and edge builds, resumed in the browser</td>
<td><code>@qatjs/server</code>, <code>@qatjs/resume</code></td>
</tr>
<tr>
<td>Federation, and bridges for components written for React, Vue or Angular</td>
<td><code>@qatjs/federate</code>, <code>@qatjs/bridge-*</code></td>
</tr>
<tr>
<td>Moving an existing React app</td>
<td><code>qatjs migrate</code></td>
</tr>
<tr>
<td>Components, copied into your app</td>
<td><code>@qatjs/ui</code>, <code>qatjs add</code></td>
</tr>
<tr>
<td>Devtools: snapshot, replay, repro</td>
<td><code>@qatjs/devtools</code></td>
</tr>
<tr>
<td>Collaboration, secrets, device-encrypted stores</td>
<td><code>@qatjs/core/sync</code>, <code>/secret</code>, <code>@qatjs/vault</code></td>
</tr>
</tbody>
</table></div>
<p>Version <code>0.9.0-rc.2</code> is in this repository; nothing is published. <span class="repo" title="in the repository: CHANGELOG.md">CHANGELOG.md</span>
has each release.</p>
<p>The language: <span class="repo" title="in the repository: packages/compiler/SPEC.md"><code>packages/compiler/SPEC.md</code></span>. The runtime is also
usable directly from JavaScript: <a href="/runtime">runtime.md</a>.</p>
<h2 id="stability">Stability</h2>
<p>What 1.0 promises, and what it does not yet (D327). <strong>Stable</strong> means the API changes only with a
major version and an entry in the upgrade ledger. <strong>Experimental</strong> means it works and is tested,
and may change in a minor version: use it, and expect to adapt.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>Pieces</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Stable</strong></td>
<td><code>@qatjs/core</code> (the entry points the compiler imports, <code>/collections</code>, <code>/i18n</code>), the <code>.qx</code> language and <code>@qatjs/compiler</code>, <code>@qatjs/router</code>, <code>@qatjs/load</code>, <code>@qatjs/store</code>, <code>@qatjs/form</code>, <code>@qatjs/head</code>, the <code>qatjs</code> command's <code>init</code>, <code>dev</code>, <code>check</code>, <code>compress</code>, <code>preview</code>, <code>test</code>, <code>create-qatjs</code></td>
</tr>
<tr>
<td><strong>Experimental</strong></td>
<td>render modes (<code>@qatjs/server</code>, <code>@qatjs/resume</code>: server, static, island, edge), federation and the bridges (<code>@qatjs/federate</code>, <code>@qatjs/bridge-*</code>), collaboration (<code>@qatjs/core/sync</code>, <code>/live</code>, <code>/scenario</code>, <code>@qatjs/sync-server</code>, <code>@qatjs/sync-yjs</code>), secrets and <code>@qatjs/vault</code> (until its external audit), <code>@qatjs/ui</code>, the devtools, <code>qatjs migrate</code>, <code>@qatjs/policy</code>, <code>@qatjs/vitals</code>, <code>@qatjs/tanstack-query</code>, the report adapters, the editor, lint and format plugins</td>
</tr>
</tbody>
</table></div>
<h2 id="packages-and-entry-points">Packages and entry points</h2>
<ul>
<li><strong><code>@qatjs/core</code></strong> is the runtime. The compiler imports these of its entry points from the syntax
you use, so in <code>.qx</code> and <code>.tsx</code> you never import them (plain <code>.ts</code>/<code>.js</code> files do):
<code>@qatjs/core/deep</code>, <code>/deep/collections</code>, <code>/boundary</code>, <code>/transition</code>, <code>/element</code>, <code>/props</code>,
<code>/portal</code>, <code>/dynamic</code>, <code>/style</code>, <code>/keep</code>, <code>/schedule</code>, <code>/events</code> (<a href="/events">the event layer</a>),
<code>/collections/delta</code>, <code>/cold</code>, <code>/live</code> (a <code>load</code> with <code>live: true</code>), <code>/invariant</code>.</li>
<li>These you import yourself: <code>@qatjs/core/collections</code> (<code>sum</code>, <code>count</code>, <code>avg</code>, <code>sortBy</code>,
<code>groupBy</code>: <a href="/reactivity#large-collections">large collections</a>), <code>/i18n</code>
(<a href="/backend#messages-qatjscorei18n">messages</a>), <code>/version</code> and <code>/version/live</code>, <code>/sync</code> and
<code>/live/ws</code> (<a href="/collaboration">collaboration</a>), <code>/secret</code> (<a href="/secrets">secrets</a>), <code>/scenario</code>
(<a href="/collaboration#scenarios-try-a-change-before-making-it">scenarios</a>).</li>
<li><strong><code>@qatjs/*</code></strong> are separate packages:
<ul>
<li>in the browser: <code>@qatjs/router</code>, <code>@qatjs/store</code>, <code>@qatjs/load</code>, <code>@qatjs/form</code>, <code>@qatjs/head</code>,
<code>@qatjs/federate</code>, <code>@qatjs/resume</code>, <code>@qatjs/policy</code>, <code>@qatjs/vault</code>, <code>@qatjs/vitals</code>,
<code>@qatjs/sync-yjs</code>, <code>@qatjs/tanstack-query</code>, <code>@qatjs/report-sentry</code>, <code>@qatjs/report-otel</code>,
<code>@qatjs/stack</code>;</li>
<li>bridges: <code>@qatjs/bridge-react</code>, <code>@qatjs/bridge-vue</code>, <code>@qatjs/bridge-angular</code>;</li>
<li><code>@qatjs/ui</code>, copy-in components such as <code>&lt;VirtualList&gt;</code> (<code>qatjs add</code>);</li>
<li>on the server: <code>@qatjs/server</code>, <code>@qatjs/sync-server</code>;</li>
<li>for development: <code>@qatjs/devtools</code>, <code>@qatjs/devtools-panel</code>, <code>@qatjs/test</code>, <code>@qatjs/graph</code>,
<code>@qatjs/schemas</code>;</li>
<li>the tooling: <code>@qatjs/compiler</code>, <code>@qatjs/toolchain</code> (the <code>qatjs</code> command), <code>create-qatjs</code>,
<code>@qatjs/language</code>, <code>@qatjs/typescript-plugin</code>, <code>@qatjs/eslint-plugin</code>,
<code>@qatjs/prettier-plugin</code>.</li>
</ul>
</li>
</ul>
<h2 id="more">More</h2>
<ul>
<li><a href="/why">why.md</a> — the measured numbers: size, dev, migrate, federation, scale</li>
<li><a href="/reactivity">reactivity.md</a> — signals, deep state, the closure rule, lifecycle guarantees</li>
<li><a href="/runtime">runtime.md</a> — every runtime function with an example</li>
<li><a href="/components">components.md</a> — children, slots, compound components</li>
<li><a href="/events">events.md</a> — modifiers, gestures, events as signals</li>
<li><a href="/styling">styling.md</a> — scoped <code>&lt;style&gt;</code>, the <code>class:</code> and <code>style:</code> directives, compile-time checks</li>
<li><a href="/tsx">tsx.md</a> — Qat without <code>.qx</code></li>
<li><a href="/state">state.md</a> — <code>store()</code>: actions, persist, cold fields, versions</li>
<li><a href="/router">router.md</a> — routes, layouts, guards, params, typed links, <code>keep</code></li>
<li><a href="/form">form.md</a> — <code>form(schema)</code>: validation, values, submit</li>
<li><a href="/head">head.md</a> — <code>&lt;Head&gt;</code>: title, meta and link tags</li>
<li><a href="/backend">backend.md</a> — <code>qatjs api</code>'s typed client, forms from the contract, permissions, messages</li>
<li><a href="/dev">dev.md</a> — <code>qatjs init</code>, <code>qatjs dev</code>, HMR, env, plugins, stylesheets</li>
<li><a href="/testing">testing.md</a> — what one action updates, golden states, invariants and exploration, impact in pull requests</li>
<li><a href="/debug">debug.md</a> — a bug end to end: explain, snapshot, replay, test</li>
<li><a href="/compress">compress.md</a> — <code>qatjs compress</code>, <code>qatjs preview</code></li>
<li><a href="/virtual">virtual.md</a> — 100,000 rows with nodes only for those in view</li>
<li><a href="/datagrid">datagrid.md</a> — DataGrid's options (reorder, pin, group, facets, CSV…)</li>
<li><a href="/load">load.md</a> — <code>load</code>, paged lists, optimistic stores, retries, a TanStack QueryClient</li>
<li><a href="/optimization">optimization.md</a> — what the build does on its own, from a profile, and what you ask for</li>
<li><a href="/server">server.md</a> — server rendering: render modes, <code>load</code> on the server, deploying</li>
<li><a href="/federation">federation.md</a> — shells, remotes, React remotes, developing a remote</li>
<li><a href="/migrate">migrate.md</a> — <code>qatjs migrate</code> and <code>--audit</code>; what each React construct becomes</li>
<li><a href="/collaboration">collaboration.md</a> — shared documents, the relay, live loads</li>
<li><a href="/secrets">secrets.md</a> and <a href="/vault">vault.md</a> — secrets in the page, device-encrypted stores</li>
<li><a href="/security">security.md</a> and <a href="/threat-model">threat-model.md</a> — what the build enforces, what Qat claims and does not</li>
<li><a href="/graph">graph.md</a> — the program graph</li>
<li><a href="/vitals">vitals.md</a> — field Web Vitals per route</li>
<li><a href="/scale">scale.md</a> — a 100,000-line app: build, dev, HMR</li>
<li><a href="/browsers">browsers.md</a> — browser support</li>
<li><span class="repo" title="in the repository: packages/qat/DESIGN.md"><code>packages/qat/DESIGN.md</code></span> — how the reactive graph works</li>
<li><span class="repo" title="in the repository: DECISIONS.md"><code>DECISIONS.md</code></span> — every open spec point and how it was resolved</li>
<li><span class="repo" title="in the repository: CONTRIBUTING.md"><code>CONTRIBUTING.md</code></span>, <span class="repo" title="in the repository: SECURITY.md"><code>SECURITY.md</code></span></li>
</ul>
`,toc:[{level:2,id:`getting-started`,text:`Getting started`},{level:2,id:`the-words`,text:`The words`},{level:2,id:`the-one-rule-to-remember`,text:`The one rule to remember`},{level:2,id:`what-is-in-it`,text:`What is in it`},{level:2,id:`stability`,text:`Stability`},{level:2,id:`packages-and-entry-points`,text:`Packages and entry points`},{level:2,id:`more`,text:`More`}]};export{e as default};
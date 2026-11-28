var e={slug:`state`,title:`State`,description:`Use store() when you need persist, devtools or named actions; otherwise a module-scope signal/computed is the same thing with less ceremony. A store is a…`,html:`<h1 id="state">State</h1>
<p><strong>Use <code>store()</code> when you need <code>persist</code>, <code>devtools</code> or named actions; otherwise a module-scope
<code>signal</code>/<code>computed</code> is the same thing with less ceremony.</strong> A store is a convention over signals,
not a second system: every <code>state</code> field is a signal, every <code>derived</code> entry a computed, every action
a function run in <code>batch</code>.</p>
<h2 id="three-levels">Three levels</h2>
<ol>
<li><strong>Component state</strong>: <code>state</code> and <code>derived</code> inside a component (see <a href="/reactivity">reactivity</a>).</li>
<li><strong>Module state</strong>: a <code>signal</code> or <code>computed</code> exported from a plain <code>.js</code>/<code>.ts</code> module. Any <code>.qx</code>
file that imports it reads it like its own state — no provider tree.</li>
<li><strong>A store</strong>: <code>store({ state, derived, actions, persist, devtools })</code> for shared state with named
actions, persistence and an action log.</li>
</ol>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines, 2 reactive names">5 lines, 2 reactive names</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// count.js — module state</span></span>
<span class="l"><span class="hljs-keyword">import</span> { computed, signal } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="count">count</span> = <span class="hljs-title function_"><span class="q-call q-state">signal</span></span>(<span class="hljs-number">0</span>)</span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="q-id q-derived" data-id="doubled">doubled</span> = <span class="hljs-title function_"><span class="q-call q-derived">computed</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_"><span class="q-id q-state" data-id="count">count</span></span>() * <span class="hljs-number">2</span>)</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>count</code> state</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>doubled</code> derived</span></div></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines">6 lines</span><a class="try" href="/play#src=Ly8gY291bnRlci5xeCDigJQgYW4gaW1wb3J0ZWQgc2lnbmFsIHJlYWRzIChhbmQgaXMgdHJhY2tlZCkgbGlrZSBsb2NhbCBzdGF0ZQppbXBvcnQgeyBjb3VudCwgZG91YmxlZCB9IGZyb20gJy4vY291bnQuanMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBDb3VudGVyKCkgewogIHJldHVybiA8YnV0dG9uIG9uOmNsaWNrPXsoKSA9PiBjb3VudC5zZXQoY291bnQgKyAxKX0-e2NvdW50fSDDlyAyID0ge2RvdWJsZWR9PC9idXR0b24-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// counter.qx — an imported signal reads (and is tracked) like local state</span></span>
<span class="l"><span class="hljs-keyword">import</span> { count, doubled } <span class="hljs-keyword">from</span> <span class="hljs-string">'./count.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Counter</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> count.set(count + 1)}&gt;{count} × 2 = {doubled}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p>In the JSX and in a function written in the component's body, <code>count</code> is its value and <code>count.set</code>
the signal's; code that setup runs directly reads it as written, <code>count()</code>
(<a href="/reactivity#what-is-imported-and-what-a-call-gave">the closure rule</a>).</p>
<h2 id="store"><code>store()</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="20 lines, 1 reactive name">20 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// cart.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { store } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/store'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="cart">cart</span> = <span class="hljs-title function_"><span class="q-call q-state">store</span></span>({</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'cart'</span>,</span>
<span class="l">  <span class="hljs-attr">state</span>: { <span class="hljs-attr">items</span>: [] },</span>
<span class="l">  <span class="hljs-comment">// the one place \`derived\` is a function: it receives the state</span></span>
<span class="l">  <span class="hljs-attr">derived</span>: { <span class="hljs-attr">count</span>: <span class="hljs-function">(<span class="hljs-params">s</span>) =&gt;</span> s.<span class="hljs-property">items</span>.<span class="hljs-title function_">reduce</span>(<span class="hljs-function">(<span class="hljs-params">n, i</span>) =&gt;</span> n + i.<span class="hljs-property">qty</span>, <span class="hljs-number">0</span>) },</span>
<span class="l">  <span class="hljs-attr">actions</span>: {</span>
<span class="l">    <span class="hljs-title function_">add</span>(<span class="hljs-params">s, product</span>) {</span>
<span class="l">      <span class="hljs-keyword">const</span> line = s.<span class="hljs-property">items</span>.<span class="hljs-title function_">find</span>(<span class="hljs-function">(<span class="hljs-params">i</span>) =&gt;</span> i.<span class="hljs-property">id</span> === product.<span class="hljs-property">id</span>)</span>
<span class="l">      <span class="hljs-keyword">if</span> (line) line.<span class="hljs-property">qty</span>++</span>
<span class="l">      <span class="hljs-keyword">else</span> s.<span class="hljs-property">items</span>.<span class="hljs-title function_">push</span>({ ...product, <span class="hljs-attr">qty</span>: <span class="hljs-number">1</span> })</span>
<span class="l">    },</span>
<span class="l">    <span class="hljs-title function_">clear</span>(<span class="hljs-params">s</span>) {</span>
<span class="l">      s.<span class="hljs-property">items</span> = []</span>
<span class="l">    },</span>
<span class="l">  },</span>
<span class="l">  <span class="hljs-attr">persist</span>: <span class="hljs-string">'local'</span>,</span>
<span class="l">})</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>cart</code> state</span></div></div>
<ul>
<li><strong>In a component</strong> the store reads as its values and writes with <code>=</code>, in the JSX and in a
function beside it alike: <code>cart.items.length</code>, <code>cart.open = true</code>, and its actions as calls. Code
the component's setup runs directly reads a field as the signal it is, called: <code>cart.items()</code>.</li>
<li><strong>Actions</strong> receive the state as their first argument and run batched: observers run once per
action. An async action is an ordinary <code>async</code> function; only its synchronous part is batched.</li>
<li><strong>State is deep</strong> for plain objects and arrays: <code>line.qty++</code> notifies. A Map or Set in a store is
not watched inside (<code>s.tags.set(k, 1)</code> notifies nothing): replace it in the action,
<code>s.tags = new Map(s.tags).set(k, 1)</code>. (A component's <code>state(new Map)</code> in <code>.qx</code> is deep.)</li>
<li><strong>Reading</strong>: in <code>.qx</code>, a store reads like a signal — <code>cart.count</code> is the value, <code>cart.add(p)</code> calls
the action, <code>cart.coupon = 'X'</code> writes. In <code>.ts</code>, <code>cart.count()</code> reads the computed and
<code>cart.items.set([...])</code> writes; <code>const { items } = cart</code> takes out the underlying signal.</li>
<li><strong><code>persist</code></strong>: <code>'local'</code>, <code>'session'</code>, or any object with <code>getItem</code>/<code>setItem</code>. The state hydrates
when the store is created and is saved on every change, as JSON, under <code>qat:&lt;name&gt;</code>. JSON keeps
plain data only: a Map or a Set field comes back as <code>{}</code>. Without a <code>name</code> the
key is <code>qat:store</code>, so give every persisted store a name, or two of them overwrite each other.
A <code>Date</code> in the state is a <code>Date</code> when it is read back (a <code>Map</code>, a <code>Set</code> and a class are not
kept as themselves: JSON has none). With <code>'local'</code>, a write by another tab of the app is taken
as it happens, so two tabs hold one state. A storage that is refused or full keeps nothing, and
the store works.</li>
<li><strong><code>devtools: true</code></strong> logs every action with a snapshot to <code>window.__QAT_DEVTOOLS__.log</code>, and
<code>window.__QAT_DEVTOOLS__.stores[name]()</code> returns the current state.</li>
<li><strong><code>redact: ['token']</code></strong>: those fields' values never leave the page through <code>@qatjs/devtools</code>
(<code>snapshot()</code>, <code>report()</code>, the action log): their ids are listed instead (<a href="/dev#snapshot-replay-repro">dev</a>).</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines">6 lines</span><a class="try" href="/play#src=Ly8gY2FydC1idXR0b24ucXgKaW1wb3J0IHsgY2FydCB9IGZyb20gJy4vY2FydC5qcycKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIENhcnRCdXR0b24oeyBwcm9kdWN0IH0pIHsKICByZXR1cm4gPGJ1dHRvbiBvbjpjbGljaz17KCkgPT4gY2FydC5hZGQocHJvZHVjdCl9PkFkZCAoe2NhcnQuY291bnR9IGluIGNhcnQpPC9idXR0b24-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// cart-button.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { cart } <span class="hljs-keyword">from</span> <span class="hljs-string">'./cart.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">CartButton</span>(<span class="hljs-params">{ product }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> cart.add(product)}&gt;Add ({cart.count} in cart)<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<h2 id="large-stores-cold">Large stores: <code>cold</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="13 lines, 1 reactive name">13 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// catalog.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { store } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/store'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="catalog">catalog</span> = <span class="hljs-title function_"><span class="q-call q-state">store</span></span>({</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'catalog'</span>,</span>
<span class="l">  <span class="hljs-attr">state</span>: { <span class="hljs-attr">pages</span>: [] },</span>
<span class="l">  <span class="hljs-attr">cold</span>: { <span class="hljs-attr">after</span>: <span class="hljs-number">60_000</span> }, <span class="hljs-comment">// or \`cold: true\` (60 s)</span></span>
<span class="l">  <span class="hljs-attr">actions</span>: {</span>
<span class="l">    <span class="hljs-keyword">async</span> <span class="hljs-title function_">fill</span>(<span class="hljs-params">s</span>) {</span>
<span class="l">      s.<span class="hljs-property">pages</span> = <span class="hljs-keyword">await</span> (<span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">'/api/catalog'</span>)).<span class="hljs-title function_">json</span>()</span>
<span class="l">    },</span>
<span class="l">  },</span>
<span class="l">})</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>catalog</code> state</span></div></div>
<p>A field of a <code>cold</code> store that nothing has read for <code>after</code> milliseconds goes <strong>cold</strong>:</p>
<ul>
<li>It is written to IndexedDB on the user's device, and the store lets go of it. Nothing bound to it
changes, since the page already shows it.</li>
<li>Its next read brings it back:
<ul>
<li>at once, while the browser still holds the value (until the garbage collector clears it);</li>
<li>else from IndexedDB, asynchronously. Meanwhile the read returns a copy of the field's initial
value, <code>pending(catalog)</code> (from <code>@qatjs/core/cold</code>) is <code>true</code>, and what read the field reruns when it
is back.</li>
</ul>
</li>
<li>Rows still referenced elsewhere (a derived's filtered list) come back as the same objects, with
what was written to them.</li>
</ul>
<p>What it saves is measured by <code>node scripts/measure/cold.mjs</code>: a store holding 50 pages of data (50 ×
400 rows), the data's share of the heap after 5 minutes without a read, with <code>cold</code> and without,
on a CPU slowed 4×. The target is 60 % lower; a 25-second run measured 85 % lower, and the full
5-minute run has not been made yet.</p>
<p><strong>Rules:</strong></p>
<ul>
<li>Write <code>cold</code> in the <code>store({ … })</code> literal: the compiler sees it there. A module with a cold
store uses <code>@qatjs/core/cold</code>'s store, which behaves the same; @qatjs/store's own bytes do not change.</li>
<li>A field's initial value always stays in memory: fill a large store with an action (a load),
not in <code>state</code>.</li>
<li>While <code>pending</code>, replace a field with <code>set()</code> or an assignment (that wins over the restore). A
write in place into the stand-in copy is lost, and <code>qatjs dev</code> says so in the console.</li>
<li>Never cold:
<ul>
<li>a value IndexedDB cannot clone (functions, DOM nodes);</li>
<li>a <code>redact</code> field (its value never leaves the page);</li>
<li>primitives;</li>
<li>a store on a server, or in a browser without IndexedDB.</li>
</ul>
</li>
<li>&quot;Not read&quot; is the rule, not &quot;no subscribers&quot;. A store cannot count its readers without a hook the
core does not have (D288), and a bound field going cold is harmless: nothing is written.</li>
<li><code>@qatjs/devtools</code> shows a cold field greyed, &quot;in IndexedDB&quot;, with its size, without bringing it
back.</li>
<li><code>keep</code> pages do not go cold: a kept page's state stays in memory as it is.</li>
</ul>
<h2 id="a-state-that-changes-between-deploys-version-and-migrate">A state that changes between deploys: <code>version</code> and <code>migrate</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="10 lines, 1 reactive name">10 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// stores/draft.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { store } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/store'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="draft">draft</span> = <span class="hljs-title function_"><span class="q-call q-state">store</span></span>({</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'draft'</span>,</span>
<span class="l">  <span class="hljs-attr">state</span>: { <span class="hljs-attr">fullName</span>: <span class="hljs-string">''</span>, <span class="hljs-attr">email</span>: <span class="hljs-string">''</span>, <span class="hljs-attr">address</span>: <span class="hljs-literal">null</span> },</span>
<span class="l">  <span class="hljs-attr">version</span>: <span class="hljs-number">2</span>,</span>
<span class="l">  <span class="hljs-attr">migrate</span>: { <span class="hljs-number">2</span>: <span class="hljs-function">(<span class="hljs-params">s</span>) =&gt;</span> ({ ...s, <span class="hljs-attr">fullName</span>: s.<span class="hljs-property">name</span> }) },</span>
<span class="l">  <span class="hljs-attr">persist</span>: <span class="hljs-string">'session'</span>,</span>
<span class="l">})</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>draft</code> state</span></div></div>
<p>A persisted store's saved state outlives the build that wrote it. So does an open session's, which
a live switch hands to the new build. With <code>version</code>, a state saved by an older version is migrated
before the store reads it. The written migrations run in order (<code>migrate[2]</code> turns version 1 into
version 2), then the fields are taken as this version has them: one it no longer has is dropped,
a new one starts at its initial value. The version is saved beside the state.</p>
<p>The build says when a migration must be written. <code>qatjs compress</code> compares each store with the same
store in the builds it keeps (<code>dist/versions.json</code>). It reads the stores it can find: a <code>const x = store({ … })</code> literal at the top of a <code>.js</code>, <code>.mjs</code>
or <code>.ts</code> file under <code>src/</code> (exported or not), when it is persisted — in a
<a href="/compress#switching-in-place-qatjscoreversionlive">live</a> build, every such store. A store in a
<code>.qx</code> file, or one made inside a function, is not compared, so its changes are not checked:</p>
<ul>
<li>a field added with a start a missing value can take (<code>null</code>, <code>0</code>, <code>''</code>, <code>false</code>, <code>[]</code>, <code>{}</code>), or
a field removed: nothing to write;</li>
<li>a field whose shape changed, a field removed alongside one added (a rename or a split), or a
field added with another start: <code>QX-STORE-MIGRATION-NEEDED</code>, and the build stops. Raise
<code>version</code> and write its <code>migrate</code>. Nothing is guessed.</li>
</ul>
<p>A store with <code>version</code> compiles to <code>@qatjs/store/version</code> (442 B over the store), as <code>cold</code> does to
<code>@qatjs/core/cold</code>.</p>
<h2 id="one-store-per-tree-storescoped">One store per tree: <code>store.scoped</code></h2>
<p>A module-scope store is one global instance — right in the browser. When each subtree needs its
own instance (a wizard, a panel opened twice; and on a server, every request), create it in the
component that owns the tree and provide it:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="8 lines">8 lines</span><a class="try" href="/play#src=Ly8gcGFuZWwucXgKaW1wb3J0IHsgc3RvcmUgfSBmcm9tICdAcWF0anMvc3RvcmUnCmltcG9ydCB7IEZpbHRlcnMgfSBmcm9tICcuL3Rva2Vucy5qcycKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFBhbmVsKHsgY2hpbGRyZW4gfSkgewogIHByb3ZpZGUoRmlsdGVycywgc3RvcmUuc2NvcGVkKHsgc3RhdGU6IHsgcXVlcnk6ICcnIH0sIGFjdGlvbnM6IHsgY2xlYXI6IChzKSA9PiAocy5xdWVyeSA9ICcnKSB9IH0pKQogIHJldHVybiA8c2VjdGlvbj57Y2hpbGRyZW59PC9zZWN0aW9uPgp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// panel.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { store } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/store'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Filters</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./tokens.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Panel</span>(<span class="hljs-params">{ children }</span>) {</span>
<span class="l">  <span class="hljs-title function_">provide</span>(<span class="hljs-title class_">Filters</span>, store.<span class="hljs-title function_">scoped</span>({ <span class="hljs-attr">state</span>: { <span class="hljs-attr">query</span>: <span class="hljs-string">''</span> }, <span class="hljs-attr">actions</span>: { <span class="hljs-attr">clear</span>: <span class="hljs-function">(<span class="hljs-params">s</span>) =&gt;</span> (s.<span class="hljs-property">query</span> = <span class="hljs-string">''</span>) } }))</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="7 lines">7 lines</span><a class="try" href="/play#src=Ly8gc2VhcmNoLWJveC5xeCDigJQgYW55d2hlcmUgYmVsb3cgdGhlIHBhbmVsCmltcG9ydCB7IEZpbHRlcnMgfSBmcm9tICcuL3Rva2Vucy5qcycKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFNlYXJjaEJveCgpIHsKICBjb25zdCBmaWx0ZXJzID0gaW5qZWN0KEZpbHRlcnMpCiAgcmV0dXJuIDxpbnB1dCBiaW5kOnZhbHVlPXtmaWx0ZXJzLnF1ZXJ5fSAvPgp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// search-box.qx — anywhere below the panel</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Filters</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./tokens.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">SearchBox</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> filters = <span class="hljs-title function_">inject</span>(<span class="hljs-title class_">Filters</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{filters.query}</span> /&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p><code>store.scoped(def)</code> creates an instance owned by the calling component: its effects (persistence)
are disposed with it.</p>
<h2 id="what-is-deliberately-absent">What is deliberately absent</h2>
<p>No middleware, no undo/redo, no transactions beyond <code>load</code>'s <code>mutate</code>. These are recorded non-goals
(additions §4.3): a store is signals plus a naming convention, and staying small is the point.</p>
`,toc:[{level:2,id:`three-levels`,text:`Three levels`},{level:2,id:`store`,text:`store()`},{level:2,id:`large-stores-cold`,text:`Large stores: cold`},{level:2,id:`a-state-that-changes-between-deploys-version-and-migrate`,text:`A state that changes between deploys: version and migrate`},{level:2,id:`one-store-per-tree-storescoped`,text:`One store per tree: store.scoped`},{level:2,id:`what-is-deliberately-absent`,text:`What is deliberately absent`}]};export{e as default};
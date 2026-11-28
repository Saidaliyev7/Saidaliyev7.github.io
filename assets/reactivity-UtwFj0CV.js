var e={slug:`reactivity`,title:`Reactivity`,description:`A component is a function that runs exactly once per instance. It creates state, wires DOM nodes to it, and returns. When state changes, only the nodes (and…`,html:`<h1 id="reactivity">Reactivity</h1>
<h2 id="setup-runs-once">Setup runs once</h2>
<p>A component is a function that runs <strong>exactly once per instance</strong>. It creates state, wires DOM
nodes to it, and returns. When state changes, only the nodes (and effects) that read it update.
There is no re-render, so there is nothing to memoize and no dependency array to get wrong.</p>
<h2 id="the-primitives">The primitives</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th><code>.qx</code></th>
<th>Runtime</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>let x = state(v)</code></td>
<td><code>signal(v)</code></td>
<td>a value you can write</td>
</tr>
<tr>
<td><code>let y = derived(expr)</code></td>
<td><code>computed(() =&gt; expr)</code></td>
<td>a value computed from others; lazy, cached</td>
</tr>
<tr>
<td><code>effect(() =&gt; …)</code></td>
<td><code>effect(fn)</code></td>
<td>runs after mount and again when what it read changes</td>
</tr>
<tr>
<td><code>watch(a, (now, before) =&gt; …)</code></td>
<td><code>watch(() =&gt; a, fn)</code></td>
<td>runs only when <code>a</code> changes, never initially</td>
</tr>
<tr>
<td><code>mount(() =&gt; …)</code></td>
<td><code>onMount(fn)</code></td>
<td>runs once, after the component's DOM is in the document</td>
</tr>
<tr>
<td><code>unmount(() =&gt; …)</code></td>
<td><code>onCleanup(fn)</code></td>
<td>runs once, when the component goes away</td>
</tr>
</tbody>
</table></div>
<p><code>derived</code> and <code>watch</code> take the expression itself; the compiler makes the getter. An arrow there
(<code>watch(() =&gt; a, fn)</code>, <code>derived(() =&gt; a + b)</code>) would watch or hold a function, so it is an error,
<code>QX-ARROW-SOURCE</code>, whose fix-it is the expression. (<code>.tsx</code> writes the getters out: see tsx.md.)</p>
<p>Reads are tracked automatically: whatever a <code>derived</code>, <code>effect</code> or DOM binding reads during its run
becomes its dependency, and dependencies are re-collected on every run (so <code>cond ? a : b</code> depends on
<code>a</code> <em>or</em> <code>b</code>, never both).</p>
<p>Updates are <strong>glitch-free</strong>: a <code>derived</code> recomputes at most once per change and only if someone
reads it, and effects run after every <code>derived</code> has settled. Writes inside <code>batch()</code> (and inside
store actions) notify once, at the end.</p>
<p>Equality is <code>Object.is</code>: writing the same value does nothing.</p>
<p>A derived value that reads itself — alone, or through the values it reads — throws where it is
read: <code>qat: a derived reads what reads it</code>. Two that need each other are one value, or one of
them is a state an effect writes.</p>
<h2 id="the-closure-rule">The closure rule</h2>
<p>This is the single most important rule for correct Qat code.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="7 lines, 1 reactive name">7 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="count">count</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-number">0</span>)</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> <span class="hljs-title function_">log</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="q-id q-state" data-id="count">count</span>) <span class="hljs-comment">// reads count LIVE, at call time</span></span>
<span class="l"><span class="hljs-built_in">setTimeout</span>(log, <span class="hljs-number">1000</span>)                <span class="hljs-comment">// logs the value one second from now</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">track</span>(<span class="q-id q-state" data-id="count">count</span>)                         <span class="hljs-comment">// passes the current VALUE (a number)</span></span>
<span class="l"><span class="hljs-title function_">track</span>(<span class="hljs-title function_">ref</span>(<span class="q-id q-state" data-id="count">count</span>))                    <span class="hljs-comment">// passes the signal itself, so track() can read it later</span></span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>count</code> state</span></div></div>
<ul>
<li>A <code>state</code>/<code>derived</code> variable used <strong>inside a closure</strong> (arrow function, callback, event handler)
is read when the closure runs. There are no stale closures.</li>
<li>A <code>state</code>/<code>derived</code> variable used <strong>as an argument</strong> passes its current value.</li>
<li><code>ref(x)</code> passes the underlying signal (a function: call it to read, <code>.set(v)</code> to write).</li>
</ul>
<h3 id="what-is-imported-and-what-a-call-gave">What is imported, and what a call gave</h3>
<p>A signal or a store need not be declared with <code>state</code> in the file: it is imported
(<code>import { session } from './session.js'</code>), or a call gave it (<code>const { cart } = useStores()</code>,
<code>const q = query('q', '')</code>). In the JSX, and in <strong>a function written in the component's body</strong> — a
handler with a name, a helper — such a name reads as a <code>state</code> does:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="12 lines">12 lines</span><a class="try" href="/play#src=aW1wb3J0IHsgY291bnQgfSBmcm9tICcuL2NvdW50LmpzJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQ291bnRlcigpIHsKICBjb25zdCBxID0gcXVlcnkoJ3EnLCAnJykKICBjb25zdCB7IGNhcnQgfSA9IHVzZVN0b3JlcygpCgogIGNvbnN0IGFkZCA9ICgpID0-IHsKICAgIGNvdW50LnNldChjb3VudCArIDEpICAgICAgICAvLyBgY291bnRgIGlzIGl0cyB2YWx1ZTsgYGNvdW50LnNldGAgaXMgdGhlIHNpZ25hbCdzCiAgICBpZiAocSkgY2FydC5vcGVuID0gdHJ1ZSAgICAgLy8gYHFgIGlzIGl0cyB2YWx1ZTsgYSBzdG9yZSdzIGZpZWxkIGlzIHJlYWQgYW5kIHdyaXR0ZW4gYnkgbmFtZQogIH0KICByZXR1cm4gPGJ1dHRvbiBvbjpjbGljaz17YWRkfT57Y291bnR9PC9idXR0b24-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { count } <span class="hljs-keyword">from</span> <span class="hljs-string">'./count.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Counter</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> q = <span class="hljs-title function_">query</span>(<span class="hljs-string">'q'</span>, <span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> { cart } = <span class="hljs-title function_">useStores</span>()</span>
<span class="l"></span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">add</span> = (<span class="hljs-params"></span>) =&gt; {</span>
<span class="l">    count.<span class="hljs-title function_">set</span>(count + <span class="hljs-number">1</span>)        <span class="hljs-comment">// \`count\` is its value; \`count.set\` is the signal's</span></span>
<span class="l">    <span class="hljs-keyword">if</span> (q) cart.<span class="hljs-property">open</span> = <span class="hljs-literal">true</span>     <span class="hljs-comment">// \`q\` is its value; a store's field is read and written by name</span></span>
<span class="l">  }</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{add}</span>&gt;</span>{count}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<ul>
<li>the name alone is the <strong>value</strong>; <code>x.set(v)</code>, <code>x.update(fn)</code>, <code>x()</code> and <code>ref(x)</code> are the signal;</li>
<li>a plain <code>let</code> (or a constant that is a literal, an arrow, a function) is a variable, as written;</li>
<li>code that setup evaluates directly — not inside a function, not in the JSX — reads an import as
written: <code>const first = count()</code>. It runs once; nothing there would re-read.</li>
</ul>
<p><code>x.set(v)</code> returns <code>v</code>, as an assignment does: <code>const next = count.set(count + 1)</code>.</p>
<h2 id="deep-state">Deep state</h2>
<p><code>state(v)</code> is deep when <code>v</code> is a plain object, an array, a <code>Map</code> or a <code>Set</code>: nested reads are
tracked per path and nested writes notify only the readers of that path. Anything else (class
instances, <code>Date</code>, DOM nodes, functions) makes a plain signal that notifies when replaced.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="5 lines, 1 reactive name">5 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="todos">todos</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>([{ <span class="hljs-attr">text</span>: <span class="hljs-string">'milk'</span>, <span class="hljs-attr">done</span>: <span class="hljs-literal">false</span> }])</span>
<span class="l"></span>
<span class="l"><span class="q-id q-state" data-id="todos">todos</span>[<span class="hljs-number">0</span>].<span class="hljs-property">done</span> = <span class="hljs-literal">true</span>          <span class="hljs-comment">// re-runs only what read todos[0].done</span></span>
<span class="l"><span class="q-id q-state" data-id="todos">todos</span>.<span class="hljs-title function_">push</span>({ <span class="hljs-attr">text</span>: <span class="hljs-string">'eggs'</span> })  <span class="hljs-comment">// in place; notifies \`length\` and the new index</span></span>
<span class="l"><span class="q-id q-state" data-id="todos">todos</span> = []                    <span class="hljs-comment">// replaces the whole value; everything that read todos updates</span></span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>todos</code> state</span></div></div>
<p>Rules:</p>
<ol>
<li>Deep means <strong>plain objects</strong> (<code>{}</code> or <code>Object.create(null)</code>), <strong>arrays</strong>, and <strong><code>Map</code>/<code>Set</code></strong>
instances (not subclasses). Frozen objects are never proxied. (Map/Set support is a separate
entry point, <code>@qatjs/core/deep/collections</code>; the compiler loads it when a <code>state</code> starts as a Map or Set.
In plain JS, <code>import '@qatjs/core/deep/collections'</code>.)</li>
<li>Proxies are cached: the same object always yields the same proxy, nested values become proxies
lazily when read, and <code>raw(p)</code> returns the object behind <code>p</code> (<code>raw(p) === raw(p2)</code> whenever they
wrap the same object).</li>
<li>Tracking is path-level: an <code>effect</code> reading <code>list[3].name</code> re-runs only when <code>list[3].name</code>, the
element <code>list[3]</code>, or <code>list</code> itself changes.</li>
<li>Array methods (<code>push</code>, <code>pop</code>, <code>shift</code>, <code>unshift</code>, <code>splice</code>, <code>sort</code>, <code>reverse</code>, <code>fill</code>,
<code>copyWithin</code>) mutate in place and notify once, at the end of the call. Calling them inside an
<code>effect</code> does not make the effect depend on the array.</li>
<li>Iteration (<code>for…of</code>, <code>map</code>, <code>filter</code>, <code>Object.keys</code>, a Map's or Set's iterators and <code>forEach</code>,
<code>size</code>) depends on the key set <em>and</em> reads every element, so it re-runs when anything is added,
removed or replaced. <code>map.get(k)</code>, <code>map.has(k)</code>, <code>set.has(v)</code> and <code>'k' in obj</code> depend on that one
key.</li>
<li>Writing an <code>Object.is</code>-equal value notifies nothing.</li>
<li>Assigning <code>x = value</code> replaces the whole value; a new proxy wraps the new object.</li>
<li>Storing a proxy into another stores the plain object (no proxy-in-proxy); reading it back gives
the proxy again.</li>
<li>Writes made through <code>raw(x)</code> are <strong>not</strong> tracked — use it only to hand data out.</li>
<li><code>JSON.stringify(x)</code> works on proxies. <code>structuredClone</code>, <code>postMessage</code> and libraries that
mutate or compare identities need <code>raw(x)</code>.</li>
</ol>
<h3 id="state-that-starts-empty">State that starts empty</h3>
<p>Whether a value is proxied is decided by what can be stored in it, and the compiler decides that
at compile time from the initializer and the type argument:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="3 lines, 3 reactive names">3 lines, 3 reactive names</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="n">n</span> = <span class="q-call q-state">state</span>&lt;number | <span class="hljs-literal">null</span>&gt;(<span class="hljs-literal">null</span>)   <span class="hljs-comment">// 1. only primitives fit: a plain signal, no proxy code at all</span></span>
<span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="user">user</span> = <span class="q-call q-state">state</span>&lt;<span class="hljs-title class_">User</span> | <span class="hljs-literal">null</span>&gt;(<span class="hljs-literal">null</span>)  <span class="hljs-comment">// 2. an object type: writes go through deep()</span></span>
<span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="picked">picked</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-literal">null</span>)             <span class="hljs-comment">// 3. untyped: also deep-capable, to be safe</span></span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>n</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>user</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>picked</code> state</span></div></div>
<ol>
<li>A type argument made only of primitive and literal types (<code>number | null</code>, <code>'a' | 'b'</code>,
<code>string</code>) compiles to a plain signal; writes are stored as they are and the file does not load
<code>@qatjs/core/deep</code>.</li>
<li>An object (or array, Map, Set) type is <em>deep-capable</em>: the signal starts plain and every object
written into it is proxied, so <code>user = { name: 'x' }; user.name = 'y'</code> updates the UI.</li>
<li>Without a type argument the compiler cannot know what will be stored, so it is deep-capable too.
That is correct but not free: in the js-framework-benchmark app (<code>benchmarks/js-framework-benchmark</code>,
measured when the <code>.qx</code> version was written, not repeated since), <code>let selected = state(null)</code>
holding a row id made &quot;select row&quot; 1.17–1.47× Solid's time and the bundle 1.4 kB larger; typed
as <code>state&lt;number | null&gt;(null)</code> it was 0.81× Solid's again. Type the empty state when it holds
primitives.</li>
</ol>
<p>An empty array needs a type under <code>strict</code> TypeScript: <code>[]</code> alone is <code>never[]</code>, so
<code>let items = state([]); items.push(todo)</code> is a type error in <code>qatjs check</code> (&quot;not assignable to
parameter of type 'never'&quot;). Give the type argument, <code>state&lt;Todo[]&gt;([])</code> (a JSDoc cast does not
reach it). A large list is usually <code>shallow</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="2 lines, 2 reactive names">2 lines, 2 reactive names</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="rows">rows</span> = <span class="q-call q-state">shallow</span>&lt;<span class="hljs-title class_">Row</span>[]&gt;([])        <span class="hljs-comment">// the idiom for a list you replace rather than mutate</span></span>
<span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="tags">tags</span> = <span class="q-call q-state">state</span>&lt;string[]&gt;([])       <span class="hljs-comment">// a deep list you push into</span></span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>rows</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>tags</code> state</span></div></div>
<h3 id="shallow"><code>shallow</code></h3>
<p><code>let rows = shallow(bigList)</code> is a plain signal: it notifies only when you assign a new value, and
its elements are never proxied. (In plain JS this is simply <code>signal(bigList)</code>.) Use it for large lists (more than ~1,000 items) and for anything you
hand to third-party libraries.</p>
<h2 id="ownership-and-cleanup">Ownership and cleanup</h2>
<p>Everything reactive belongs to the component (or block branch, or list row) that created it. When
that goes away, its effects, watches, <code>derived</code> values, timers registered with <code>unmount</code>, and
in-flight <code>load</code> requests are disposed — children first, then the parent, each in reverse order of
creation. You never unsubscribe by hand.</p>
<p><strong>A function named <code>use…</code></strong> is one a component's setup calls — what React calls a custom hook:
<code>function useMouse() { … }</code>, in the component's file or in a <code>.ts</code> beside it. An <code>effect</code> or a
<code>watch</code> written in it belongs to the component that called it. In any other nested function (a
handler, a callback) they are refused: nothing would own them.</p>
<p>Two limits, both of code that is wrong or unusual. An effect that writes what it reads runs
again without end: it is stopped after a million runs in one flush, with an error that says
what to do, in a build as in <code>qatjs dev</code>. And a chain of <code>derived</code> values each
reading the one before — a running total down a list — may be as long as the list: a change at
its start reaches its end in a loop, not a call per link. What stays a call per link is a
chain's <em>first</em> evaluation from its far end (nothing is known yet of what each link reads): past
a few thousand links that exceeds the stack, reported like any error of a derived. Read in order
— as rows are rendered — it never is that deep.</p>
<h2 id="lifecycle-guarantees">Lifecycle guarantees</h2>
<div class="code"><div class="code-bar"><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">setup (1×) → mount (DOM attached, before paint) → effects/watch → unmount (reverse order)</span></code></pre></div>
<ol>
<li>Setup runs exactly once per instance.</li>
<li>Parent setup → children setup (in tree order) → children mount → parent mount. A parent's
<code>mount</code> sees its children's DOM.</li>
<li><code>mount</code> runs synchronously right after the DOM is inserted into the document — before paint.</li>
<li><code>effect</code> runs once after mount, then whenever its dependencies change; its cleanup runs before
each re-run and on unmount.</li>
<li><code>watch</code> does not run initially and receives <code>(now, before)</code>.</li>
<li>There is no component-level update phase.</li>
<li>Unmount disposes everything in reverse order; <code>load</code> requests are aborted; event listeners need
no cleanup (they are delegated).</li>
<li>Setup cannot be async — use <code>load</code>.</li>
<li><code>keep</code> (router, tabs) preserves an instance: its state, scroll position and form values survive
navigating away and back.</li>
<li><code>transition:fade</code> / <code>transition:slide={{ duration: 300 }}</code> animate in on insert; leaving waits
for the animation before removing the node.</li>
</ol>
<p>Each guarantee is a test in <code>packages/qat/test/lifecycle.test.ts</code>.</p>
<h2 id="large-lists">Large lists</h2>
<p>A <code>{for}</code> creates every row in one go. For lists in the thousands:</p>
<ul>
<li><strong><code>chunked(list, n)</code></strong> renders the first <code>n</code> items at once and <code>n</code> more per background task:
<code>{for (const row of chunked(rows, 500))}</code> keeps each task's script short (creating 10,000 rows:
under 8 ms per task, against ~30 ms in one go). Keys work as in a plain <code>{for}</code>.</li>
<li><strong>The layout side is CSS.</strong> Each new chunk makes the browser restyle and lay out the list again;
for a 10,000-row striped table that alone is 70–100 ms per frame, whatever the script does.
<code>content-visibility: auto</code> with <code>contain-intrinsic-size</code> on block-level rows lets the browser skip
off-screen rows, and avoiding <code>:nth-child</code>/<code>:nth-of-type</code> striping avoids restyling every row on
each append.</li>
<li><strong><code>&lt;VirtualList&gt;</code></strong> (<code>@qatjs/ui</code>, copied into your app) keeps only the visible rows in the DOM at
all: the answer for very large or endless data. It is a <code>role=&quot;list&quot;</code> named by its <code>label</code> prop,
scrolls by keyboard (it takes focus), and its rows carry <code>aria-posinset</code>/<code>aria-setsize</code>, so a
screen reader still says &quot;501 of 10,000&quot;.</li>
</ul>
<h2 id="large-collections">Large collections</h2>
<p>A <code>derived</code> already knows <em>which</em> derived to recompute. Over a large collection it can also know
<em>what inside it</em> to recompute: one element changed, so only that element's part of the chain runs
again.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="9 lines, 3 reactive names">9 lines, 3 reactive names</span><a class="try" href="/play#src=Ly8gcmVwb3J0LnF4CmltcG9ydCB7IHNvcnRCeSwgc3VtIH0gZnJvbSAnQHFhdGpzL2NvcmUvY29sbGVjdGlvbnMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBSZXBvcnQoKSB7CiAgbGV0IHJvd3MgPSBzdGF0ZTxSb3dbXT4oW10pIC8vIGEgZGVlcCBzdG9yZSwgZmlsbGVkIGJ5IGEgbG9hZCBvciBhIHN0b3JlIGFjdGlvbgogIGxldCB0b3RhbCA9IGRlcml2ZWQocm93cy5maWx0ZXIoKHIpID0-IHIucXR5ID4gMCkubWFwKChyKSA9PiByLnByaWNlICogci5xdHkpLnJlZHVjZShzdW0sIDApLCB7IGluY3JlbWVudGFsOiB0cnVlIH0pCiAgbGV0IGNoZWFwZXN0ID0gZGVyaXZlZChzb3J0Qnkocm93cy5maWx0ZXIoKHIpID0-IHIub3BlbiksIChyKSA9PiByLnByaWNlKSwgeyBpbmNyZW1lbnRhbDogdHJ1ZSB9KQogIHJldHVybiA8cD57dG90YWx9IMK3IHtjaGVhcGVzdFswXT8ubmFtZX08L3A-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// report.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { sortBy, sum } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/collections'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Report</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="rows">rows</span> = <span class="q-call q-state">state</span>&lt;<span class="hljs-title class_">Row</span>[]&gt;([]) <span class="hljs-comment">// a deep store, filled by a load or a store action</span></span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-derived" data-id="total">total</span> = <span class="hljs-title function_"><span class="q-call q-derived">derived</span></span>(<span class="q-id q-state" data-id="rows">rows</span>.<span class="hljs-title function_">filter</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-property">qty</span> &gt; <span class="hljs-number">0</span>).<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-property">price</span> * r.<span class="hljs-property">qty</span>).<span class="hljs-title function_">reduce</span>(sum, <span class="hljs-number">0</span>), { <span class="hljs-attr">incremental</span>: <span class="hljs-literal">true</span> })</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-derived" data-id="cheapest">cheapest</span> = <span class="hljs-title function_"><span class="q-call q-derived">derived</span></span>(<span class="hljs-title function_">sortBy</span>(<span class="q-id q-state" data-id="rows">rows</span>.<span class="hljs-title function_">filter</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-property">open</span>), <span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-property">price</span>), { <span class="hljs-attr">incremental</span>: <span class="hljs-literal">true</span> })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{<span class="q-id q-derived" data-id="total">total</span>} · {<span class="q-id q-derived" data-id="cheapest">cheapest</span>[0]?.name}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>rows</code> state</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>total</code> derived</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>cheapest</code> derived</span></div></div>
<p><strong>The chain.</strong> It reads a deep store collection (a <code>state([...])</code>, or a path into one). It then
has <code>filter</code>, <code>map</code> and <code>sortBy</code> stages in any order, and at most one end: <code>length</code>, <code>reduce</code>,
<code>find</code>, <code>some</code>, <code>every</code> or <code>groupBy</code>. <code>sortBy(xs, key)</code> and <code>groupBy(xs, key)</code> come from
<code>@qatjs/core/collections</code>, with the reducers <code>sum</code>, <code>count</code> and <code>avg</code> (<code>xs.reduce(sum, 0)</code>). They are plain
functions anywhere; in a chain the compiler recognizes them.</p>
<p><strong>Delta mode.</strong> With <code>{ incremental: true }</code>, or when the collection is known large (a
<code>state(static(…))</code> of 500 elements or more), the compiler proves the callbacks pure:</p>
<ul>
<li>each callback is written in place;</li>
<li>it takes one parameter (a reducer, two): the index would change with every insertion;</li>
<li>it reads only its element, its own locals, signals, constants and pure built-ins (<code>Math.*</code>
but <code>random</code>, string and array methods that do not mutate);</li>
<li>it writes nothing outside itself.</li>
</ul>
<p>The chain then compiles to <code>incremental(…)</code> from <code>@qatjs/core/collections/delta</code>.</p>
<p><strong>What one change costs.</strong></p>
<ul>
<li>A changed element reruns that element's callbacks, plus a scan of √n records to find it.</li>
<li>Then each stage forwards only that change:
<ul>
<li>a filter: the element entered, left, stayed or changed;</li>
<li>a map: the element's value;</li>
<li><code>sortBy</code>: one remove and one insert;</li>
<li><code>sum</code>, <code>count</code>, <code>avg</code> and a literal <code>(a, b) =&gt; a + b</code>: an inverse;</li>
<li><code>max</code>, <code>min</code> and other reducers: the records folded again, without rerunning a callback.</li>
</ul>
</li>
<li>On a 10,000-row report, one price change costs about 0.02 ms against about 3 ms for the chain
as written (<code>node scripts/measure/collections.mjs</code>: 0.018 ms against 2.87 ms in a short run; its
full timed run is still to be made).</li>
<li>A signal read inside a callback (<code>r.price &gt; threshold</code>) reruns every element when it changes.
That is the chain as written.</li>
</ul>
<p><strong>What stays the same.</strong></p>
<ul>
<li>The first computation runs the chain as written, so a page rendered once (on a server) costs
what it did.</li>
<li>The next computation builds the per-element graph, once. It costs about 2–3 times one run of the
chain, and the graph holds about as much memory again as the collection.</li>
<li>Below 500 elements the chain always runs as written.</li>
<li>A change of the structure goes back through the chain as written. That is a push, a splice, or
a new array; an index replaced is one element's change.</li>
<li>It is a graph of computeds: a read inside a <code>batch</code> sees the write before it, as with any
<code>derived</code>.</li>
</ul>
<p><strong>Checked in development.</strong> In <code>qatjs dev</code> and in <code>@qatjs/test</code>, every delta result is compared with the
chain as written. A difference is <code>QX-INCREMENTAL-MISMATCH</code> in the overlay, with the stage and the
element, and the page shows the chain's result. A build has no check.</p>
<p><strong>When it is not proved.</strong> The <code>derived</code> is left as written: the same behavior, no speedup.
<code>qatjs check --suggest</code> lists each such chain with the reason (for example &quot;<code>(r) =&gt; r.at &lt; Date.now()</code> reads the clock&quot;). Asked for with <code>{ incremental: true }</code>, it is also the warning
<code>QX-INCREMENTAL-UNPROVED</code>. In <code>.tsx</code>, write <code>derived(() =&gt; rows().filter(…)…, { incremental: true })</code>.</p>
<h2 id="watch-with-debounce-or-throttle"><code>watch</code> with debounce or throttle</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="8 lines, 2 reactive names">8 lines, 2 reactive names</span><a class="try" href="/play#src=Ly8gc2VhcmNoLnF4CmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFNlYXJjaCgpIHsKICBsZXQgcXVlcnkgPSBzdGF0ZSgnJykKICBsZXQgcmVzdWx0cyA9IHN0YXRlPHN0cmluZ1tdPihbXSkKICAvLyBydW5zIDMwMCBtcyBhZnRlciB0aGUgdHlwaW5nIHN0b3BzOyBgdGhyb3R0bGU6IDMwMGAgd291bGQgcnVuIGF0IG1vc3QgZXZlcnkgMzAwIG1zIGluc3RlYWQKICB3YXRjaChxdWVyeSwgYXN5bmMgKHEpID0-IChyZXN1bHRzID0gYXdhaXQgYXBpLnNlYXJjaChxKSksIHsgZGVib3VuY2U6IDMwMCB9KQogIHJldHVybiA8aW5wdXQgYmluZDp2YWx1ZT17cXVlcnl9IC8-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// search.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Search</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="query">query</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="results">results</span> = <span class="q-call q-state">state</span>&lt;string[]&gt;([])</span>
<span class="l">  <span class="hljs-comment">// runs 300 ms after the typing stops; \`throttle: 300\` would run at most every 300 ms instead</span></span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">watch</span></span>(<span class="q-id q-state" data-id="query">query</span>, <span class="hljs-title function_">async</span> (q) =&gt; (<span class="q-id q-state" data-id="results">results</span> = <span class="hljs-keyword">await</span> api.<span class="hljs-title function_">search</span>(q)), { <span class="hljs-attr">debounce</span>: <span class="hljs-number">300</span> })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{query}</span> /&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>query</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>results</code> state</span></div></div>
<p><code>effect</code> takes no options: it re-runs whenever what it read changes. (In plain <code>.ts</code>, <code>watch</code> with
options comes from <code>@qatjs/core/schedule</code>; in <code>.qx</code>/<code>.tsx</code> the compiler picks it.)</p>
<h2 id="async-errors">Async errors</h2>
<p>An error thrown by an event handler, or a rejected promise returned by an async one, goes to the
nearest <code>onError</code> handler (<code>render(App, root, { onError })</code> or <code>onError(fn)</code>), then <code>console.error</code>
— never to an unhandled rejection. The same holds for async store actions (the caller can still
<code>await</code> and <code>catch</code>). Code that catches an error itself can pass it on with <code>report(error)</code> from
<code>@qatjs/core</code>.</p>
<h2 id="streams">Streams</h2>
<p>A WebSocket or an <code>EventSource</code> is a pattern, not an API: write each message into state, and close
the connection when the component goes away.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines, 1 reactive name">10 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gdGlja2VyLnF4CmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFRpY2tlcih7IHVybCB9KSB7CiAgbGV0IHByaWNlID0gc3RhdGU8bnVtYmVyIHwgbnVsbD4obnVsbCkKICBtb3VudCgoKSA9PiB7CiAgICBjb25zdCBzb3VyY2UgPSBuZXcgRXZlbnRTb3VyY2UodXJsKQogICAgc291cmNlLm9ubWVzc2FnZSA9IChlKSA9PiAocHJpY2UgPSBKU09OLnBhcnNlKGUuZGF0YSkucHJpY2UpCiAgICByZXR1cm4gKCkgPT4gc291cmNlLmNsb3NlKCkgLy8gcnVucyBvbiB1bm1vdW50CiAgfSkKICByZXR1cm4gPHA-e3ByaWNlID8_ICfigKYnfTwvcD4KfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// ticker.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Ticker</span>(<span class="hljs-params">{ url }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="price">price</span> = <span class="q-call q-state">state</span>&lt;number | <span class="hljs-literal">null</span>&gt;(<span class="hljs-literal">null</span>)</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> {</span>
<span class="l">    <span class="hljs-keyword">const</span> source = <span class="hljs-keyword">new</span> <span class="hljs-title class_">EventSource</span>(url)</span>
<span class="l">    source.<span class="hljs-property">onmessage</span> = <span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> (<span class="q-id q-state" data-id="price">price</span> = <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(e.<span class="hljs-property">data</span>).<span class="hljs-property"><span class="q-id q-state" data-id="price">price</span></span>)</span>
<span class="l">    <span class="hljs-keyword">return</span> <span class="hljs-function">() =&gt;</span> source.<span class="hljs-title function_">close</span>() <span class="hljs-comment">// runs on unmount</span></span>
<span class="l">  })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{<span class="q-id q-state" data-id="price">price</span> ?? '…'}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>price</code> state</span></div></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines, 1 reactive name">10 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gY2hhdC5xeApleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBDaGF0KCkgewogIGxldCBtZXNzYWdlcyA9IHN0YXRlPHN0cmluZ1tdPihbXSkKICBtb3VudCgoKSA9PiB7CiAgICBjb25zdCB3cyA9IG5ldyBXZWJTb2NrZXQoJ3dzczovL2NoYXQuZXhhbXBsZS9yb29tJykKICAgIHdzLm9ubWVzc2FnZSA9IChlKSA9PiBtZXNzYWdlcy5wdXNoKGUuZGF0YSkKICAgIHJldHVybiAoKSA9PiB3cy5jbG9zZSgpCiAgfSkKICByZXR1cm4gPHVsPntmb3IgKGNvbnN0IG0gb2YgbWVzc2FnZXMpfTxsaT57bX08L2xpPnsvZm9yfTwvdWw-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// chat.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Chat</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="messages">messages</span> = <span class="q-call q-state">state</span>&lt;string[]&gt;([])</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> {</span>
<span class="l">    <span class="hljs-keyword">const</span> ws = <span class="hljs-keyword">new</span> <span class="hljs-title class_">WebSocket</span>(<span class="hljs-string">'wss://chat.example/room'</span>)</span>
<span class="l">    ws.<span class="hljs-property">onmessage</span> = <span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> <span class="q-id q-state" data-id="messages">messages</span>.<span class="hljs-title function_">push</span>(e.<span class="hljs-property">data</span>)</span>
<span class="l">    <span class="hljs-keyword">return</span> <span class="hljs-function">() =&gt;</span> ws.<span class="hljs-title function_">close</span>()</span>
<span class="l">  })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>{for (const m of <span class="q-id q-state" data-id="messages">messages</span>)}<span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span>{m}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>{/for}<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>messages</code> state</span></div></div>
<p>For a stream shared by many components, keep the signal in a module and open the connection once.</p>
`,toc:[{level:2,id:`setup-runs-once`,text:`Setup runs once`},{level:2,id:`the-primitives`,text:`The primitives`},{level:2,id:`the-closure-rule`,text:`The closure rule`},{level:3,id:`what-is-imported-and-what-a-call-gave`,text:`What is imported, and what a call gave`},{level:2,id:`deep-state`,text:`Deep state`},{level:3,id:`state-that-starts-empty`,text:`State that starts empty`},{level:3,id:`shallow`,text:`shallow`},{level:2,id:`ownership-and-cleanup`,text:`Ownership and cleanup`},{level:2,id:`lifecycle-guarantees`,text:`Lifecycle guarantees`},{level:2,id:`large-lists`,text:`Large lists`},{level:2,id:`large-collections`,text:`Large collections`},{level:2,id:`watch-with-debounce-or-throttle`,text:`watch with debounce or throttle`},{level:2,id:`async-errors`,text:`Async errors`},{level:2,id:`streams`,text:`Streams`}]};export{e as default};
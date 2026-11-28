var e={slug:`testing`,title:`Testing`,description:`qatjs test runs your tests in Vitest with no config file: .qx and .tsx components compile as they do in qatjs dev, the document is happy-dom, and…`,html:`<h1 id="testing">Testing</h1>
<p><code>qatjs test</code> runs your tests in <a href="https://vitest.dev" rel="noopener">Vitest</a> with no config file: <code>.qx</code> and <code>.tsx</code>
components compile as they do in <code>qatjs dev</code>, the document is happy-dom, and <code>@qatjs/test</code> holds the
test helpers.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">npm i -D vitest happy-dom @qatjs/test</span>
<span class="l">qatjs <span class="hljs-built_in">test</span>            <span class="hljs-comment"># once</span></span>
<span class="l">qatjs <span class="hljs-built_in">test</span> --watch    <span class="hljs-comment"># on every save</span></span></code></pre></div>
<p>Every test on this page runs against <code>examples/shop</code>: <code>packages/toolchain/test/docs-testing.test.ts</code>
writes each one into a copy of the shop, under the name on its first line, and runs it with
<code>qatjs test</code>.</p>
<p><code>qatjs test</code> takes Vitest's usual test files (<code>*.test.ts</code>, <code>*.spec.js</code>, …) except under <code>e2e/</code>,
where Playwright's specs live. With a <code>vitest.config.*</code> of your own, that config decides instead.</p>
<h2 id="reactive-graph-tests-what-one-action-updates">Reactive-graph tests: what one action updates</h2>
<p>In Qat a component runs once. After that, an action updates only the nodes that show what it
changed. <code>@qatjs/test</code> turns that into an assertion. <code>render()</code> mounts a component, and each action
returns what it did: the elements whose text, attributes or children changed, and how many effects
ran.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="11 lines">11 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-comment">// src/components/likes.test.ts</span></span>
<span class="l"><span class="hljs-keyword">import</span> { expect, it } <span class="hljs-keyword">from</span> <span class="hljs-string">'vitest'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/test'</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Likes</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./likes.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">it</span>(<span class="hljs-string">'a like updates its count, and runs the effect that reads it'</span>, <span class="hljs-function">() =&gt;</span> {</span>
<span class="l">  <span class="hljs-keyword">const</span> r = <span class="hljs-title function_">render</span>(<span class="hljs-title class_">Likes</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> u = r.<span class="hljs-title function_">click</span>(<span class="hljs-string">'.likes button'</span>)</span>
<span class="l">  <span class="hljs-title function_">expect</span>(u).<span class="hljs-title function_">toUpdate</span>([<span class="hljs-string">'.likes .count'</span>])</span>
<span class="l">  <span class="hljs-title function_">expect</span>(u).<span class="hljs-title function_">toRunEffects</span>(<span class="hljs-number">1</span>)</span>
<span class="l">})</span></code></pre></div>
<p><code>toUpdate</code> holds the action to <strong>exactly</strong> those nodes: no more, no fewer. A target is a selector
(<code>.count</code>, <code>li:last-child</code>), the name of a bound node in the program graph (<code>total</code>), or an
element. If a change makes one click re-render a whole list, the test fails. The failure lists
each node that was updated and not expected, and each node expected and not updated, with its graph
id:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">expected the action to update exactly ul.lines, .total</span>
<span class="l">updated, not expected:</span>
<span class="l">  + &lt;h1&gt; "Cart" (src/pages/cart.tsx#Cart.&lt;h1&gt;)</span></code></pre></div>
<p>This catches the &quot;one click updates 500 nodes&quot; regression in a unit test, long before a profiler
would. The control the user acted on is not counted as updated by its own value: typing in an input
is the user's change, not a re-render.</p>
<p>A store is read the same way. The page shows the lines and the total; removing a line updates
those two, and nothing else on the page:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="13 lines">13 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-comment">// src/pages/cart.test.ts</span></span>
<span class="l"><span class="hljs-keyword">import</span> { expect, it } <span class="hljs-keyword">from</span> <span class="hljs-string">'vitest'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/test'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { cart } <span class="hljs-keyword">from</span> <span class="hljs-string">'../stores/cart.js'</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Cart</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./cart.tsx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">it</span>(<span class="hljs-string">'removing a line updates the lines and the total, nothing else'</span>, <span class="hljs-function">() =&gt;</span> {</span>
<span class="l">  cart.<span class="hljs-title function_">add</span>({ <span class="hljs-attr">id</span>: <span class="hljs-string">'1'</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">'Kettle'</span>, <span class="hljs-attr">price</span>: <span class="hljs-number">40</span> }, <span class="hljs-number">2</span>)</span>
<span class="l">  cart.<span class="hljs-title function_">add</span>({ <span class="hljs-attr">id</span>: <span class="hljs-string">'2'</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">'Teapot'</span>, <span class="hljs-attr">price</span>: <span class="hljs-number">25</span> })</span>
<span class="l">  <span class="hljs-keyword">const</span> r = <span class="hljs-title function_">render</span>(<span class="hljs-title class_">Cart</span>)</span>
<span class="l">  <span class="hljs-title function_">expect</span>(r.<span class="hljs-title function_">click</span>(<span class="hljs-string">'.lines li:last-child .remove'</span>)).<span class="hljs-title function_">toUpdate</span>([<span class="hljs-string">'ul.lines'</span>, <span class="hljs-string">'.total'</span>])</span>
<span class="l">  <span class="hljs-title function_">expect</span>(r.<span class="hljs-title function_">q</span>(<span class="hljs-string">'.total'</span>).<span class="hljs-property">textContent</span>).<span class="hljs-title function_">toContain</span>(<span class="hljs-string">'80'</span>)</span>
<span class="l">})</span></code></pre></div>
<h3 id="actions">Actions</h3>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Action</th>
<th>Does</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>r.click(t)</code>, <code>r.input(t, value)</code>, <code>r.change(t, value)</code>, <code>r.keydown(t, key)</code>, <code>r.focus(t)</code>, <code>r.submit(t)</code></td>
<td>A user event on the target</td>
</tr>
<tr>
<td><code>r.act(() =&gt; …)</code></td>
<td>A change the test makes itself (<code>cart.add(item)</code>)</td>
</tr>
<tr>
<td><code>await r.settle()</code></td>
<td>What async work (a handler's <code>await</code>, a timer) changed since the last action</td>
</tr>
<tr>
<td><code>await r.resolve('api.pay', value)</code>, <code>await r.reject('api.pay', error)</code></td>
<td>Answer a mocked call</td>
</tr>
<tr>
<td><code>await r.navigate('/orders')</code></td>
<td>Go to a route with the app's router</td>
</tr>
<tr>
<td><code>r.unmount()</code></td>
<td>Dispose the component: what its cleanups changed</td>
</tr>
</tbody>
</table></div>
<p><code>r.mounted.effects</code> counts the effects that ran while it mounted.</p>
<h3 id="loads-and-api-calls">Loads and API calls</h3>
<p>Pass the objects your component calls as <code>mock</code>. Each of their functions then returns a promise
that waits for the test to settle it:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="16 lines">16 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-comment">// src/pages/checkout.test.ts</span></span>
<span class="l"><span class="hljs-keyword">import</span> { expect, it } <span class="hljs-keyword">from</span> <span class="hljs-string">'vitest'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/test'</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-string">'../routes.js'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { api } <span class="hljs-keyword">from</span> <span class="hljs-string">'../contract/index.ts'</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Checkout</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./checkout.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">it</span>(<span class="hljs-string">'the order waits for the API, the button disabled meanwhile'</span>, <span class="hljs-title function_">async</span> () =&gt; {</span>
<span class="l">  <span class="hljs-keyword">const</span> r = <span class="hljs-title function_">render</span>(<span class="hljs-title class_">Checkout</span>, {}, { <span class="hljs-attr">mock</span>: { api } })</span>
<span class="l">  r.<span class="hljs-title function_">input</span>(<span class="hljs-string">'input[name="email"]'</span>, <span class="hljs-string">'ada@example.com'</span>)</span>
<span class="l">  r.<span class="hljs-title function_">input</span>(<span class="hljs-string">'input[name="name"]'</span>, <span class="hljs-string">'Ada'</span>)</span>
<span class="l">  r.<span class="hljs-title function_">input</span>(<span class="hljs-string">'input[name="zip"]'</span>, <span class="hljs-string">'12345'</span>)</span>
<span class="l">  r.<span class="hljs-title function_">submit</span>(<span class="hljs-string">'form.checkout'</span>)</span>
<span class="l">  <span class="hljs-title function_">expect</span>(r.<span class="hljs-title function_">pending</span>()).<span class="hljs-title function_">toEqual</span>([<span class="hljs-string">'api.orders.create'</span>])</span>
<span class="l">  <span class="hljs-title function_">expect</span>(r.<span class="hljs-title function_">q</span>(<span class="hljs-string">'button.btn'</span>).<span class="hljs-title function_">hasAttribute</span>(<span class="hljs-string">'disabled'</span>)).<span class="hljs-title function_">toBe</span>(<span class="hljs-literal">true</span>)</span>
<span class="l">})</span></code></pre></div>
<p>The mock is undone with the unmount. (The page reads the router, so the test imports the route
table first, as the app does.)</p>
<h3 id="replay-a-failure">Replay a failure</h3>
<p>Every action is recorded. <code>r.sequence()</code> returns the actions as a sequence (v1), the format that
<code>qatjs replay</code> opens in a browser and <code>qatjs repro</code> runs again in happy-dom
(<a href="/debug#3-replay-back-into-a-running-app">debug</a>):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-title function_">writeFileSync</span>(<span class="hljs-string">'bug.json'</span>, <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>(r.<span class="hljs-title function_">sequence</span>()))</span></code></pre></div>
<h2 id="golden-state-tests-every-state-rendered">Golden state tests: every state, rendered</h2>
<p>A component can be in many states: open or closed, each <code>tone</code>, <code>size</code> and <code>variant</code>, a request
pending, answered or failed. <code>golden()</code> finds them for you, from the program graph's value domains:</p>
<ul>
<li>each <code>state</code> whose value is a boolean, a union's member or <code>null</code>;</li>
<li>each prop you did not pass whose declared type is finite (<code>size?: 'sm' | 'md' | 'lg'</code>,
<code>disabled?: boolean</code>);</li>
<li>each mocked call (<code>mock</code>) as pending, answered and failed.</li>
</ul>
<p>It renders every combination, up to <code>limit</code> (64, with a warning above it). It holds each one's DOM
to a snapshot named by the state that produced it:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="10 lines">10 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-comment">// src/ui/input/search.test.ts</span></span>
<span class="l"><span class="hljs-keyword">import</span> { expect, it } <span class="hljs-keyword">from</span> <span class="hljs-string">'vitest'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { golden } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/test'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">SearchField</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./input.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">it</span>(<span class="hljs-string">'every state of the search field'</span>, <span class="hljs-title function_">async</span> () =&gt; {</span>
<span class="l">  <span class="hljs-keyword">const</span> g = <span class="hljs-keyword">await</span> <span class="hljs-title function_">golden</span>(<span class="hljs-title class_">SearchField</span>, { <span class="hljs-attr">props</span>: { <span class="hljs-attr">label</span>: <span class="hljs-string">'Search'</span> } })</span>
<span class="l">  <span class="hljs-title function_">expect</span>(g.<span class="hljs-property">dimensions</span>).<span class="hljs-title function_">toEqual</span>([<span class="hljs-string">'prop:size'</span>, <span class="hljs-string">'prop:disabled'</span>])</span>
<span class="l">  <span class="hljs-title function_">expect</span>(g.<span class="hljs-property">count</span>).<span class="hljs-title function_">toBe</span>(<span class="hljs-number">12</span>)</span>
<span class="l">})</span></code></pre></div>
<p>An optional prop counts its absence as one more value: four sizes (<code>sm</code>, <code>md</code>, <code>lg</code>, none) times
three for <code>disabled</code> (<code>true</code>, <code>false</code>, none) are the twelve states. A change shows as a diff for
each combination that changed, named by its state:
<code>SearchField {&quot;prop:size&quot;:&quot;lg&quot;,&quot;prop:disabled&quot;:true}</code>. When the change is the one you meant,
<code>qatjs test --update</code> accepts it. <code>states: [{ open: true }]</code> replaces the automatic set with the ones
you name; <code>extra: [...]</code> adds to it; <code>answers: { 'api.stats': data }</code> is what an answered call
returns.</p>
<p>This is how <code>@qatjs/ui</code> covers its visual states: 940 states over 69 components
(<code>packages/test/test/ui-golden.test.ts</code>), with no stories to
write. In the editor, a component that has golden states shows <code>golden states (n)</code> above it, and the
lens opens their snapshots.</p>
<h2 id="invariants-and-exploration-rules-not-sequences">Invariants and exploration: rules, not sequences</h2>
<p>A test checks the sequences you thought of. A race is the one you did not: a second submit while
the first is out, an answer that arrives after the dialog closed, a timer that fires for a state it
was not set for. Write the rule instead, where the state is:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="15 lines, 1 reactive name">15 lines, 1 reactive name</span><a class="try" href="/play#src=aW1wb3J0IHsgYXBpIH0gZnJvbSAnLi9hcGkuanMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBTYXZlKCkgewogIGxldCBzYXZpbmcgPSBzdGF0ZShmYWxzZSkKICBhc3luYyBmdW5jdGlvbiBzYXZlKCkgewogICAgc2F2aW5nID0gdHJ1ZQogICAgdHJ5IHsKICAgICAgYXdhaXQgYXBpLnNhdmUoe30pCiAgICB9IGZpbmFsbHkgewogICAgICBzYXZpbmcgPSBmYWxzZQogICAgfQogIH0KICBpbnZhcmlhbnQoIXNhdmluZyB8fCBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuc3BpbicpLCAnYSBzcGlubmVyIHdoaWxlIHNhdmluZycpCiAgcmV0dXJuIDxidXR0b24gY2xhc3M9InNhdmUiIG9uOmNsaWNrPXtzYXZlfSBkaXNhYmxlZD17c2F2aW5nfT5TYXZlPC9idXR0b24-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { api } <span class="hljs-keyword">from</span> <span class="hljs-string">'./api.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Save</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="saving">saving</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-literal">false</span>)</span>
<span class="l">  <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">save</span>(<span class="hljs-params"></span>) {</span>
<span class="l">    <span class="q-id q-state" data-id="saving">saving</span> = <span class="hljs-literal">true</span></span>
<span class="l">    <span class="hljs-keyword">try</span> {</span>
<span class="l">      <span class="hljs-keyword">await</span> api.<span class="hljs-title function_">save</span>({})</span>
<span class="l">    } <span class="hljs-keyword">finally</span> {</span>
<span class="l">      <span class="q-id q-state" data-id="saving">saving</span> = <span class="hljs-literal">false</span></span>
<span class="l">    }</span>
<span class="l">  }</span>
<span class="l">  <span class="hljs-title function_">invariant</span>(!<span class="q-id q-state" data-id="saving">saving</span> || <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">querySelector</span>(<span class="hljs-string">'.spin'</span>), <span class="hljs-string">'a spinner while saving'</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"save"</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{save}</span> <span class="hljs-attr">disabled</span>=<span class="hljs-string">{saving}</span>&gt;</span>Save<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>saving</code> state</span></div></div>
<p><code>invariant(condition, message)</code> is a macro: no import is needed in <code>.qx</code>
(<code>import { invariant } from '@qatjs/core/invariant'</code> in <code>.tsx</code>). What happens to it depends on where it
runs:</p>
<ul>
<li><strong><code>qatjs dev</code>:</strong> checked after each change, once the change's handler has returned. A broken rule
is a <code>QX-INVARIANT</code> error in the overlay.</li>
<li><strong>@qatjs/test:</strong> checked after each action. A broken rule fails the test.</li>
<li><strong><code>qatjs check --explore</code>:</strong> the property the explorer searches against.</li>
<li><strong><code>qatjs compress</code>:</strong> the rule is removed. Nothing of it ships.</li>
</ul>
<p>In the condition, <code>now()</code> is the time, which the explorer controls; a <code>load</code>'s <code>pending</code> is its
<code>loading</code>. A rule that reads what no event changes is <code>QX-INVARIANT-UNMODELED</code>, a warning, with its
own gutter mark in VS Code. Above, the first rule reads the document: the explorer evaluates it,
but no event it drives changes <code>document.querySelector</code>. Read a <code>state</code>, a <code>derived</code>, a <code>load</code>, a
<code>form</code> or a store field instead.</p>
<h3 id="qatjs-check---explore"><code>qatjs check --explore</code></h3>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check --explore              <span class="hljs-comment"># every component with rules; Markdown</span></span>
<span class="l">qatjs check --explore --json       <span class="hljs-comment"># { schema: 1, components, diagnostics, written }</span></span>
<span class="l">qatjs check --explore --only src/pages/checkout.qx --depth 5 --walk 10</span></code></pre></div>
<p>For each component with rules, it searches the event orders that break one. It reads the <code>.qx</code>, <code>.tsx</code>
and <code>.jsx</code> files under the app's <code>src/</code>, and explores each exported component that has <code>invariant()</code>
rules; with none, it says so (<code>explored 0 components: …</code>). Each sequence runs in the real runtime,
in happy-dom:</p>
<ul>
<li><strong>Events:</strong> each element with an <code>on:</code> handler (one row of a list per handler), with a value its
field accepts; each call the component awaits from your modules, answered ok or failed, in any
order, late after an abort; the next timer; the unmount; and a kept page's suspend and restore.</li>
<li><strong>Search:</strong> every sequence up to depth 5, a state seen before not expanded again; then a random
walk. At most 15 s for a component.</li>
<li><strong>Rules:</strong> evaluated after every step.</li>
</ul>
<p>What a component is explored with comes from the app: the calls it awaits are mocked, and a route
page gets its route's <code>load</code> as <code>data</code>.</p>
<ul>
<li><strong>A call answered &quot;ok&quot;</strong> gets what your own function returns, called at that moment. The explorer
chooses the order, your module gives the value.</li>
<li><strong>The network is the explorer's, in every run.</strong> <code>fetch</code> and <code>XMLHttpRequest</code> are calls like any
other (<code>response fetch GET /api/search ok</code>): ok is a 200 with your function's or <code>null</code>'s JSON,
and failed is a network error. <code>WebSocket</code> and <code>EventSource</code> connect to nothing: the page is
offline. No request reaches a server. A request made outside a run (when a module loads, or
after its component is gone) is refused, and the component's exploration stops with
<code>QX-EXPLORE-UNMOCKED</code>.</li>
<li><strong>Rules are checked once more after the unmount:</strong>
<code>unmount(() =&gt; (alive = false)); invariant(alive || !armed, 'no timer outlives the component')</code>
is how to say that nothing the component started outlives it. A component that asks the policy (<code>can()</code>, from its file or
one it imports) is explored once per role in <code>policy.json</code>, with that role's permissions:
<code>src/pages/orders.qx#Orders as clerk</code>. A finding names its role (<code>as clerk: 'rule' breaks after …</code>),
and its generated test (<code>orders-clerk-1.test.ts</code>) replays as that role.</li>
</ul>
<p>A finding is real: it ran. It is minimized to the shortest sequence that still breaks the rule, and
explained in signal terms. This is what the explorer found in the shop's checkout:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">src/pages/checkout.qx:36:1 error QX-INVARIANT-VIOLATED 'one order at a time' breaks after</span>
<span class="l">  input input[name="email"] = "ada@example.com" → input input[name="name"] = "xx" →</span>
<span class="l">  input input[name="zip"] = "11111" → submit form.checkout → submit form.checkout:</span>
<span class="l">  at step 5 (submit form.checkout); \`Checkout.placing\` = 2 since step 5; waiting: api.orders.create, api.orders.create</span>
<span class="l">  fix: the action runs again while its request is out: disable the control while it is pending, or ignore the second</span>
<span class="l">  test: tests/explore/checkout-1.test.ts</span></code></pre></div>
<p>The button was disabled while submitting, but Enter in a field submits the form anyway, and the
order was placed twice. The cause was in <code>@qatjs/form</code> itself, so every form had it: its <code>submit()</code>
now ignores a submit while one is pending, and the checkout explores clean. Each finding writes two
files:</p>
<ul>
<li><strong><code>tests/explore/&lt;component&gt;-&lt;n&gt;.test.ts</code></strong> replays the sequence and asserts the rule. It fails
while the bug is there and passes once it is fixed.</li>
<li><strong><code>&lt;component&gt;-&lt;n&gt;.json</code></strong> is the sequence (v1), which <code>qatjs replay</code> opens in the browser.</li>
</ul>
<p>The fix names a known pattern when it sees one: a cleanup missing on dispose, a stale response not
discarded, a failure that leaves its state behind, a timer that outlived its state, a double
submit.</p>
<p>An absence of findings is bounded by the depth and the walk. It is not a proof. A large page may not
finish the search at depth 5 within its 15 s; the report says so (<code>capped</code>).</p>
<h3 id="explore-in-a-test"><code>explore()</code> in a test</h3>
<p>The explorer is a function of @qatjs/test too. The checkout's rules, held in a test:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="12 lines">12 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-comment">// src/pages/checkout.explore.test.ts</span></span>
<span class="l"><span class="hljs-keyword">import</span> { expect, it } <span class="hljs-keyword">from</span> <span class="hljs-string">'vitest'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { explore } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/test/explore'</span></span>
<span class="l"><span class="hljs-keyword">import</span> routes <span class="hljs-keyword">from</span> <span class="hljs-string">'../routes.js'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { api } <span class="hljs-keyword">from</span> <span class="hljs-string">'../contract/index.ts'</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Checkout</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./checkout.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">it</span>(<span class="hljs-string">'no order of events breaks the checkout’s rules'</span>, <span class="hljs-title function_">async</span> () =&gt; {</span>
<span class="l">  <span class="hljs-keyword">const</span> r = <span class="hljs-keyword">await</span> <span class="hljs-title function_">explore</span>(<span class="hljs-title class_">Checkout</span>, { <span class="hljs-attr">mock</span>: { api, routes }, <span class="hljs-attr">only</span>: { <span class="hljs-attr">api</span>: [<span class="hljs-string">'orders.create'</span>], <span class="hljs-attr">routes</span>: [<span class="hljs-string">'navigate'</span>] }, <span class="hljs-attr">walk</span>: <span class="hljs-number">500</span> })</span>
<span class="l">  <span class="hljs-title function_">expect</span>(r.<span class="hljs-property">rules</span>.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">x</span>) =&gt;</span> x.<span class="hljs-property">message</span>)).<span class="hljs-title function_">toEqual</span>([<span class="hljs-string">'one order at a time'</span>, <span class="hljs-string">'submitting only while an order is being placed'</span>, <span class="hljs-string">'the cart is empty once the order is placed'</span>])</span>
<span class="l">  <span class="hljs-title function_">expect</span>(r.<span class="hljs-property">findings</span>).<span class="hljs-title function_">toEqual</span>([])</span>
<span class="l">})</span></code></pre></div>
<p><code>only</code> limits a mocked object to the calls named: the rest of the router stays itself. <code>replay(Comp, sequence)</code> runs one sequence and returns the rules it broke.</p>
<h2 id="impact-in-pull-requests">Impact in pull requests</h2>
<p><code>qatjs check --impact &lt;ref&gt;</code> builds the app at <code>&lt;ref&gt;</code> and as it is now. It prints what the change
reaches. That is reach, not breakage, which <code>qatjs check</code> reports.</p>
<ul>
<li><strong>For each changed file:</strong> the components that render it, the parents that listen to its events,
the readers of its signals and store fields, and the modules and federation exposes that import
it. All of this comes from the program graph.</li>
<li><strong>The routes whose chunk set or size changed</strong>, with the size before and after.</li>
<li><strong>For a static site, the pages whose links changed.</strong> A change outside the app (its toolchain, a
package) shows here too, in what each page is built to.</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check --impact main            <span class="hljs-comment"># Markdown</span></span>
<span class="l">qatjs check --impact main --json     <span class="hljs-comment"># { schema: 1, files, routes, pages }</span></span></code></pre></div>
<p><code>.github/actions/impact</code> posts it as one comment on a pull request, edited on each push. Check out
with <code>fetch-depth: 0</code>, so that the base is in the history.</p>
<h2 id="before-the-tests-the-state-flow-of-a-react-app">Before the tests: the state flow of a React app</h2>
<p>A React app being moved to Qat has its state in Contexts, slices and props passed down.
<code>qatjs migrate --map</code> draws that flow and proposes the Qat shape (a <code>store()</code>, <code>provide</code>/<code>inject</code>,
component <code>state</code>) before the code is converted, so that the converted code has its tests' shape
from the start. See <a href="/migrate#the-state-flow-first---map">migrate</a>.</p>
<h2 id="messages">Messages</h2>
<p>When the app has <code>locales/</code>, <code>qatjs test</code> serves its catalogs to <code>@qatjs/core/i18n</code>, so <code>t()</code> reads the
messages it would read in <code>qatjs dev</code>. Outside <code>qatjs test</code>, call <code>messages()</code> from <code>@qatjs/test</code>
before importing a component that reads <code>t()</code>. It takes compiled catalogs, locale → key →
message. A message without parameters compiles to itself, so
<code>messages({ en: { 'cart.title': 'Cart' } })</code> works as it is. A message with ICU parameters
(<code>{count, plural, …}</code>) has no public compiler: test such components under <code>qatjs test</code>, which
compiles <code>locales/</code> itself.</p>
`,toc:[{level:2,id:`reactive-graph-tests-what-one-action-updates`,text:`Reactive-graph tests: what one action updates`},{level:3,id:`actions`,text:`Actions`},{level:3,id:`loads-and-api-calls`,text:`Loads and API calls`},{level:3,id:`replay-a-failure`,text:`Replay a failure`},{level:2,id:`golden-state-tests-every-state-rendered`,text:`Golden state tests: every state, rendered`},{level:2,id:`invariants-and-exploration-rules-not-sequences`,text:`Invariants and exploration: rules, not sequences`},{level:3,id:`qatjs-check---explore`,text:`qatjs check --explore`},{level:3,id:`explore-in-a-test`,text:`explore() in a test`},{level:2,id:`impact-in-pull-requests`,text:`Impact in pull requests`},{level:2,id:`before-the-tests-the-state-flow-of-a-react-app`,text:`Before the tests: the state flow of a React app`},{level:2,id:`messages`,text:`Messages`}]};export{e as default};
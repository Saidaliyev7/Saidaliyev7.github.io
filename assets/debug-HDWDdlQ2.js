var e={slug:`debug`,title:`Debug: explain, snapshot, replay, test, explore`,description:`A bug in a Qat app goes through four steps, each with its own tool, and every step names things by the same program graph id (src/stores/cart.js#cart.items,…`,html:`<h1 id="debug-explain-snapshot-replay-test-explore">Debug: explain, snapshot, replay, test, explore</h1>
<p>A bug in a Qat app goes through four steps, each with its own tool, and every step names things by
the same <a href="/graph">program graph</a> id (<code>src/stores/cart.js#cart.items</code>,
<code>src/pages/checkout.qx#Checkout.on:submit&lt;form&gt;</code>):</p>
<ol>
<li><strong>Explain</strong> the element that is wrong, in the devtools panel: which binding, which effect,
which signals, who wrote them last.</li>
<li><strong>Snapshot</strong> the page: <code>snapshot()</code> is its whole reactive state as JSON, <code>report()</code> adds the
errors and the action log.</li>
<li><strong>Replay</strong> it: <code>qatjs replay bug.json</code> starts <code>qatjs dev</code> in that state and plays the steps back.</li>
<li><strong>Test</strong> it: <code>qatjs replay --to-test</code> writes a Playwright test, <code>qatjs repro</code> a happy-dom test.</li>
</ol>
<p>The bug you have not seen yet goes the other way round: <strong>explore</strong> finds it, writes its <strong>test</strong>,
and the <strong>replay</strong> shows it in the browser (<a href="#5-explore-the-bug-before-anyone-records-it">5</a>).</p>
<p>This page walks through all four on <code>examples/shop</code>, with a bug recorded from the shop that is
committed to the repository: <code>examples/shop/bugs/cart-checkout.json</code>. The details of each tool
are in <a href="/dev#devtools">dev.md</a>.</p>
<h2 id="setup">Setup</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">pnpm add -D @qatjs/devtools     <span class="hljs-comment"># the snapshot, the action log, replay (dev only, never in a build)</span></span>
<span class="l">qatjs dev --devtools            <span class="hljs-comment"># the panel, in a drawer at the bottom of every page (Alt+Shift+D)</span></span></code></pre></div>
<p><code>@qatjs/devtools</code> as a devDependency is enough for <code>qatjs dev</code> to load it before the app. <code>--devtools</code>
adds the panel; without it, <code>snapshot()</code>, <code>report()</code> and the action log still work.</p>
<h2 id="1-explain-start-from-the-element">1. Explain: start from the element</h2>
<p>Open the panel's <strong>Explain</strong> tab and pick the element that shows the wrong thing (Pick an element,
then click it on the page, or type a CSS selector). The panel reads it element-first:</p>
<ul>
<li>the component that rendered it, and the source line;</li>
<li>each of its bindings (<code>prop:value</code>, <code>text</code>, <code>class:hot</code>, …) and the effect that wrote it;</li>
<li>the signals that effect reads, with their values, subscriber counts and declarations;</li>
<li>the derived chain down to the state it comes from;</li>
<li>the <strong>last writer</strong> of each signal, from the action log: the event, its target, and the
handler's graph id and source span.</li>
</ul>
<p><img src="/assets/docs/debug-explain-cb5c2a41.webp" alt="The Explain tab on the shop's product page: the quantity field, its prop:value binding written by an effect of Detail, the Detail.qty state it reads, and its last writer, the input event on input.qty" width="960" height="688" loading="lazy" decoding="async"></p>
<p>A disabled button that is bound to a form ends at the failing field: its constraint and the
browser's <code>validationMessage</code>. The <strong>Stores</strong> tab shows the same writes as a log, by handler, with
time travel over them and edits that go through a snapshot patch:</p>
<p><img src="/assets/docs/debug-stores-a822b89a.webp" alt="The Stores tab after &quot;Add to cart&quot;: the cart store's items, count and total, and the action log with the click on button.add and the input on input.qty, each with its handler's graph id" width="960" height="688" loading="lazy" decoding="async"></p>
<h2 id="2-snapshot-the-pages-state-as-one-json-file">2. Snapshot: the page's state as one JSON file</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { report, snapshot } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/devtools'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> s = <span class="hljs-title function_">snapshot</span>() <span class="hljs-comment">// component state, stores, form values, loads, route loads, the router, &lt;Head&gt;</span></span>
<span class="l"><span class="hljs-keyword">const</span> bug = <span class="hljs-title function_">report</span>() <span class="hljs-comment">// the snapshot + the last 50 errors + the user agent + the action log (a sequence)</span></span></code></pre></div>
<p><code>report()</code> is what a bug report should carry. It is redacted, and the redacted ids are listed in
<code>redacted</code>. What is left out everywhere (the snapshot, the log, the start state):</p>
<ul>
<li>a store's <code>redact: ['token']</code> fields and <code>report({ redact })</code> ids;</li>
<li>what is typed into a password field, or a field whose <code>autocomplete</code> is a password, a card
(<code>cc-*</code>) or a one-time code, and from then on the state it was written to (a <code>bind:value</code> state
too);</li>
<li>in the URL and in error messages, the value of a <code>token=</code>, <code>key=</code>, <code>secret=</code>, <code>password=</code>,
<code>auth…=</code>, <code>code=</code>, <code>session=</code> or <code>sig…=</code> pair, and a bearer token.</li>
</ul>
<p>Anything else your app keeps in state goes in as it is: add it to <code>redact</code>.</p>
<p>The shop has a <strong>Download report()</strong> button at the foot of every page in <code>qatjs dev</code> (you can see it
above the drawer in the screenshots). It is a few lines of plain DOM in
<code>examples/shop/src/dev/report-button.js</code>, loaded from <code>main.js</code> under <code>import.meta.env.DEV</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="8 lines">8 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">if</span> (<span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">env</span>.<span class="hljs-property">DEV</span>) <span class="hljs-keyword">import</span>(<span class="hljs-string">'./dev/report-button.js'</span>).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">m</span>) =&gt;</span> m.<span class="hljs-title function_">mountReportButton</span>())</span>
<span class="l"></span>
<span class="l"><span class="hljs-comment">// src/dev/report-button.js, on click:</span></span>
<span class="l"><span class="hljs-keyword">const</span> { report } = <span class="hljs-keyword">await</span> <span class="hljs-keyword">import</span>(<span class="hljs-string">'@qatjs/devtools'</span>)</span>
<span class="l"><span class="hljs-keyword">const</span> a = <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">createElement</span>(<span class="hljs-string">'a'</span>)</span>
<span class="l">a.<span class="hljs-property">href</span> = <span class="hljs-variable constant_">URL</span>.<span class="hljs-title function_">createObjectURL</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">Blob</span>([<span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>(<span class="hljs-title function_">report</span>(), <span class="hljs-literal">null</span>, <span class="hljs-number">2</span>)], { <span class="hljs-attr">type</span>: <span class="hljs-string">'application/json'</span> }))</span>
<span class="l">a.<span class="hljs-property">download</span> = <span class="hljs-string">'qat-report.json'</span></span>
<span class="l">a.<span class="hljs-title function_">click</span>()</span></code></pre></div>
<p><code>qatjs compress</code> replaces <code>import.meta.env.DEV</code> with <code>false</code> and drops the branch, the module and
<code>@qatjs/devtools</code> with it: a build has no trace of the button (a test greps <code>dist/</code> for it). In
production, <code>report()</code> needs a recording build: <code>qatjs compress --report</code>.</p>
<h3 id="the-recorded-bug">The recorded bug</h3>
<p><code>examples/shop/bugs/cart-checkout.json</code> was recorded by <code>examples/shop/bugs/record.mjs</code>: a
Playwright session against <code>qatjs dev</code> that clicks the shop's own button. It is a real <code>report()</code>:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>step</th>
<th>event</th>
<th>target</th>
<th>handler</th>
<th>writes</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>input <code>2</code></td>
<td><code>input.qty</code></td>
<td><code>Detail.bind:value&lt;input&gt;</code></td>
<td><code>Detail.qty = 2</code></td>
</tr>
<tr>
<td>2</td>
<td>click</td>
<td><code>button.add</code></td>
<td><code>Detail.on:click&lt;button&gt;</code></td>
<td><code>cart.items = [Kettle × 2]</code></td>
</tr>
<tr>
<td>3</td>
<td>click</td>
<td><code>a.cart-link</code></td>
<td>(the router)</td>
<td><code>router = /cart</code></td>
</tr>
<tr>
<td>4</td>
<td>click</td>
<td><code>a.btn</code> (Checkout)</td>
<td>(the router)</td>
<td><code>router = /checkout</code></td>
</tr>
<tr>
<td>5–7</td>
<td>input</td>
<td>the email, name and ZIP fields</td>
<td>(the form's fields)</td>
<td><code>Checkout.f.email</code>, <code>.name</code>, <code>.zip</code></td>
</tr>
<tr>
<td>8</td>
<td>submit</td>
<td><code>form.checkout</code></td>
<td><code>Checkout.on:submit&lt;form&gt;</code></td>
<td>after <code>await api.order(…)</code>: <code>cart.items = []</code>, <code>router = /done</code> (<code>async: true</code>)</td>
</tr>
</tbody>
</table></div>
<p>Its start state (<code>sequence.start</code>) was taken before the first event, on <code>/products/1</code>: it holds the
two route loads (<code>src/routes.js#/products/:id</code> and <code>src/routes.js#layout:/products</code>) and two keyed
loads (the reviews, <code>[&quot;reviews&quot;,&quot;1&quot;]</code>, and the live stock, <code>[&quot;stock&quot;,&quot;1&quot;]</code>), so a replay renders the page without a request. Step 8's writes happen after an
<code>await</code>; each <code>await</code> carries its event, so they are logged under the submit.</p>
<p>It holds nothing sensitive: example data only (<code>ada@example.com</code> is an RFC 2606 address), no
password field, no order id (the order lives in <code>sessionStorage</code>, not in a signal), and the
browser's version is stripped by the recording script. A test checks each of these.</p>
<h2 id="3-replay-back-into-a-running-app">3. Replay: back into a running app</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs replay examples/shop/bugs/cart-checkout.json examples/shop</span></code></pre></div>
<p>starts <code>qatjs dev</code> with the page in the bug's start state and plays the eight steps with their
recorded timing, pausing on the first error that reaches <code>onError</code>. The restore makes no API call:
every load whose value the snapshot holds (route loads, keyed and keyless loads) is answered from
it while the restore runs; after it, loads request as usual. A <code>snapshot()</code> file (no action log)
just starts every page in that state.</p>
<h2 id="4-test-keep-the-bug-fixed">4. Test: keep the bug fixed</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs replay examples/shop/bugs/cart-checkout.json examples/shop --to-test</span>
<span class="l"><span class="hljs-comment">#   tests/replay/cart-checkout.spec.ts: a Playwright test of the same steps</span></span>
<span class="l">qatjs repro examples/shop/bugs/cart-checkout.json examples/shop</span>
<span class="l"><span class="hljs-comment">#   tests/repro/1.test.ts: the replay in happy-dom (Vitest), no browser</span></span></code></pre></div>
<ul>
<li><strong><code>--to-test</code></strong> replays headless, then writes the steps as Playwright actions and asserts only
the nodes the handlers' write sets reach in the graph. For this bug, that is the header's cart
link, its text and its <code>href</code> (<code>qatjs replay … --to-test</code>, 2026-11-07: 8 steps, 2 assertions):
<code>await expect(page.locator(&quot;a.cart-link&quot;)).toHaveText(&quot;Cart (0)&quot;)</code> and
<code>toHaveAttribute(&quot;href&quot;, &quot;/cart&quot;)</code>. Run it against
<code>qatjs dev</code> (the page needs <code>@qatjs/devtools</code> to start in the recorded state).</li>
<li><strong><code>qatjs repro</code></strong> bundles the app as a recording build, replays the report in happy-dom and
compares the signals' final values with <code>sequence.expect</code>, by graph id. A signal whose component
is gone by the end (the checkout form, after the navigation to <code>/done</code>) is compared by the last
value the replay wrote to it.</li>
</ul>
<p>Both files start with a <code>REVIEW:</code> line: they are a starting point, to be read before being trusted.
The repository runs both on the committed bug (<code>packages/toolchain/test/devtools-shop.test.ts</code>
and <code>devtools-build.test.ts</code>), and checks that its restore makes no request.</p>
<h2 id="5-explore-the-bug-before-anyone-records-it">5. Explore: the bug before anyone records it</h2>
<p>The four steps start from a bug someone saw. <code>qatjs check --explore</code> starts from a rule
(<code>invariant()</code>, see <a href="/testing#invariants-and-exploration-rules-not-sequences">testing</a>) and
searches the event orders that break it. The loop has three steps:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check --explore examples/shop</span>
<span class="l"><span class="hljs-comment">#   src/pages/checkout.qx:36:1 error QX-INVARIANT-VIOLATED 'one order at a time' breaks after … → submit form.checkout → submit form.checkout</span></span>
<span class="l"><span class="hljs-comment">#   test: tests/explore/checkout-1.test.ts</span></span>
<span class="l">qatjs <span class="hljs-built_in">test</span> examples/shop</span>
<span class="l"><span class="hljs-comment">#   × Checkout: one order at a time          (red until the fix)</span></span>
<span class="l">qatjs replay examples/shop/tests/explore/checkout-1.json examples/shop</span></code></pre></div>
<ol>
<li><strong>Explore:</strong> the finding is the shortest sequence that breaks the rule, with the step it broke
at, the signals that changed and since which step, what was waiting, and the fix of a known
pattern. It names its signals by the same graph ids as the four steps above
(<code>Checkout.placing</code>).</li>
<li><strong>Test:</strong> <code>tests/explore/checkout-1.test.ts</code> replays the exact sequence in happy-dom, with each
answer in the order the explorer found: red while the bug is there, green once it is fixed. A
step the fixed page no longer offers (the second submit, now ignored) is skipped, not an
error.</li>
<li><strong>Replay:</strong> <code>checkout-1.json</code> is the sequence (v1). <code>qatjs replay</code> plays its user steps in the
running app, where the answers come from the app's own backend, in the order they arrive. The
exact order of the answers is the test's to reproduce.</li>
</ol>
<p>For the shop, this is how the checkout's double order was found and fixed: Enter in a field
submitted the form while the order was out, with the button disabled.</p>
<h2 id="the-devtools-cost-in-dev">The devtools' cost in dev</h2>
<p>What <code>@qatjs/devtools</code> (the action log and the per-<code>await</code> attribution) and <code>qatjs dev --devtools</code>
(the agent, and the drawer closed or open) add to <code>qatjs dev</code>, against <code>qatjs dev</code> without either.
Two pages: the shop's <code>/products/1</code> (88 elements) and a heavy page, a route of the generated scale
app that renders all 300 of its components (7,432 elements). Medians of 7 interleaved runs, each in
a fresh browser context, Apple M3 Pro, Chrome 157, by <code>node benchmarks/devtools/run.mjs --runs 7 --label phase-14</code> (<code>benchmarks/devtools/results/phase-14.json</code>, 2026-11-07). The machine was busy:
load average 2.9 at the start, 2.3 at the end.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>page</th>
<th>configuration</th>
<th>content rendered</th>
<th>blocking (&gt; 50 ms)</th>
<th>per event (sync)</th>
<th>heap after load</th>
<th>heap after 200 rounds</th>
</tr>
</thead>
<tbody>
<tr>
<td>shop</td>
<td>none</td>
<td>208.2 ms</td>
<td>0 ms</td>
<td>0.072 ms</td>
<td>1.88 MB</td>
<td>2.08 MB</td>
</tr>
<tr>
<td>shop</td>
<td><code>@qatjs/devtools</code></td>
<td>204.4 ms</td>
<td>0 ms</td>
<td>0.105 ms</td>
<td>1.96 MB</td>
<td>2.34 MB</td>
</tr>
<tr>
<td>shop</td>
<td><code>--devtools</code>, closed</td>
<td>210.5 ms</td>
<td>0 ms</td>
<td>0.111 ms</td>
<td>2.07 MB</td>
<td>2.53 MB</td>
</tr>
<tr>
<td>shop</td>
<td><code>--devtools</code>, open</td>
<td>212.1 ms</td>
<td>0 ms</td>
<td>0.144 ms</td>
<td>2.96 MB</td>
<td>3.45 MB</td>
</tr>
<tr>
<td>heavy</td>
<td>none</td>
<td>213.0 ms</td>
<td>40 ms</td>
<td>0.080 ms</td>
<td>11.12 MB</td>
<td>11.91 MB</td>
</tr>
<tr>
<td>heavy</td>
<td><code>@qatjs/devtools</code></td>
<td>244.3 ms (+15 %)</td>
<td>49 ms</td>
<td>0.116 ms</td>
<td>13.48 MB</td>
<td>14.77 MB</td>
</tr>
<tr>
<td>heavy</td>
<td><code>--devtools</code>, closed</td>
<td>231.0 ms (+8 %)</td>
<td>49 ms</td>
<td>0.130 ms</td>
<td>14.78 MB</td>
<td>16.12 MB</td>
</tr>
<tr>
<td>heavy</td>
<td><code>--devtools</code>, open</td>
<td>246.9 ms (+16 %)</td>
<td>48 ms</td>
<td>0.140 ms</td>
<td>18.47 MB</td>
<td>19.72 MB</td>
</tr>
</tbody>
</table></div>
<p>&quot;Content rendered&quot; is navigation start to the page's content in the DOM (the shop's includes its
fake API's 150 ms latency). &quot;Per event&quot; is the mean synchronous time of dispatching one event of a
real interaction loop (the shop: type a quantity, add to cart; the heavy page: its counter, opening
or closing a component, typing in its filter): the capture listeners, the handler, the writes, the
DOM updates and the logging. The <code>--devtools</code> rows include <code>@qatjs/devtools</code> (the shop has it).</p>
<p>Per call (µs, the shop page; the agent wraps these only with <code>--devtools</code>, closed–open):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>none</th>
<th><code>@qatjs/devtools</code></th>
<th><code>--devtools</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>addEventListener</code> + <code>removeEventListener</code></td>
<td>0.15</td>
<td>0.17</td>
<td>0.34–0.45</td>
</tr>
<tr>
<td>… inside an owner (<code>mount</code>, <code>effect</code>)</td>
<td>0.15</td>
<td>0.16</td>
<td>0.73–0.84</td>
</tr>
<tr>
<td><code>setTimeout</code> + <code>clearTimeout</code></td>
<td>0.62</td>
<td>0.67</td>
<td>0.62–0.66</td>
</tr>
<tr>
<td>… inside an owner</td>
<td>0.57</td>
<td>0.61</td>
<td>1.08–1.09</td>
</tr>
<tr>
<td><code>await</code> in an event handler, as compiled in dev (<code>hot.w(hot.k(), await x)</code>)</td>
<td>0.06</td>
<td>0.40</td>
<td>0.30–0.32</td>
</tr>
<tr>
<td>a plain <code>await</code>, for comparison</td>
<td>0.02</td>
<td>0.04</td>
<td>0.02</td>
</tr>
</tbody>
</table></div>
<p><code>snapshot()</code> takes 0.2–0.3 ms and <code>report()</code> 0.9–1.2 ms on the shop.</p>
<p>What this says:</p>
<ul>
<li><strong>Load:</strong> nothing measurable on the shop; on the heavy page, 8 % (the agent, drawer closed) to
16 % (the drawer open, whose panel and graph load after the page's content). With 7 runs on a
busy machine, the closed agent measuring faster than <code>@qatjs/devtools</code> alone is noise.</li>
<li><strong>The per-<code>await</code> attribution</strong> costs about 0.3 µs per <code>await</code> (<code>hot.w</code>/<code>hot.k</code>): nothing a
handler notices. The wrapped listeners and timers cost 0.2–0.7 µs per call.</li>
<li><strong>Interaction latency:</strong> <code>@qatjs/devtools</code> adds about 0.035 ms per event, on the shop and on the
heavy page alike (+45 %); the agent and the open drawer add up to 0.04 ms more. It used to be
0.18 ms on the heavy page: each user event's target got a unique CSS selector when the event
began, one <code>document.querySelectorAll</code> per ancestor
(<code>benchmarks/devtools/results/phase-8-profile.txt</code>). Now only the target's own part is taken
then, and the full selector when the log is first read.</li>
<li><strong>Memory:</strong> <code>@qatjs/devtools</code> adds 2.4 MB on the heavy page (its registry of every state, handler
and bound node), the agent 1.3 MB more, the open panel 3.7 MB more. On the shop, under 1.4 MB in
all.</li>
<li><strong>Without <code>@qatjs/devtools</code></strong>, the dev client queues its registrations only until the page has
loaded (at most 10,000), then drops the queue and stops: nothing is left queued after the heavy
page's 200 rounds.</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">node benchmarks/devtools/run.mjs --runs 7 --label phase-14  <span class="hljs-comment"># → benchmarks/devtools/results/phase-14.json</span></span>
<span class="l">node benchmarks/devtools/profile.mjs package                <span class="hljs-comment"># where the per-event time goes</span></span></code></pre></div>
<h2 id="on-windows">On Windows</h2>
<p>Windows has jobs in CI (<code>.github/workflows/ci.yml</code>): a check job (build, typecheck, lint, test,
size), a smoke job (<code>qatjs dev</code>, one transform, HMR, <code>qatjs compress</code> of the shop, the language server
suite) and the VS Code extension build. In the last full run (2026-11-01, run 41326219255) the
extension build and the deterministic-build job passed on Windows; the unit tests failed there as on
Linux, and the smoke job failed at the language server suite. Paths are handled for it everywhere: every text file is LF, inside-root checks use
<code>path.relative</code>, scripts use <code>fileURLToPath</code>, and the path helpers are tested with <code>path.win32</code>.</p>
<p>Not yet verified on a Windows runner (open until a run passes): the full unit suite, the
<code>fs.watch</code> timing that HMR depends on, VS Code's language-server URIs, long pnpm paths and imports
that differ only in case. The devtools, <code>qatjs replay</code> and <code>qatjs repro</code> are among what the full suite
covers, so on Windows they are expected, not proven, to work.</p>
<h2 id="qatjs-check---json-for-tools"><code>qatjs check --json</code> for tools</h2>
<p>The bug-to-test tools above are for people; agents and CI read diagnostics as JSON:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check --json     <span class="hljs-comment"># { "$schema": "https://qat.dev/schema/check/v1.json", "version": 1, "diagnostics": [...] }</span></span>
<span class="l">qatjs check --json=0   <span class="hljs-comment"># the bare diagnostics array of 0.9.0-rc.1 and before, with a deprecation notice</span></span></code></pre></div>
<p>The envelope is how Qat's JSON outputs carry their schema and version: <code>$schema</code> plus <code>version: 1</code>
(<code>check</code>, <code>explain</code>, <code>unused</code>, <code>policy</code> and the files of <a href="/compress#machine-readable-files">compress</a>).
Two outputs are older and still say <code>{ &quot;schema&quot;: 1, … }</code> instead: <code>qatjs check --explore --json</code> and
<code>qatjs check --impact --json</code> (<a href="/testing">testing.md</a>). Each diagnostic is
<code>{ file, line, col, code, severity, message, fix? }</code>. <code>--json=0</code> is deprecated: it prints the v0
array through 0.9.x and is removed in 0.10.0, the first entry of the upgrade ledger
(<code>@qatjs/toolchain/upgrade-ledger.json</code>). <code>readManifest(json, 'check')</code> from <code>@qatjs/schemas</code> reads
both shapes.</p>
`,toc:[{level:2,id:`setup`,text:`Setup`},{level:2,id:`1-explain-start-from-the-element`,text:`1. Explain: start from the element`},{level:2,id:`2-snapshot-the-pages-state-as-one-json-file`,text:`2. Snapshot: the page's state as one JSON file`},{level:3,id:`the-recorded-bug`,text:`The recorded bug`},{level:2,id:`3-replay-back-into-a-running-app`,text:`3. Replay: back into a running app`},{level:2,id:`4-test-keep-the-bug-fixed`,text:`4. Test: keep the bug fixed`},{level:2,id:`5-explore-the-bug-before-anyone-records-it`,text:`5. Explore: the bug before anyone records it`},{level:2,id:`the-devtools-cost-in-dev`,text:`The devtools' cost in dev`},{level:2,id:`on-windows`,text:`On Windows`},{level:2,id:`qatjs-check---json-for-tools`,text:`qatjs check --json for tools`}]};export{e as default};
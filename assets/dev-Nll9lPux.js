var e={slug:`dev`,title:`Developing: qatjs init, qatjs dev, env, plugins`,description:`Three commands, no config file: qatjs dev while you work, qatjs compress to ship (compress.md), qatjs check for diagnostics. The file structure and…`,html:`<h1 id="developing-qatjs-init-qatjs-dev-env-plugins">Developing: <code>qatjs init</code>, <code>qatjs dev</code>, env, plugins</h1>
<p>Three commands, no config file: <code>qatjs dev</code> while you work, <code>qatjs compress</code> to ship
(<a href="/compress">compress.md</a>), <code>qatjs check</code> for diagnostics. The file structure and <code>package.json</code>
are the configuration.</p>
<h2 id="a-new-app">A new app</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">npm create qatjs my-app</span></code></pre></div>
<p><code>npm create qatjs</code> (or <code>pnpm create qatjs</code>, <code>yarn create qatjs</code>) needs no global install. npm fetches
<code>create-qatjs</code>, which runs <code>qatjs init</code> from its own <code>@qatjs/toolchain</code> and prints the next steps:
<code>cd my-app</code>, <code>npm install</code>, <code>npm run dev</code>. With npm, flags go after <code>--</code>:
<code>npm create qatjs my-shell -- --shell</code>, <code>npm create qatjs payments -- --remote payments</code>.</p>
<p>Inside a project that already has <code>@qatjs/toolchain</code>, <code>qatjs init</code> does the same:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs init my-app</span>
<span class="l"><span class="hljs-built_in">cd</span> my-app</span>
<span class="l">qatjs dev</span></code></pre></div>
<p><code>qatjs init</code> writes <code>package.json</code>, <code>index.html</code>, <code>src/main.js</code>, <code>src/routes.js</code>, two pages and a
stylesheet — no config file — and <code>AGENTS.md</code> (with a <code>CLAUDE.md</code> that includes it). That file
gives coding agents the React → Qat dictionary, the reserved names, the rules (one way per
concept, the closure rule, the two surfaces) and <code>qatjs check --json</code>. <code>qatjs init --agents</code> writes
both again in an existing project. (<code>npm install</code> first if you are outside this repository's
pnpm workspace: only <code>packages/*</code>, <code>examples/*</code> and <code>benchmarks/*</code> resolve the workspace's packages
without it.) Its
<code>package.json</code> lists what the language compiles to: <code>@qatjs/core</code>, <code>@qatjs/router</code>, and
<code>@qatjs/load</code> and <code>@qatjs/form</code>, which a <code>load(…)</code> and a <code>form(…)</code> import. <code>qatjs dev</code> says at
start which dependencies are not installed, and <code>qatjs check</code> reports <code>QX-DEP-MISSING</code> for a
package a module under <code>src/</code> imports, as it compiles, that package.json does not list: <code>qatjs compress</code> would find it in node_modules, but dev's import map is made from package.json.
<code>qatjs init my-shell --shell</code> and <code>qatjs init payments --remote payments</code> add <code>qat.federate.js</code> for
<a href="/federation">federation</a>.</p>
<h2 id="upgrading-qatjs-upgrade">Upgrading: <code>qatjs upgrade</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs upgrade --dry</span>
<span class="l">qatjs upgrade</span></code></pre></div>
<p><code>qatjs upgrade</code> moves the project from its version to the toolchain's. It reads the project's version
from <code>package.json</code> (the oldest of its qat packages' ranges), then runs, in order, each codemod the
upgrade ledger (<code>@qatjs/toolchain/upgrade-ledger.json</code>) has between the two versions. Then it
moves the ranges; <code>npm install</code> follows. A codemod edits only what it can prove:</p>
<ul>
<li><strong>qat/ui copies</strong> (<code>src/ui/</code>, from <code>qatjs add</code>): a file byte for byte one qat/ui shipped is
replaced by the current one, and a file it now imports is added. A copy you changed is left as
it is, for review (<code>qatjs add &lt;name&gt; --update</code> shows the difference). A copy that nothing in <code>src/</code>
or <code>index.html</code> imports is named, never deleted.</li>
<li><strong>a name that moved</strong> (Calendar out of <code>date</code>, Combobox out of <code>select</code>): your import is
pointed at the one copy that exports it now, copied in if you had none.</li>
<li><strong>a renamed flag</strong> (<code>qatjs check --json=0</code>): rewritten in <code>package.json</code> scripts and
<code>.github/workflows</code>, and left for review, since whatever reads the output must change too.</li>
</ul>
<p>The report says what changed, what needs review and why, what was unchanged, and what the new
version adds (nothing to adapt for those). <code>--dry</code> writes nothing; <code>--json</code> prints the report as
<code>upgrade</code> v1 (<code>@qatjs/schemas</code>); <code>--from &lt;version&gt;</code> gives the version when <code>package.json</code> cannot.</p>
<p>No breaking change ships without its ledger entry and its codemod. CI holds the public surface:
every name each published entry point and each qat/ui file exports
(<code>packages/toolchain/surface.json</code>), and each name's type (<code>surface-types.json</code>, written by
TypeScript's checker). A pull request that removes a name, or changes its signature, fails unless a
ledger entry lists it. The check prints a signature change as a <code>.d.ts</code> diff of its entry point:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">--- @qatjs/router.d.ts</span>
<span class="l">+++ @qatjs/router.d.ts</span>
<span class="l">- export navigate: { (to: string) =&gt; Promise&lt;void&gt; }</span>
<span class="l">+ export navigate: { (to: string, options?: { replace?: boolean | undefined; } | undefined) =&gt; Promise&lt;void&gt; }</span></code></pre></div>
<p>The ledger entry's kind is <code>addition</code> when old code still compiles, <code>breaking</code> (with its codemod)
when it does not.</p>
<h2 id="qatjs-dev"><code>qatjs dev</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs dev --port 5180 --proxy /api=http://localhost:3000</span>
<span class="l">qatjs dev --https</span></code></pre></div>
<ul>
<li><strong>No bundle.</strong> Each file is transformed when the browser asks for it: <code>.qx</code>, <code>.tsx</code> and <code>.jsx</code>
through the compiler, <code>routes.js</code> through the route compiler (it also writes <code>routes.d.ts</code>),
<code>.ts</code> with its types stripped, CSS and assets imported from JS as small modules.</li>
<li><strong>node_modules through an import map</strong> in index.html: ESM packages are served as they are;
CommonJS ones are converted once (esbuild) and cached in <code>node_modules/.qat/deps</code> until the
lockfile changes.</li>
<li><strong>The first page asks for everything at once.</strong> The page gets a <code>&lt;link rel=&quot;modulepreload&quot;&gt;</code> for
each module of its route — the entry, the route table, the matched layouts and page, and what
they import — so the browser does not discover the graph one level at a time; the server starts
compiling all of them when the page is requested. Still no bundle: every module is its own
request.</li>
<li><strong>Compiled components are kept</strong> in <code>node_modules/.qat/transform</code>, so a restart of <code>qatjs dev</code>
compiles only what changed (<code>qatjs dev --force</code> starts over). A large project compiles in worker
threads.</li>
<li><strong><code>--https</code></strong> serves HTTP/2 over TLS (with a certificate in <code>node_modules/.qat/dev-cert</code>, made with
openssl on first use — or put <code>mkcert</code>'s there): hundreds of module requests share one connection
instead of six.</li>
<li><strong><code>--proxy /api=http://localhost:3000</code></strong> forwards a path prefix (repeatable).</li>
<li><strong>Aliases</strong> are <code>package.json#imports</code> (<code>&quot;#src/*&quot;: &quot;./src/*&quot;</code>), the one place for them: the
import map carries them, Rolldown and TypeScript read them as they are.</li>
<li><strong><code>import.meta.glob</code></strong> and <strong>workers</strong> (<code>new Worker(new URL('./w.ts', import.meta.url), { type: 'module' })</code>)
work as in the build: see <a href="/compress#sets-of-modules-importmetaglob">compress.md</a>.</li>
<li><strong>Errors</strong> show in an overlay with the <code>.qx</code> location; the page keeps running the last good
version, and the fix applies without a reload.</li>
<li>Cold start on examples/shop: 20 ms on a laptop, the median of five new <code>qatjs dev</code> processes (the
ms it prints when ready); the CI runners' medians are 46–61 ms on Linux and 59–116 ms on Windows
(<code>ci.budgets.json</code>, <code>gates.dev.cold-start.shop-ms</code>). The target is under 100 ms; the slowest
Windows median is over it.</li>
</ul>
<h3 id="hmr">HMR</h3>
<p>Edits apply in place, in a few milliseconds. The server's part of a component update on
examples/shop is 1.4–2.6 ms (CI medians, <code>gates.dev.hmr-component.server-ms</code>); no committed script
measures the whole way from the file write to the DOM.
What happens depends on what changed:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>You changed</th>
<th>What happens</th>
<th>State</th>
</tr>
</thead>
<tbody>
<tr>
<td>only the <code>&lt;style&gt;</code> of a <code>.qx</code></td>
<td>its stylesheet is replaced; nothing re-renders</td>
<td>all kept</td>
</tr>
<tr>
<td>a component's JSX or setup</td>
<td>each live instance is re-created in place under the same owner; its old effects, <code>watch</code>es, loads and listeners are disposed first; <code>mount</code> runs again</td>
<td>kept by name (below)</td>
</tr>
<tr>
<td>a component's props, <code>emits</code> or <code>expose</code>, or a component added or removed</td>
<td>the nearest parent instance re-renders; a route page (no parent instance) re-renders in place at the outlet</td>
<td>the parent's kept, the child's reset</td>
</tr>
<tr>
<td>a <code>.js</code>/<code>.ts</code> module</td>
<td>it re-executes up the import graph to the first module that can take it (a component module, a store module, <code>routes.js</code>)</td>
<td>module <code>signal</code>s and <code>store</code>s kept; a store's actions and derived values are swapped; <code>persist</code> is not re-read</td>
</tr>
<tr>
<td><code>routes.js</code></td>
<td>the table is swapped and the URL matched again; levels whose definition is unchanged keep their instance (<code>keep</code> pages too)</td>
<td>kept where matched</td>
</tr>
<tr>
<td>a stylesheet</td>
<td>replaced</td>
<td>all kept</td>
</tr>
<tr>
<td><code>index.html</code>, <code>.env*</code>, <code>package.json</code>, <code>qat.federate.js</code></td>
<td>a full reload; the overlay then says why</td>
<td>reset</td>
</tr>
<tr>
<td>a syntax error</td>
<td>the overlay; the previous version keeps running</td>
<td>kept</td>
</tr>
<tr>
<td>an error while swapping</td>
<td>the overlay, then a full reload when you close it</td>
<td>reset</td>
</tr>
</tbody>
</table></div>
<p>A <code>keep</code> page that is hidden when its component changes shows the new version when it is shown
again, with its state.</p>
<p>State is kept <strong>by name</strong> and initializer kind: <code>let n = state(0)</code> survives an edit while it is
still called <code>n</code> and still starts from a number. A renamed or retyped variable starts over, and a
toast names it. This is best effort — never rely on it in tests.</p>
<p>Known limits: in <a href="/federation#developing-a-remote">federation</a>, the shell's dev import map cannot
remap a remote's newer <code>qat</code> minor (versions are still checked); the override token is a switch,
not a secret (set it in staging builds only).</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs dev --no-hmr</span></code></pre></div>
<p>reloads the page on every change instead (for debugging HMR itself). Federation remotes in dev
hot-swap inside the shell too: <a href="/federation#developing-a-remote">Developing a remote</a>.</p>
<h3 id="devtools">Devtools</h3>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs dev --devtools</span></code></pre></div>
<p>opens the devtools in a drawer at the bottom of every page (Alt+Shift+D toggles it). A bug from
the element to a test, with screenshots, is walked through in <a href="/debug">debug.md</a>. The same panel
is a Chrome extension (<code>packages/devtools-panel</code>, built to <code>dist/extension/</code>, loaded unpacked; it
works on any <code>qatjs dev</code> page on localhost). It reads the <a href="/graph">program graph</a> — loaded when the
panel opens, never before — and the page's dev hooks:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Tab</th>
<th>What it shows</th>
</tr>
</thead>
<tbody>
<tr>
<td>Signals</td>
<td>every named signal (component state, store fields, form fields, load entries), its value, its subscribers and what kind each is (a DOM binding, an effect, a derived value); cold (nothing reads it) and large ones marked; a live graph</td>
</tr>
<tr>
<td>Explain</td>
<td>pick an element: the effect that wrote each of its bindings, the signals it reads, the derived chain, the last writer from the action log, the source span. A disabled button bound to a form ends at the failing field: its constraint and <code>validationMessage</code></td>
</tr>
<tr>
<td>Resources</td>
<td>per component instance, the listeners, timers, observers and sockets created in <code>mount</code> or an <code>effect</code> that are still open</td>
</tr>
<tr>
<td>Stores</td>
<td>each store's state; the action log; time travel over it; edit a value (a snapshot patch); load a snapshot</td>
</tr>
<tr>
<td>Loads</td>
<td>the <code>load</code> cache by key: age, pending, stale, subscribers</td>
</tr>
<tr>
<td>Federation</td>
<td>the remotes, the versions they share, the import map's scopes, which shell routes import each remote (graph edges)</td>
</tr>
<tr>
<td>Routes</td>
<td>each route's chunks and sizes (the production view in dev, <code>graph.json</code> and <code>report.json</code> after a build) and the budget table: <code>qatjs budget</code>'s, after a <code>qatjs compress</code>, with the field p75s from <code>package.json#qat.vitals</code> (<a href="/vitals#where-qatjs-budget-and-the-devtools-read-it-packagejsonqatvitals">vitals.md</a>)</td>
</tr>
</tbody>
</table></div>
<p>When a component's unmounts leave more resources open each time — three times in a row — the
console says so:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">QX-RESOURCE-GROWTH /src/pages/leak.qx:3 Leak leaves 6 resources open after its last 3 unmounts (interval 1000 ms, window resize): return a cleanup from mount/effect that removes, clears, disconnects or closes each one</span></code></pre></div>
<p>The fix is the cleanup <code>mount</code> returns:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="8 lines, 1 reactive name">8 lines, 1 reactive name</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQ2xvY2soKSB7CiAgbGV0IG5vdyA9IHN0YXRlKERhdGUubm93KCkpCiAgbW91bnQoKCkgPT4gewogICAgY29uc3QgaWQgPSBzZXRJbnRlcnZhbCgoKSA9PiAobm93ID0gRGF0ZS5ub3coKSksIDEwMDApCiAgICByZXR1cm4gKCkgPT4gY2xlYXJJbnRlcnZhbChpZCkKICB9KQogIHJldHVybiA8cD57bm93fTwvcD4KfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Clock</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="now">now</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-title class_">Date</span>.<span class="hljs-title function_"><span class="q-id q-state" data-id="now">now</span></span>())</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> {</span>
<span class="l">    <span class="hljs-keyword">const</span> id = <span class="hljs-built_in">setInterval</span>(<span class="hljs-function">() =&gt;</span> (<span class="q-id q-state" data-id="now">now</span> = <span class="hljs-title class_">Date</span>.<span class="hljs-title function_"><span class="q-id q-state" data-id="now">now</span></span>()), <span class="hljs-number">1000</span>)</span>
<span class="l">    <span class="hljs-keyword">return</span> <span class="hljs-function">() =&gt;</span> <span class="hljs-built_in">clearInterval</span>(id)</span>
<span class="l">  })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{<span class="q-id q-state" data-id="now">now</span>}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>now</code> state</span></div></div>
<p>Nothing of the devtools is in a build: <code>qatjs compress</code> writes none of it unless <code>--devtools</code> is
passed (then the drawer, with the build's graph and report; the app's own chunks are unchanged).</p>
<h3 id="snapshot-replay-repro">Snapshot, replay, repro</h3>
<p>With <code>@qatjs/devtools</code> among the app's dependencies (a devDependency is enough for <code>qatjs dev</code>), the
page's whole reactive state is one JSON object, every signal named by its <a href="/graph">program graph</a>
id:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="9 lines">9 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { lastWriter, patch, report, restore, snapshot } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/devtools'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> s = <span class="hljs-title function_">snapshot</span>() <span class="hljs-comment">// stores (global and scoped), component state, form values, loads, the router, &lt;Head&gt;</span></span>
<span class="l">s.<span class="hljs-property">signals</span>[<span class="hljs-string">'src/stores/cart.js#cart.items'</span>] <span class="hljs-comment">// [{ id: '1', qty: 2, … }]</span></span>
<span class="l">s.<span class="hljs-property">routeLoads</span> <span class="hljs-comment">// [{ id: 'src/routes.js#/products/:id', params: { id: '1' }, query: '', data: { product, category }, time }, …]</span></span>
<span class="l"><span class="hljs-keyword">await</span> <span class="hljs-title function_">restore</span>(s) <span class="hljs-comment">// the same state back (instances created later get theirs as they are created; loads answered from it)</span></span>
<span class="l"><span class="hljs-keyword">await</span> <span class="hljs-title function_">restore</span>(<span class="hljs-title function_">patch</span>(<span class="hljs-string">'src/stores/cart.js#cart.coupon'</span>, <span class="hljs-string">'SAVE10'</span>)) <span class="hljs-comment">// an edit: a patch, through restore</span></span>
<span class="l"><span class="hljs-title function_">lastWriter</span>(<span class="hljs-string">'src/stores/cart.js#cart.items'</span>) <span class="hljs-comment">// { signal, handler: 'src/pages/products/detail.qx#Detail.on:click&lt;button&gt;', from: 'click', target: 'button.add', value, … }</span></span>
<span class="l"><span class="hljs-keyword">const</span> bug = <span class="hljs-title function_">report</span>() <span class="hljs-comment">// the snapshot + the last 50 errors + the user agent + the action log (a sequence)</span></span></code></pre></div>
<ul>
<li><strong>The action log</strong> keeps the last 200 user-originated signal writes (at most 64 kB): which signal,
which handler (graph id), the event and a selector of its target, the new value summarized.
A write after an <code>await</code> in a handler (in <code>.qx</code> and <code>.tsx</code>), and what a load's response writes
when an event started the load, are logged under that event (<code>async: true</code>): each <code>await</code>
carries its own event, so two overlapping clicks keep theirs, for 30 s after the event
(<code>configure({ async: ms })</code>). Writes a timer or an unrelated response makes are not the user's
and are not logged.</li>
<li><strong>Loads in the snapshot:</strong> the load cache by key (<code>loads</code>), each instance's keyless loads by
graph id (<code>instances[].loads</code>), and the route loads by route id, params and query
(<code>routeLoads</code>, the newest 20; a layout's is <code>&lt;routes file&gt;#layout:&lt;prefix&gt;</code>). While a restore is
in progress, a load whose value the snapshot holds is answered from it, without a request:
a replayed page renders as it was, with no network call. After it, loads request as usual.</li>
<li><strong>Redaction:</strong> <code>store({ …, redact: ['token'] })</code> and <code>report({ redact: [ids] | (id) =&gt; boolean })</code>
keep values out of the snapshot, the log and the report; their ids are listed in <code>redacted</code>.
What is typed into a password field is never kept.</li>
<li><strong>In production:</strong> <code>qatjs compress --report</code> is a recording build (the compiler names state and
handlers by graph id through <code>@qatjs/devtools/hot</code>), so <code>report()</code> is the bug-report path there.
Without the flag a build has nothing of it.</li>
<li><strong>Formats:</strong> <code>snapshot</code> v1 and <code>sequence</code> v1 in <code>@qatjs/schemas</code>.</li>
</ul>
<p>(These need a recorded file; <code>packages/toolchain/test/devtools-*.test.ts</code> run them on the shop.)</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">qatjs replay snapshot.json          # qatjs dev, every page starting in that state</span>
<span class="l">qatjs replay bug.json               # … and the recorded steps replayed with their timing, paused on the first onError</span>
<span class="l">qatjs replay bug.json --to-test     # tests/replay/bug.spec.ts: a Playwright test of the same steps (marked for review)</span>
<span class="l">qatjs repro bug.json                # tests/repro/&lt;n&gt;.test.ts: the replay in happy-dom (Vitest), asserting the final values</span></code></pre></div>
<p><code>--to-test</code> asserts the nodes the handlers' write sets reach in the program graph (the cart link
after an &quot;Add to cart&quot;), not the whole page; run it against <code>qatjs dev</code>. <code>qatjs repro</code> needs no browser.</p>
<h2 id="env">Env</h2>
<p>Variables come from, highest first:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">.env.&lt;mode&gt;.local &gt; .env.&lt;mode&gt; &gt; .env.local &gt; .env &gt; the process environment (QAT_PUBLIC_X)</span></code></pre></div>
<p>The mode is <code>development</code> in <code>qatjs dev</code> and <code>production</code> in <code>qatjs compress</code>, or <code>--mode</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs dev --mode staging</span>
<span class="l">qatjs compress --mode staging</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>.env</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ini"><span class="l"><span class="hljs-comment"># .env</span></span>
<span class="l"><span class="hljs-attr">PUBLIC_TITLE</span>=Shop</span>
<span class="l"><span class="hljs-attr">PUBLIC_API_URL</span>=runtime   <span class="hljs-comment"># supplied at deploy time (below)</span></span>
<span class="l"><span class="hljs-attr">DATABASE_URL</span>=postgres://… <span class="hljs-comment"># not public: never reaches the browser</span></span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">const</span> res = <span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">\`<span class="hljs-subst">\${<span class="hljs-keyword">import</span>.meta.env.PUBLIC_API_URL}</span>/users\`</span>)</span></code></pre></div>
<ul>
<li>The dev server never serves a dot file (<code>.env</code>, <code>.git</code>), and answers across origins only to
this machine's own pages (localhost, any port: a federation remote and its shell), so no other
site open in your browser reads the project through it.</li>
<li>Only <code>PUBLIC_</code> variables reach the browser, as <code>import.meta.env.NAME</code>. Reading another one in
client code is a compile error (<code>QX-ENV-PRIVATE</code>), and so is a name that no <code>.env</code> file defines
(<code>QX-ENV-UNKNOWN</code>). <code>env.d.ts</code> is written from the files (by <code>qatjs dev</code> and <code>qatjs check</code>), so
<code>import.meta.env</code> is typed.</li>
<li><strong>Mode flags</strong>: <code>MODE</code> is the mode's name; <code>DEV</code> and <code>PROD</code> follow the command, not the name —
<code>qatjs compress --mode staging</code> is <code>MODE === 'staging'</code>, <code>PROD === true</code>. <code>qatjs compress</code> inlines
build-time values and drops dead branches (<code>if (import.meta.env.DEV)</code>). <code>BASE_URL</code> is the path
the app is served from: <code>/</code>, or <code>qatjs compress --base</code> (<a href="/compress#serving-from-a-subdirectory---base">compress</a>).</li>
<li><strong>CI</strong>: a process variable <code>QAT_PUBLIC_X</code> gives <code>PUBLIC_X</code> when no file does (the prefix keeps
the machine's own environment out of the browser). <code>env.d.ts</code> is written from the files alone,
so it is the same on every machine: declare a name that only the process gives in <code>.env</code> with
no value (<code>PUBLIC_X=</code>) — it is then typed, and the process's value is its value. <code>.env.local</code> and <code>.env.*.local</code> are for one
machine; <code>qatjs init</code> puts them in <code>.gitignore</code>.</li>
</ul>
<h3 id="runtime-variables-one-build-for-every-deployment">Runtime variables: one build for every deployment</h3>
<p><code>PUBLIC_X=runtime</code> marks <code>X</code> as supplied at deploy time. <code>qatjs compress</code> does not inline it: the
page reads it, before any module runs, from one element of <code>dist/index.html</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>HTML</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-html"><span class="l"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">type</span>=<span class="hljs-string">"application/json"</span> <span class="hljs-attr">id</span>=<span class="hljs-string">"qat-env"</span>&gt;</span><span class="language-javascript">{}</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span></code></pre></div>
<p>Fill it where you deploy, and the same <code>dist/</code> — the one you tested and audited, with identical
file hashes and SRI integrity values — is promoted from staging to production unchanged. Only
<code>index.html</code> differs, and only inside that element (it is JSON, not script, so a CSP with script
hashes is unaffected). A runtime variable that is missing or empty at boot stops the app before
it starts: a <code>QatEnvError</code> naming it, in the console and at the top of the page. <code>dist/env.json</code>
lists every variable the build uses — build-time ones with their value and source file, runtime
ones as <code>runtime</code> — to check a deployment against. In <code>qatjs dev</code>, the element is filled from the
process environment (<code>QAT_PUBLIC_API_URL=http://localhost:3000 qatjs dev</code>).</p>
<p>nginx, with <code>sub_filter</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>nginx</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-nginx"><span class="l"><span class="hljs-section">location</span> = /index.html {</span>
<span class="l">  <span class="hljs-attribute">sub_filter</span> <span class="hljs-string">'&lt;script type="application/json" id="qat-env"&gt;{}&lt;/script&gt;'</span></span>
<span class="l">             <span class="hljs-string">'&lt;script type="application/json" id="qat-env"&gt;{"PUBLIC_API_URL":"https://api.example"}&lt;/script&gt;'</span>;</span>
<span class="l">  <span class="hljs-attribute">sub_filter_once</span> <span class="hljs-literal">on</span>;</span>
<span class="l">  <span class="hljs-attribute">gzip_static</span> <span class="hljs-literal">off</span>; <span class="hljs-comment"># sub_filter needs the uncompressed file</span></span>
<span class="l">}</span></code></pre></div>
<p>Docker, with an <code>envsubst</code> entrypoint (<code>nginx:alpine</code> has <code>envsubst</code>):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="8 lines">8 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-bash"><span class="l"><span class="hljs-meta">#!/bin/sh</span></span>
<span class="l"><span class="hljs-comment"># docker-entrypoint.sh: fill #qat-env from the container's environment, then serve</span></span>
<span class="l"><span class="hljs-built_in">set</span> -eu</span>
<span class="l">: <span class="hljs-string">"<span class="hljs-variable">\${PUBLIC_API_URL:?PUBLIC_API_URL must be set}</span>"</span></span>
<span class="l">html=/usr/share/nginx/html/index.html</span>
<span class="l">[ -f <span class="hljs-string">"<span class="hljs-variable">$html</span>.in"</span> ] || sed <span class="hljs-string">'s#id="qat-env"&gt;{}&lt;#id="qat-env"&gt;{"PUBLIC_API_URL":"\${PUBLIC_API_URL}"}&lt;#'</span> <span class="hljs-string">"<span class="hljs-variable">$html</span>"</span> &gt; <span class="hljs-string">"<span class="hljs-variable">$html</span>.in"</span></span>
<span class="l">envsubst <span class="hljs-string">'$PUBLIC_API_URL'</span> &lt; <span class="hljs-string">"<span class="hljs-variable">$html</span>.in"</span> &gt; <span class="hljs-string">"<span class="hljs-variable">$html</span>"</span></span>
<span class="l"><span class="hljs-built_in">exec</span> nginx -g <span class="hljs-string">'daemon off;'</span></span></code></pre></div>
<p>(Values go into JSON as they are: one with <code>&quot;</code>, <code>\\</code> or <code>&lt;</code> needs escaping, which the edge worker
below does for you.)</p>
<p>An edge worker (Cloudflare Workers, <code>HTMLRewriter</code>):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="8 lines">8 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-keyword">async</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-params">request, env</span>) {</span>
<span class="l">    <span class="hljs-keyword">const</span> res = <span class="hljs-keyword">await</span> env.<span class="hljs-property">ASSETS</span>.<span class="hljs-title function_">fetch</span>(request)</span>
<span class="l">    <span class="hljs-keyword">if</span> (!res.<span class="hljs-property">headers</span>.<span class="hljs-title function_">get</span>(<span class="hljs-string">'content-type'</span>)?.<span class="hljs-title function_">startsWith</span>(<span class="hljs-string">'text/html'</span>)) <span class="hljs-keyword">return</span> res</span>
<span class="l">    <span class="hljs-keyword">const</span> values = <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>({ <span class="hljs-attr">PUBLIC_API_URL</span>: env.<span class="hljs-property">PUBLIC_API_URL</span> }).<span class="hljs-title function_">replace</span>(<span class="hljs-regexp">/&lt;/g</span>, <span class="hljs-string">'\\\\u003c'</span>)</span>
<span class="l">    <span class="hljs-keyword">return</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">HTMLRewriter</span>().<span class="hljs-title function_">on</span>(<span class="hljs-string">'script#qat-env'</span>, { <span class="hljs-attr">element</span>: <span class="hljs-function">(<span class="hljs-params">el</span>) =&gt;</span> el.<span class="hljs-title function_">setInnerContent</span>(values) }).<span class="hljs-title function_">transform</span>(res)</span>
<span class="l">  },</span>
<span class="l">}</span></code></pre></div>
<p>The reader is the toolchain's inline bootstrap in <code>index.html</code> (a few hundred bytes, only in apps
that have a runtime variable); nothing of it is in the runtime packages. A federation remote
cannot have runtime variables — its shell passes values to it (<a href="/federation#env">federation</a>).</p>
<h3 id="qatjs-env"><code>qatjs env</code></h3>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs <span class="hljs-built_in">env</span></span>
<span class="l">qatjs <span class="hljs-built_in">env</span> --mode production --build</span></code></pre></div>
<p>prints every variable of a mode, its value and where it came from; non-public values are masked
unless <code>--show</code>, and <code>--json</code> prints the rows as data:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="8 lines">8 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">qatjs env — mode production (qatjs compress); precedence: .env.production.local &gt; .env.production &gt; .env.local &gt; .env &gt; process env (QAT_PUBLIC_*)</span>
<span class="l">MODE            production            qatjs compress --mode production</span>
<span class="l">DEV             false                 qatjs compress --mode production</span>
<span class="l">PROD            true                  qatjs compress --mode production</span>
<span class="l">BASE_URL        /                     qatjs compress --mode production</span>
<span class="l">PUBLIC_TITLE    Production title      .env.production</span>
<span class="l">PUBLIC_API_URL  runtime               .env  (supplied at deploy time (#qat-env))</span>
<span class="l">DATABASE_URL    ••••••                .env  (not public: never reaches the browser)</span></code></pre></div>
<h2 id="qatjs-check-and-the-editor"><code>qatjs check</code> and the editor</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check</span>
<span class="l">qatjs check --json</span></code></pre></div>
<p><code>qatjs check</code> reports the compiler's diagnostics (syntax, macros, lints, styles) and TypeScript's, at
<code>.qx</code> locations; <code>--json</code> prints <code>{ $schema, version, diagnostics: [{ file, line, col, code, severity, message, fix? }] }</code> for tools and agents (every JSON file and output Qat writes carries
<code>$schema</code> and <code>version</code>: see <a href="/compress#machine-readable-files">compress.md</a>).
Until 0.10.0, <code>--json=0</code> still prints the bare diagnostics array of 0.9.0-rc.1 and before, with a
deprecation notice on stderr; <code>readManifest(json, 'check')</code> from <code>@qatjs/schemas</code> reads either.
TypeScript is whichever the project installs:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Project's TypeScript</th>
<th><code>qatjs check</code>, <code>qatjs dts</code></th>
<th><code>.qx</code> in the editor</th>
<th><code>.ts</code>/<code>.tsx</code> importing <code>.qx</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>5.x – 6.x</td>
<td>its compiler API, in worker threads</td>
<td><code>qatjs lsp</code></td>
<td><code>@qatjs/typescript-plugin</code> in the editor's TypeScript</td>
</tr>
<tr>
<td>7.x (native)</td>
<td>the native compiler (its API server; <code>tsc</code> for declarations): about twice as fast on the scale app</td>
<td><code>qatjs lsp</code> (with the TypeScript 6 it brings for language features)</td>
<td><code>qatjs dts</code> declarations (<code>x.qx.d.ts</code>): TypeScript 7 has no plugin API</td>
</tr>
</tbody>
</table></div>
<p>The diagnostics find the same problems at the same places under both (the type-check corpus reports
identically under 6 and 7), but a few of TypeScript's own codes differ between the two compilers:
a route link missing a param is TS2345 from TypeScript 6 and TS2741 from 7, both saying the property
is missing. A tool that reads <code>--json</code> should match on what an error says, not on one compiler's code.</p>
<p><strong><code>@qatjs/typescript-plugin</code> does nothing under TypeScript 7.</strong> It is a tsserver plugin, and TypeScript
7's native server loads no plugins. With TypeScript 7, <code>.qx</code> support in the editor is the Qat
language server (<code>qatjs lsp</code>, which the VS Code extension runs); <code>.ts</code> files importing <code>.qx</code> get their
types from <code>qatjs dts</code>. <code>qatjs check</code> says so when a TypeScript 7 project still configures the plugin,
with <code>QX-TS7-NO-PLUGIN</code> — an <code>info</code>, not a warning: nothing in the code is wrong.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check --unused</span></code></pre></div>
<p>lists dead code across the app, and deletes nothing:</p>
<ul>
<li>components no entry, route or expose reaches, or that nothing imports</li>
<li>module stores and signals nothing imports or reads</li>
<li>declared events no parent listens to</li>
<li>a remote's exposes no shell in the workspace imports</li>
<li>rules in global stylesheets no markup matches</li>
</ul>
<p>Each entry is grouped by package and is <code>certain</code> (static reachability says so) or <code>likely</code>
(a component only passed on as a value, as to <code>&lt;Dynamic&gt;</code>; class names built at runtime; no
shell in the workspace). <code>--json</code> gives the same as data.</p>
<p><code>qatjs check</code> also reads <code>import.meta.env</code> against the <code>.env</code> files, as <code>qatjs dev</code> and <code>qatjs compress</code>
do: an unknown name is <code>QX-ENV-UNKNOWN</code>, and a variable without the <code>PUBLIC_</code> prefix is
<code>QX-ENV-PRIVATE</code> in every route mode, because every module a route reaches is part of the browser
bundle.</p>
<h3 id="render-modes-the-serverclient-boundary">Render modes: the server/client boundary</h3>
<p>There is no <code>&quot;use client&quot;</code>. A route's mode (<code>page('./pages/home.qx', { mode: 'server' })</code>; the
default is <code>'client'</code>) decides, and <code>qatjs check</code> reports the boundary as errors. The mode is the
one <code>qatjs compress</code> builds: the literal <code>mode</code>, else <code>QAT_MODE</code>, else <code>'client'</code>. So
<code>QAT_MODE=server qatjs check</code> checks every route without a <code>mode</code> as a server route. The files a
route renders are the page, its layouts and <code>catch:</code> pages, the route table and everything they
import (the reachability of <code>--unused</code>).</p>
<p>On a <code>server</code>, <code>static</code> or <code>island</code> route, this code <strong>runs on the server</strong>: module top-level
code, component setup, the markup's expressions (text, attributes, block heads, <code>bind:</code> reads),
<code>load</code> functions and keys, <code>static(…)</code>, the route's own <code>load</code> and guard, and the callbacks
those call on the spot (<code>derived</code>, <code>untrack</code>, <code>batch</code>, array callbacks, render functions). A
<code>cache: 'user'</code> load on a <code>static</code> route runs in the browser. <code>mount</code>, <code>unmount</code>, <code>idle</code>,
<code>effect</code>, <code>watch</code> callbacks, <code>on:</code> handlers and functions that are only defined run in the
browser, and so does code under <code>typeof window !== 'undefined'</code>.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Code</th>
<th>On</th>
<th>What</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>QX-SERVER-DOM</code></td>
<td>server, static, island</td>
<td><code>window</code>, <code>document</code>, <code>localStorage</code>, … in code that runs on the server; fix-it: move a setup statement into <code>mount</code></td>
</tr>
<tr>
<td><code>QX-SERVER-INTERACTIVE</code> (warning)</td>
<td>server, static</td>
<td>the route resumes pure components (no state, handlers, effects, loads, context or children) that <code>'island'</code> would not run in the browser; names them, at the route's mode, fix-it <code>'island'</code> (from <code>QAT_MODE</code>: at the <code>page()</code> call, no fix-it)</td>
</tr>
<tr>
<td><code>QX-SERVER-GLOBAL</code></td>
<td>server, static, island</td>
<td>a module-scope <code>store()</code>, <code>signal()</code> or <code>state()</code> that code the route runs on the server reads; use <code>store.scoped(…)</code> with <code>provide</code>/<code>inject</code></td>
</tr>
<tr>
<td><code>QX-SYNC-STATIC</code></td>
<td>static</td>
<td>code the route reaches imports <code>@qatjs/core/sync</code>: a static page is built once, a shared document changes after it; render it <code>'server'</code> (seeded from the relay) or <code>'client'</code></td>
</tr>
<tr>
<td><code>QX-SCENARIO-STATIC</code></td>
<td>static</td>
<td>code the route reaches imports <code>@qatjs/core/scenario</code>: a static page is built once, and a scenario is one person's branch of the page</td>
</tr>
<tr>
<td><code>QX-CACHE-LEAK</code></td>
<td>server, static, island</td>
<td>a <code>cache: 'user'</code> load whose data reaches a load cached for everyone (<code>'static'</code>, <code>'5m'</code>), through derived values, keys and props; fix-it <code>'user'</code></td>
</tr>
<tr>
<td><code>QX-ROUTE-MODE</code></td>
<td>—</td>
<td>a mode that is not <code>client</code>, <code>server</code>, <code>static</code> or <code>island</code></td>
</tr>
</tbody>
</table></div>
<div class="code"><div class="code-bar"><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">src/pages/home.qx:4:3 error QX-SERVER-DOM \`document\` is a browser API, and the setup of &lt;Home&gt; runs on the server on the server route \`/\`: move it into mount(), effect() or an event handler</span>
<span class="l">  fix: run it after mount, in the browser</span></code></pre></div>
<p>Each one is suppressed like a lint: <code>// qat-ignore QX-SERVER-DOM</code> on the line or the line above,
or <code>&quot;server-dom&quot;: &quot;off&quot;</code> in <code>package.json#qat.lint</code>.</p>
<p>In the editor, each <code>state</code>, <code>derived</code> and <code>load</code> shows what updates with it, as an inlay hint
(<code>1 derived · 3 nodes · 2 components</code>, or &quot;nothing updates with it&quot;). Hovering its name lists
each reader and its line. The hints come from the compiler's reactive graph, as in <code>qatjs explain</code>.
They are on in <code>.qx</code>; turn them on for <code>.tsx</code> with the setting <code>qat.inlayHints.tsx</code>.</p>
<p>In a <code>.qx</code> file the editor completes what is Qat's own, where it stands: the event after <code>on:</code>
(the gestures among them), a modifier after <code>|</code>, a <code>bind:</code> target, a <code>transition:</code>, a block after
<code>{</code> — a snippet that closes itself — with <code>{else}</code>, <code>{case}</code>, <code>{catch}</code> inside the block they
belong to, the open block's closing tag after <code>{/</code>, and the app's routes in <code>href=&quot;…&quot;</code>. Everywhere
else the completions are TypeScript's. A block left open is reported once, by the compiler:
TypeScript's errors over the same file are held back until it closes.</p>
<p><code>compile(source, { ir: true })</code> (from <code>@qatjs/compiler</code>) also returns <code>meta.ir</code>: each template of
the file as data — its HTML, and its operations in the order they run, each with its kind (<code>attr</code>,
<code>prop</code>, <code>event</code>, <code>bind</code>, <code>insert</code>, <code>spread</code>, …), the node it works on as a path of child indexes,
its name, whether it runs again (<code>dynamic</code>), and its line. An <code>insert</code> says what stands there, and
under it (<code>content</code>): an expression (read again, or inserted once), a component — its name, each
prop and how it is given (<code>value</code>, <code>getter</code>, <code>event</code>, <code>bind</code>, <code>ref</code>, <code>spread</code>), its children and
slots — a block with its branches' content, an element by its template's index. It is what the
compiler itself holds between reading the markup and writing code; a tool that wants to know what
a template does reads it instead of the output's text:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="3 lines, 1 reactive name">3 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { compile } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/compiler'</span></span>
<span class="l"><span class="hljs-keyword">const</span> { meta } = <span class="hljs-title function_">compile</span>(<span class="hljs-string">'export default function A() { let n = state(0); return &lt;button on:click={() =&gt; n++}&gt;{n}&lt;/button&gt; }'</span>, { <span class="hljs-attr">filename</span>: <span class="hljs-string">'a.qx'</span>, <span class="hljs-attr">ir</span>: <span class="hljs-literal">true</span> })</span>
<span class="l"><span class="hljs-comment">// meta.ir[0] → { html: '&lt;button&gt;&lt;/button&gt;', svg: false, ops: [{ kind: 'event', name: 'click', path: [], dynamic: false, … }, { kind: 'insert', name: '', path: [], dynamic: true, … }] }</span></span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>n</code> state</span></div></div>
<p><code>QAT_OXC_RAW=0</code> in the environment makes the compiler read the parser's result as JSON instead of
from its memory (oxc's raw transfer, which reserves a large buffer per process): the same result,
about 15 % slower to parse — for a machine where that buffer is refused or slow to get.</p>
<p>With <code>ir</code>, <code>meta.macros</code> is each macro's site as data, in the same spirit: what was declared and
the form it took (a state: <code>signal</code>, <code>deep</code>, or <code>constant</code> when nobody writes it; a derived:
<code>computed</code>, <code>inline</code> where its one reader stands, <code>incremental</code>; a load: <code>load</code> or <code>live</code>), what
was called (<code>effect</code>, <code>watch</code>, <code>mount</code>, <code>emit</code>, …), and each <code>read</code> and <code>write</code> of a reactive name
(<code>set</code>, <code>update</code>, <code>deep</code>), with its line and column.</p>
<p>A file's diagnostics come in the order of the source — the scanner's and the parser's first (an
unclosed block before what follows from it), then every other, by its place.</p>
<h2 id="for-agents-qatjs-mcp-qatjs-explain">For agents: <code>qatjs mcp</code>, <code>qatjs explain</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs explain src/pages/home.qx</span></code></pre></div>
<p><code>qatjs explain &lt;file&gt; [component]</code> prints a component's reactive graph. For each <code>state</code>, <code>derived</code>,
<code>load</code> and prop it lists what reads it: DOM positions, other derived values, effects, and child
components' props. Handlers are listed apart: they read a value when they run and do not re-run
when it changes. <code>--json</code> gives the same data. The compiler computes it statically; nothing runs.</p>
<p>In the page, under <code>qatjs dev</code>, <code>__qat.explain(element)</code> answers the same question for what is
on screen. It returns the component that rendered the element, its file and line, its state with
the last five updates of each value, its props, and the components around it. <code>__qat.explain()</code>
gives the route and its params, the module stores and signals, and the load cache. It is meant
for agents that drive a browser (Claude in Chrome and the like) and for you at the console.
Nothing of it is in a build. Each component and signal also has its <code>id</code> in the program graph that <code>qatjs dev</code> keeps in
<code>.qat/graph.json</code> (<a href="/graph">graph.md</a>): <code>qatjs graph --component Cart</code> shows the same component's
readers and writers across the app.</p>
<p><code>qatjs mcp</code> is a Model Context Protocol server on stdio, so an agent can run Qat's own commands:
<code>check</code> (diagnostics with fix-its), <code>compile</code> (one file → output and source map), <code>explain</code>,
<code>migrate_audit</code> and <code>docs_search</code>. To connect it:</p>
<ul>
<li>Claude Code: <code>claude mcp add qatjs -- npx qatjs mcp</code></li>
<li>Cursor: in <code>.cursor/mcp.json</code>, <code>{ &quot;mcpServers&quot;: { &quot;qat&quot;: { &quot;command&quot;: &quot;npx&quot;, &quot;args&quot;: [&quot;qatjs&quot;, &quot;mcp&quot;] } } }</code></li>
</ul>
<p>It keeps no state, reads the files as they are, and sends nothing anywhere. A tool reads the
project it was started in: a path that leaves it is refused, one that is not there is said.
<code>qatjs migrate --ai</code>
uses it to put each remaining TODO to the connected agent (<a href="/migrate#what-is-left">migrate.md</a>).</p>
<h2 id="plugins">Plugins</h2>
<p>Vite and Rollup plugins run unmodified in <code>qatjs dev</code> and in <code>qatjs compress</code>, listed in
<code>package.json</code> (a convention, not a config file):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span></span>
<span class="l">  <span class="hljs-attr">"qat"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span></span>
<span class="l">    <span class="hljs-attr">"plugins"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">"@tailwindcss/vite"</span><span class="hljs-punctuation">,</span> <span class="hljs-punctuation">[</span><span class="hljs-string">"unplugin-icons/vite"</span><span class="hljs-punctuation">,</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"compiler"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"raw"</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">]</span></span>
<span class="l">  <span class="hljs-punctuation">}</span></span>
<span class="l"><span class="hljs-punctuation">}</span></span></code></pre></div>
<p>Each entry is a package (or <code>./path</code>) whose default export is a plugin factory, with its options.
Supported: <code>apply</code>, <code>enforce</code>, <code>config</code>, <code>configResolved</code>, <code>configureServer</code>, <code>resolveId</code>, <code>load</code>,
<code>transform</code> (with hook filters), <code>transformIndexHtml</code>, and <code>this.addWatchFile</code> — a stylesheet a
plugin builds from your sources (Tailwind) is rebuilt when they change. <code>examples/plugins</code> runs
Tailwind CSS v4 and unplugin-icons.</p>
<h2 id="stylesheets">Stylesheets</h2>
<ul>
<li><code>&lt;style lang=&quot;scss&quot;&gt;</code> (or <code>sass</code>) needs the optional <code>sass-embedded</code>; without it the error says
so. <code>&lt;style lang=&quot;postcss&quot;&gt;</code> runs the project's <code>postcss.config.js</code>.</li>
<li><code>@apply</code> inside <code>&lt;style&gt;</code> works when Tailwind v4 is installed — no <code>@reference</code> needed.</li>
<li>Preprocessing runs before scoping, so nesting and mixins are scoped like plain CSS.</li>
<li><code>qatjs compress</code> finishes every stylesheet with Lightning CSS: minified, prefixed for the
project's <code>browserslist</code>.</li>
</ul>
<h2 id="formatting-prettier">Formatting: Prettier</h2>
<p><code>@qatjs/prettier-plugin</code> formats <code>.qx</code> files: the code and JSX through Prettier's own TypeScript
printer (a <code>.qx</code> file looks like a <code>.tsx</code> file formatted with the same options), blocks indented like
elements, <code>on:click|prevent</code>, <code>bind:</code>, <code>class:</code>, <code>style:</code>, <code>transition:</code> and <code>ref</code> kept as written,
the text of a <code>&lt;pre&gt;</code> and of a <code>&lt;textarea&gt;</code> kept character for character (elsewhere a run of
spaces is one, as HTML shows it),
and the top-level <code>&lt;style&gt;</code> through Prettier's CSS printer (<code>lang=&quot;scss&quot;</code> and <code>lang=&quot;less&quot;</code> with
theirs). Install it next to <code>prettier</code> and list it in your Prettier config (your tool's config, not
Qat's):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span> <span class="hljs-attr">"plugins"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">"@qatjs/prettier-plugin"</span><span class="hljs-punctuation">]</span> <span class="hljs-punctuation">}</span></span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="26 lines, 1 reactive name">26 lines, 1 reactive name</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUmV2aWV3cyh7IHJldmlld3MsIG9uUG9zdCB9KSB7CiAgbGV0IHRleHQgPSBzdGF0ZSgiIik7CiAgY29uc3QgcG9zdCA9ICgpID0-IG9uUG9zdCh0ZXh0KTsKICByZXR1cm4gKAogICAgPHNlY3Rpb24-CiAgICAgIHtpZiAocmV2aWV3cy5sb2FkaW5nKX0KICAgICAgICA8cD5Mb2FkaW5nIHJldmlld3PigKY8L3A-CiAgICAgIHtlbHNlfQogICAgICAgIDx1bCBjbGFzcz0icmV2aWV3cyI-CiAgICAgICAgICB7Zm9yIChjb25zdCByIG9mIHJldmlld3MuZGF0YSA_PyBbXSl9CiAgICAgICAgICAgIDxsaT57ci50ZXh0fTwvbGk-CiAgICAgICAgICB7L2Zvcn0KICAgICAgICA8L3VsPgogICAgICB7L2lmfQogICAgICA8Zm9ybSBvbjpzdWJtaXR8cHJldmVudD17cG9zdH0-CiAgICAgICAgPGlucHV0IGJpbmQ6dmFsdWU9e3RleHR9IC8-CiAgICAgIDwvZm9ybT4KICAgIDwvc2VjdGlvbj4KICApOwp9Cgo8c3R5bGU-Ci5yZXZpZXdzIHsKICBwYWRkaW5nOiAwOwp9Cjwvc3R5bGU-Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Reviews</span>(<span class="hljs-params">{ reviews, onPost }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="text">text</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">""</span>);</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">post</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-title function_">onPost</span>(<span class="q-id q-state" data-id="text">text</span>);</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (reviews.loading)}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Loading reviews…<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {else}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">ul</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"reviews"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">          {for (const r of reviews.data ?? [])}</span></span>
<span class="l"><span class="language-xml">            <span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span>{r.text}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">          {/for}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">on:submit</span>|<span class="hljs-attr">prevent</span>=<span class="hljs-string">{post}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{text}</span> /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l">  );</span>
<span class="l">}</span>
<span class="l"></span>
<span class="l">&lt;style&gt;</span>
<span class="l">.<span class="hljs-property">reviews</span> {</span>
<span class="l">  <span class="hljs-attr">padding</span>: <span class="hljs-number">0</span>;</span>
<span class="l">}</span>
<span class="l">&lt;/style&gt;</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>text</code> state</span></div></div>
<p>Block heads are formatted on one line; a short block around text stays inline
(<code>item{if (n !== 1)}s{/if}</code>). Details: <span class="repo" title="in the repository: packages/prettier-plugin/README.md"><code>packages/prettier-plugin/README.md</code></span>.</p>
<p>This repository's own components — the examples, qat/ui, the templates — are written by it:
<code>pnpm format</code> (<code>pnpm format:check</code> says which are not), no semicolons, single quotes, 120 columns.</p>
<h2 id="linting-eslint">Linting: ESLint</h2>
<p><code>@qatjs/eslint-plugin</code> reports <code>qatjs check</code>'s compiler diagnostics in ESLint: one rule, <code>qat/check</code>,
for <code>.qx</code> files and for <code>.tsx</code>/<code>.jsx</code> files that import <code>@qatjs/core</code>. Each message has the Qat code
(<code>QX-REACT-ATTR: …</code>) and the diagnostic's position and severity. <code>eslint --fix</code> applies the
compiler's fix-its, and <code>package.json#qat.lint</code> applies as in <code>qatjs check</code>.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// eslint.config.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> qat <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/eslint-plugin'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> [...qat.<span class="hljs-property">configs</span>.<span class="hljs-property">recommended</span>]</span></code></pre></div>
<p>TypeScript errors and the project stylesheet checks (<code>QX-CLASS-UNKNOWN</code>, <code>QX-TOKEN-UNKNOWN</code>) stay
in <code>qatjs check</code> and in the editor. The plugin's
<span class="repo" title="in the repository: packages/eslint-plugin/README.md">README</span> explains why.</p>
`,toc:[{level:2,id:`a-new-app`,text:`A new app`},{level:2,id:`upgrading-qatjs-upgrade`,text:`Upgrading: qatjs upgrade`},{level:2,id:`qatjs-dev`,text:`qatjs dev`},{level:3,id:`hmr`,text:`HMR`},{level:3,id:`devtools`,text:`Devtools`},{level:3,id:`snapshot-replay-repro`,text:`Snapshot, replay, repro`},{level:2,id:`env`,text:`Env`},{level:3,id:`runtime-variables-one-build-for-every-deployment`,text:`Runtime variables: one build for every deployment`},{level:3,id:`qatjs-env`,text:`qatjs env`},{level:2,id:`qatjs-check-and-the-editor`,text:`qatjs check and the editor`},{level:3,id:`render-modes-the-serverclient-boundary`,text:`Render modes: the server/client boundary`},{level:2,id:`for-agents-qatjs-mcp-qatjs-explain`,text:`For agents: qatjs mcp, qatjs explain`},{level:2,id:`plugins`,text:`Plugins`},{level:2,id:`stylesheets`,text:`Stylesheets`},{level:2,id:`formatting-prettier`,text:`Formatting: Prettier`},{level:2,id:`linting-eslint`,text:`Linting: ESLint`}]};export{e as default};
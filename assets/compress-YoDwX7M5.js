var e={slug:`compress`,title:`Shipping: qatjs compress, qatjs preview`,description:`qatjs compress builds dist/ with Rolldown, from the same compiler output qatjs dev serves:`,html:`<h1 id="shipping-qatjs-compress-qatjs-preview">Shipping: <code>qatjs compress</code>, <code>qatjs preview</code></h1>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress</span>
<span class="l">qatjs preview --port 4180</span></code></pre></div>
<p><code>qatjs compress</code> builds <code>dist/</code> with Rolldown, from the same compiler output <code>qatjs dev</code> serves:</p>
<ul>
<li><strong>Each route loads exactly what it needs</strong> (<a href="#exact-route-sets">route sets</a>): every <code>page()</code>,
<code>layout()</code> and <code>remote()</code> is its own chunk, and every other module goes where the routes that
use it are — no route downloads code it does not run.</li>
<li><strong>What nothing has opened yet loads when it opens</strong> (<a href="#on-first-render">on first render</a>): a
component that renders only inside a closed <code>{if}</code> is a chunk of its own, with its CSS.</li>
<li><strong>Chunks are addressed by their content through the import map</strong>
(<a href="#content-addressing">below</a>): a chunk imports <code>./tabs.js</code>, the page's import map points that at
<code>tabs-Ab3dE9xY.js</code>, so editing one component changes one file, and the browser keeps the rest.
Minified, with <code>manifest.json</code> listing every chunk's file, imports and CSS, and
<code>&lt;link rel=&quot;modulepreload&quot;&gt;</code> for every chunk the first page needs.</li>
<li><strong>CSS</strong>: each component's <code>&lt;style&gt;</code> is extracted. The CSS of the modules the entry imports
statically is inlined into index.html; a lazy chunk loads its own file next to it — in a routed
app every <code>page()</code> is one, so its CSS is a file and index.html has no <code>&lt;style&gt;</code>. Stylesheets
linked from index.html are hashed. All of it through Lightning CSS for your <code>browserslist</code>.</li>
<li><strong>Dev code is gone</strong>: the HMR client, the hot wrappers and every <code>import.meta.env.DEV</code> branch
(the router's dev hooks among them) are 0 B of <code>dist/</code>; env values are inlined.</li>
<li><strong>Assets</strong> imported from JS (<code>import logo from './logo.svg'</code>) are copied with a hash; <code>public/</code>
is copied as it is.</li>
</ul>
<p>On examples/shop (<code>qatjs compress examples/shop</code>, then <code>report.json</code>): 25 chunks, 11.41 kB gzip
of JavaScript in the entry's set, 13.4–17.9 kB per route; a second build with nothing changed
takes 0.15 s. Every build also writes <code>report.json</code> and
<code>proof.json</code> (<a href="#the-report-and-the-regression-gate">below</a>).</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress --analyze</span></code></pre></div>
<p>prints each chunk's gzip size, then every route's set, then each chunk with the rule that placed
each of its modules:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="15 lines">15 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">route sets (each route loads exactly these chunks)</span>
<span class="l">route                          gzip       chunks</span>
<span class="l">/                               12.16 kB  7: head, home, main, qat, routes, shell, tabs</span>
<span class="l">/products/:id                   13.94 kB  10: catalog, detail, head, load, main, qat, routes, shell, tabs, view</span>
<span class="l">/checkout                       11.92 kB  7: checkout, form, head, main, qat, routes, shell</span>
<span class="l"></span>
<span class="l">chunks, and the rule that placed each module (entry · split · own · merged · route-set · package)</span>
<span class="l">home                             1.17 kB  split</span>
<span class="l">    merged    src/components/likes.qx  → into src/pages/home.qx</span>
<span class="l">    split     src/pages/home.qx</span>
<span class="l">form                             1.13 kB  route-set</span>
<span class="l">    route-set @qatjs/form/dist/chunk-5W73D4DT.js</span>
<span class="l">qat                              7.17 kB  package</span>
<span class="l">    package   9 modules of qat, @qatjs/router, @qatjs/store</span>
<span class="l">…</span></code></pre></div>
<h2 id="on-first-render">On first render</h2>
<p>There is no <code>lazy()</code> to write: <code>compress</code> finds what to load late from the program graph (10b B1,
D284). A component is loaded the first time it renders — its module and its CSS a chunk of their
own, not in the page's first load — when every place that renders it is <em>closed</em>:</p>
<ul>
<li>inside an <code>{if}</code>'s first branch whose condition is a <code>state</code> that starts falsy (<code>false</code>, <code>null</code>,
<code>0</code>, <code>''</code>, nothing) and is written only in handlers or effects — closed at setup and on the
server: a dialog's body, a popover's panel, a picker's calendar;</li>
<li>or inside a component that only such places render (the whole program is read, so a component
rendered open anywhere else is not deferred).</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="14 lines, 2 reactive names">14 lines, 2 reactive names</span><a class="try" href="/play#src=aW1wb3J0IHsgQ2FsZW5kYXIgfSBmcm9tICcuL3VpL2NhbGVuZGFyL2NhbGVuZGFyLnF4JwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUGljaygpIHsKICBsZXQgb3BlbiA9IHN0YXRlKGZhbHNlKQogIGxldCBkYXkgPSBzdGF0ZSgnMjAyNi0xMC0yMycpCiAgcmV0dXJuICgKICAgIDxkaXY-CiAgICAgIDxidXR0b24gb246Y2xpY2s9eygpID0-IChvcGVuID0gIW9wZW4pfT5DaG9vc2UgZGF0ZTwvYnV0dG9uPgogICAgICB7aWYgKG9wZW4pfQogICAgICAgIDxDYWxlbmRhciBiaW5kOnZhbHVlPXtkYXl9IC8-CiAgICAgIHsvaWZ9CiAgICA8L2Rpdj4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Calendar</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/calendar/calendar.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Pick</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="open">open</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-literal">false</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="day">day</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">'2026-10-23'</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="open">open</span> = !<span class="q-id q-state" data-id="open">open</span>)}&gt;Choose date<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (<span class="q-id q-state" data-id="open">open</span>)}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">Calendar</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{day}</span> /&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/if}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>open</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>day</code> state</span></div></div>
<p>(The calendar's module and its stylesheet load on the first click.)</p>
<p>The tag compiles to a getter over a loader (<code>import()</code> once, the module held in a signal): until the
module is here the branch shows nothing, then the component, its props live, its events through. The
server compiles with the same plan, so what it writes is what the browser resumes. <code>lazy</code> stays a
reserved word. What <code>--analyze</code> lists as <code>split</code> includes these chunks.</p>
<h2 id="build-time-values-static">Build-time values: <code>static()</code></h2>
<p><code>static(() =&gt; …)</code> runs at build, not in the browser (10b B2, D287): <code>qatjs compress</code> (and <code>qatjs dev</code>)
runs the function in Node with the file's imports, and writes its result where the call was, as a
literal. The function and what only it imports are not in the output.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="13 lines">13 lines</span><a class="try" href="/play#src=aW1wb3J0IHsgcm91dGVzIH0gZnJvbSAnLi9yb3V0ZXMuanMnCmltcG9ydCB7IGJ1aWxkTWVudSB9IGZyb20gJy4vbWVudS5qcycKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE5hdigpIHsKICBjb25zdCBtZW51ID0gc3RhdGljKCgpID0-IGJ1aWxkTWVudShyb3V0ZXMpKQogIHJldHVybiAoCiAgICA8bmF2PgogICAgICB7Zm9yIChjb25zdCBtIG9mIG1lbnUpfQogICAgICAgIDxhIGtleT17bS5ocmVmfSBocmVmPXttLmhyZWZ9PnttLmxhYmVsfTwvYT4KICAgICAgey9mb3J9CiAgICA8L25hdj4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { routes } <span class="hljs-keyword">from</span> <span class="hljs-string">'./routes.js'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { buildMenu } <span class="hljs-keyword">from</span> <span class="hljs-string">'./menu.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Nav</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> menu = <span class="hljs-title function_">static</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">buildMenu</span>(routes))</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">nav</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {for (const m of menu)}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{m.href}</span> <span class="hljs-attr">href</span>=<span class="hljs-string">{m.href}</span>&gt;</span>{m.label}<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/for}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">nav</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<ul>
<li><strong>What it may return:</strong> JSON, a <code>Map</code>, a <code>Set</code>, a <code>Date</code>, a typed array — anything a literal can
write. A function, a class's instance or a cycle is <code>QX-STATIC-VALUE</code>, naming where it is
(<code>the result.items[2]</code>).</li>
<li><strong>What it may read:</strong> its imports and its own locals. A browser-only global (<code>window</code>, <code>fetch</code>,
<code>localStorage</code>, …) is <code>QX-STATIC-RUNTIME</code>; a value of the file (a <code>state</code>, a local) is
<code>QX-STATIC-FREE</code>.</li>
<li><strong>It is stopped after 5 s.</strong> Its result is kept by the hash of what ran (the function and
everything it imports), so unchanged code does not run again.</li>
<li><strong>A string, number, boolean or null folds</strong> the <code>{if}</code> or <code>{switch}</code> it decides: only the chosen
branch is in the output. A <code>const</code> holding any result is static where it is read: no effect.</li>
<li>In <code>qatjs dev</code> it runs when its file changes (not when only what it imports does).</li>
<li>Compiled without the toolchain (a test, the playground), <code>static(f)</code> is <code>f()</code>: the same value, at
run time. <code>static</code> is a reserved word in <code>.qx</code> (<code>.tsx</code> has no <code>static()</code>: its name cannot be an
identifier there).</li>
</ul>
<h2 id="a-build-profile---profile">A build profile: <code>--profile</code></h2>
<p><code>qatjs dev --count</code> adds up what the app's own sessions did: route visits and transitions (by
pattern), how many of each component's elements were rendered and how many were ever in view. It
writes them, counters only, to <code>qat.profile.json</code> in the app (profile/v1; ignored by git). <code>qat compress --profile qat.profile.json</code> reads it, and <code>dist/report.json</code> lists what the build decided
and why (<code>decisions</code>):</p>
<ul>
<li>from the program graph, with or without a profile: the props that never change (<code>static-props</code>),
the components loaded on first render (<code>deferred</code>), the route data the seed leaves out
(<code>seed-omit</code>);</li>
<li>from the profile: the likely next route (<code>prefetch</code>, where most navigations from a route go), the
components rarely seen (<code>lazy-visible</code>, below the fold), the routes visited back and forth
(<code>merge</code>). These are proposed, not applied: each says why. No route's initial chunk set grows
from a profile.</li>
</ul>
<p><code>qatjs check --suggest</code> (with <code>--profile</code>, or the app's <code>qat.profile.json</code>) lists them with fix-its,
and the states nothing writes. <strong>Qat never sends data to Qat.</strong> Any endpoint is the project's own; production collection is opt-in,
identifier-free, counters only. A build profile (<code>qatjs dev --count</code>, <code>qatjs compress --profile</code>) is a
file of the project's: nothing reads it but its own toolchain.</p>
<h2 id="exact-route-sets">Exact route sets</h2>
<p>A module's <em>route set</em> is the set of split points (entries, <code>page()</code>, <code>layout()</code>, <code>remote()</code>, and
the components loaded <a href="#on-first-render">on first render</a>) whose static imports reach it. A split
point every importer of which already holds a module statically does not count for it: that module
is loaded first. <code>compress</code> places every module by one of six rules, in
this order, and <code>--analyze</code> names the one it used:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>rule</th>
<th>what goes there</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>entry</code></td>
<td>index.html's module script (or a federation expose): its own chunk</td>
</tr>
<tr>
<td><code>split</code></td>
<td>a <code>page()</code>/<code>layout()</code>/<code>remote()</code> target, or a component loaded on first render: its own chunk</td>
</tr>
<tr>
<td><code>package</code></td>
<td>a package's modules of one route set are one unit (<code>qat</code> and <code>@qatjs/*</code> count as one package)</td>
</tr>
<tr>
<td><code>own</code></td>
<td>a module (or unit) of 3 kB or more, minified: its own chunk</td>
</tr>
<tr>
<td><code>merged</code></td>
<td>under 3 kB: merged into its most common requester among the modules of the <em>same</em> route set</td>
</tr>
<tr>
<td><code>route-set</code></td>
<td>under 3 kB with no requester of its set: one chunk per route set</td>
</tr>
</tbody>
</table></div>
<p>A module the entry loads is loaded on every route, so it counts once (with the entry). So does
what a layout loads, for the pages under it: a page is never shown without its layouts, so a module
a layout holds is of the layout's set whichever of its pages use it too — one chunk, not one for
each group of pages that happens to share it. And a layout around every route of the table is
loaded whatever the route, as the entry is: what it holds goes with the entry's (its <code>@qatjs/*</code>
modules into the one <code>qat</code> chunk). The route table says which pages are under which layouts; a
page that something else imports as well (<code>lazy()</code>) is not assumed to come with its layout, and a
build with server-rendered routes does not use the rule (a resumed page loads its handlers alone).
Merging
never adds a module to a route that does not need it (only requesters with the same set qualify),
modules of one import cycle stay together, and no merge creates a cycle between chunks. The result
is checked: the build compares Rolldown's chunks with the plan, and the shop's and the scale app's
Playwright suites check every route against the network — each opened directly loads exactly its
set, nothing else, every chunk of it preloaded, none fetched twice.</p>
<h2 id="content-addressing">Content addressing</h2>
<p>Chunks import each other by stable names (<code>import &quot;./tabs.js&quot;</code>), and index.html's import map maps
each stable URL to the file named by the hash of that chunk's bytes:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>HTML</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-html"><span class="l"><span class="hljs-tag">&lt;<span class="hljs-name">script</span> <span class="hljs-attr">type</span>=<span class="hljs-string">"importmap"</span>&gt;</span><span class="language-javascript">{<span class="hljs-string">"imports"</span>:{<span class="hljs-string">"/assets/tabs.js"</span>:<span class="hljs-string">"/assets/tabs-Ab3dE9xY.js"</span>,…},<span class="hljs-string">"integrity"</span>:{…}}</span><span class="hljs-tag">&lt;/<span class="hljs-name">script</span>&gt;</span></span></code></pre></div>
<p>A chunk's bytes therefore never contain another chunk's hash: a change to one module re-addresses
the one chunk that holds it, its importers keep their names, and a returning visitor downloads that
chunk again and nothing else (the scale app: 0.11 % of its JavaScript after editing a leaf
component, against 99.4 % before — <a href="/scale#compress">scale</a>). When a route's page is imported,
its whole set is preloaded at once: <code>import(&quot;./p1.js&quot;)</code> is compiled to
<code>__qatP([0,3],()=&gt;import(&quot;./p1.js&quot;))</code>, which adds a <code>&lt;link rel=&quot;modulepreload&quot;&gt;</code> (with the file's
integrity) for each chunk of the set not loaded yet. A federated app keeps hashed file names in its
chunks' imports (its import map is built at boot, and a remote's chunks load from another origin).</p>
<h2 id="incremental-builds">Incremental builds</h2>
<p><code>compress</code> keeps a cache in <code>node_modules/.qat/compress/</code> (one file): each module's compile result
and the runtime facts read from it, keyed by its source and the compiler's version and build. A
second build compiles only the modules whose source changed, skips the scan pass when the app uses
the same runtime units as last time (it checks that after the build, and builds again if not),
and writes only the files whose bytes changed — unchanged chunks keep their names. What the build
no longer produces is removed from <code>dist/</code>.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress --no-cache</span></code></pre></div>
<p>is a full build (it writes the cache again).</p>
<p>The cache is safe to delete at any time, and a damaged one is ignored: the next build is a clean
one, with the same output (tested).</p>
<h2 id="the-report-and-the-regression-gate">The report and the regression gate</h2>
<p>Every build writes <code>dist/report.json</code> (<code>$schema: https://qat.dev/schema/report/v1.json</code>): per
route, its chunk set, its gzip size and budget, the runtime units its modules use (core trimming),
its dependencies (<code>name@version</code>), its i18n keys (literal <code>t('…')</code> calls of an imported <code>t</code>) and
the env names it reads; per chunk, its file, sizes and rule; per module, its chunk and rule.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress --compare dist/report.json --fail-on size,deps,budget</span>
<span class="l">qatjs compare dist/report.json dist/report.json --markdown</span></code></pre></div>
<p>After a build, <code>compress</code> prints what changed against <code>--compare</code> (by default the last build's
report): size deltas per route, the runtime units a change brings in (“this change brings <code>portal</code>
into 12 routes, +80 B each”), new dependencies, budgets crossed, i18n keys lost. <code>--fail-on</code> makes
the exit code 1 when a route grew (<code>size</code>), a dependency is new (<code>deps</code>) or a route is over its
budget (<code>budget</code>). <code>qatjs compare</code> diffs two existing reports (<code>--markdown</code> for a pull-request
comment). <code>node_modules/@qatjs/toolchain/templates/github/qat-report.yml</code> is a GitHub Action that builds a pull request's base and head and posts that
diff as one comment, updated on each push.</p>
<h2 id="deterministic-provable-output">Deterministic, provable output</h2>
<p>The same source and the same toolchain write the same bytes, in any directory and on Linux or
macOS: no timestamps, file and module order fixed, hashes made from content only, every path in
the output relative to the app (<code>scripts/ci/deterministic.mjs</code> builds an app twice in two fresh
directories and diffs; CI runs it on both systems and diffs them too).</p>
<p><code>dist/proof.json</code> (<code>$schema: https://qat.dev/schema/proof/v1.json</code>) records the source commit,
the toolchain and compiler versions, the lockfile's SHA-256 and every output file's hash:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs verify dist/proof.json</span></code></pre></div>
<p>checks every file of the build against the proof. With a project key (ed25519:
<code>openssl genpkey -algorithm ed25519 -out release.pem</code>, and its public half), <code>qatjs compress --sign release.pem</code> signs the proof and <code>qatjs verify dist/proof.json --key release.pub.pem</code> checks that
signature too.</p>
<p>A changed, added or missing file fails the check; with <code>--key</code>, so does a proof signed by another
key, or not signed.</p>
<h2 id="the-production-size-while-you-work">The production size while you work</h2>
<p><code>qatjs dev</code> shows, in a corner of the page, what the current route costs in production — “this
route: 13.9 kB in production, budget 15.0 kB, 10 chunks” — and <code>__qat.explain().production</code> has
the details (each chunk, its size and rule). It is computed from the compiler's module graph with
the same plan as <code>compress</code>, without bundling: the app's modules are compiled and measured as
<code>compress</code> would ship them, packages as the last <code>qatjs compress</code> shipped them. It updates after
each navigation and each hot update.</p>
<h2 id="streaming-output-deferred">Streaming output (deferred)</h2>
<p><code>compress --stream</code> (writing each route's chunks as soon as they are final, for adapters that
upload route by route) is not built. The adapter interface, <code>createHandler({ app, template, … })</code>,
serves a finished <code>dist/</code>; nothing consumes a partial one, and chunk names are only final once
every chunk is hashed. It waits for an adapter that uploads as it goes.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress --sourcemap</span>
<span class="l">qatjs compress --sourcemap hidden</span></code></pre></div>
<p>write source maps (<code>.map</code> next to each file, pointing at your <code>.qx</code> sources); <code>hidden</code> leaves the
<code>//# sourceMappingURL</code> comment out, for an error tracker that has the maps but users do not.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress --out build --mode staging</span></code></pre></div>
<p>builds into <code>build/</code> with <code>.env.staging</code>.</p>
<h2 id="serving-from-a-subdirectory---base">Serving from a subdirectory: <code>--base</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress --base /shop/</span></code></pre></div>
<p>builds an app served at <code>https://example.com/shop/</code>. The same setting can live in <code>package.json</code>,
as <code>&quot;qat&quot;: { &quot;base&quot;: &quot;/shop/&quot; }</code>; the flag wins. Everything the build writes is then under the base:</p>
<ul>
<li><strong>index.html</strong>: the entry script, its modulepreloads, the stylesheets, the import map (the
integrity of each lazy chunk), the federation boot's shared imports, and <code>src</code>/<code>href</code>s that name
a file of <code>public/</code> by its root-absolute URL (<code>/icon.svg</code> → <code>/shop/icon.svg</code>);</li>
<li><strong>CSS</strong>: <code>url(/…)</code> naming a file of <code>public/</code> (a <code>url()</code> relative to its own file — in a sheet
or in a component's <code>&lt;style&gt;</code> — names a file of the app: emitted into <code>assets/</code> under its
content's hash, like an image a module imports, with or without a base);</li>
<li><strong>the router</strong>: the route table is prefixed when compress compiles it. <code>/</code> matches <code>/shop/</code> (and
<code>/shop</code>), <code>to.products.list()</code> is <code>/shop/products</code>, and <code>redirect('/cart')</code> written in the
route table goes to <code>/shop/cart</code>, as does a guard's redirect (default: the base). The router
ships no base code. A path outside the base is the <code>'*'</code> route;</li>
<li><strong><code>--pwa</code></strong>: the worker is <code>/shop/sw.js</code> with the scope <code>/shop/</code>, and the manifest's <code>start_url</code>
and <code>scope</code> are the base;</li>
<li><strong>server-rendered routes</strong>: the server matches below the base, serves <code>dist/</code> there and
prerenders <code>'static'</code> pages at their URLs under it;</li>
<li><strong><code>import.meta.env.BASE_URL</code></strong>: the base (<code>/</code> in <code>qatjs dev</code> and without <code>--base</code>), for URLs
the build cannot see: <code>fetch(import.meta.env.BASE_URL + 'hours.json')</code>.</li>
</ul>
<p>Chunks already import each other by relative URLs, so they are the same with any base. What is not
rewritten is a path you write yourself in a component: <code>&lt;a href=&quot;/products&quot;&gt;</code>, <code>navigate('/done')</code>
or <code>fetch('/data.json')</code>. Use <code>to.*</code> for routes and <code>BASE_URL</code> for files, and <code>qatjs dev</code> (which
serves at <code>/</code>) and the build agree.</p>
<p><code>--base ./</code> writes relative URLs (<code>./assets/main-x.js</code>), for a page served from a directory whose
path is not known at build time, such as the official js-framework-benchmark, which serves each
app at <code>/frameworks/keyed/&lt;name&gt;/dist/</code>. The router then reads its prefix in the browser, from the
URL of the chunk that holds the route table. A relative page only works at its own directory: a
deep link such as <code>/shop/products/3</code> would load <code>./assets/…</code> from <code>/shop/products/</code>. An app with
routes uses an absolute base, and server-rendered routes require one.</p>
<p><code>qatjs preview</code> serves a build under its base (read from <code>dist/index.html</code>): <code>/</code> redirects to the
base, and anything else outside it is a 404.</p>
<h2 id="sets-of-modules-importmetaglob">Sets of modules: <code>import.meta.glob</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">const</span> pages = <span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-title function_">glob</span>(<span class="hljs-string">'./pages/*.qx'</span>)                                        <span class="hljs-comment">// lazy</span></span>
<span class="l"><span class="hljs-keyword">const</span> icons = <span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-title function_">glob</span>(<span class="hljs-string">'./icons/*.qx'</span>, { <span class="hljs-attr">eager</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">import</span>: <span class="hljs-string">'default'</span> })   <span class="hljs-comment">// eager</span></span>
<span class="l"><span class="hljs-keyword">const</span> posts = <span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-title function_">glob</span>(<span class="hljs-string">'./posts/*.md'</span>, { <span class="hljs-attr">query</span>: <span class="hljs-string">'?raw'</span>, <span class="hljs-attr">import</span>: <span class="hljs-string">'default'</span> }) <span class="hljs-comment">// text</span></span></code></pre></div>
<p>A pattern (relative to the file, or <code>/src/…</code> from the project; <code>**</code>, <code>{a,b}</code>, <code>!</code> to leave
files out, an array for several) becomes plain imports when the module is transformed, the same
in <code>qatjs dev</code> and <code>qatjs compress</code>:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>options</th>
<th>each value</th>
<th>in <code>dist/</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>none</td>
<td><code>() =&gt; import('./pages/a.qx')</code></td>
<td>a chunk per file, loaded when called</td>
</tr>
<tr>
<td><code>{ eager: true }</code></td>
<td>the module (a static import)</td>
<td>in the importer's chunk</td>
</tr>
<tr>
<td><code>{ import: 'default' }</code> (or any export)</td>
<td>that export, lazily or eagerly</td>
<td>as above</td>
</tr>
<tr>
<td><code>{ query: '?raw' }</code></td>
<td>the file's text (<code>{ default: text }</code>, or the text with <code>import: 'default'</code>)</td>
<td>inlined</td>
</tr>
</tbody>
</table></div>
<p>Keys are the patterns' own form, sorted. The arguments must be literals (<code>QX-GLOB</code> says where
otherwise). In <code>qatjs dev</code>, adding or removing a matching file re-runs the module that globs it.</p>
<p>The results are typed: <code>qatjs dev</code>, <code>qatjs check</code> and <code>qatjs compress</code> write <code>glob.d.ts</code> next to
<code>env.d.ts</code>, with the files each literal pattern matches, so <code>pages['./pages/a.qx']</code> is that
module's type and a key no file has is an error. An app that never calls <code>import.meta.glob</code> gets
no file.</p>
<h2 id="workers">Workers</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">const</span> worker = <span class="hljs-keyword">new</span> <span class="hljs-title class_">Worker</span>(<span class="hljs-keyword">new</span> <span class="hljs-title function_">URL</span>(<span class="hljs-string">'./workers/search.ts'</span>, <span class="hljs-keyword">import</span>.<span class="hljs-property">meta</span>.<span class="hljs-property">url</span>), { <span class="hljs-attr">type</span>: <span class="hljs-string">'module'</span> })</span></code></pre></div>
<p>is the one way to write a worker, the one the browser understands with no build at all.</p>
<ul>
<li><strong><code>qatjs dev</code></strong> serves the worker's modules marked <code>?worker</code>. A worker has no import map, so its
bare imports (<code>import { signal } from '@qatjs/core'</code>) are resolved on the server.</li>
<li><strong><code>qatjs compress</code></strong> builds each worker as its own entry: one file with everything it imports
(a worker is its own realm and shares no chunk with the page), minified, hashed
(<code>assets/search-&lt;hash&gt;.js</code>), and the URL in the importing chunk rewritten to it. Without
<code>{ type: 'module' }</code> it is a classic worker, built as an IIFE.</li>
<li><strong>SRI and CSP:</strong> <code>manifest.json</code> lists the worker with its format and sha384, which is also in
the import map's <code>integrity</code> (browsers take no <code>integrity</code> for a worker script), and <code>csp.json</code>
gets <code>worker-src 'self'</code>. <code>SharedWorker</code> works the same way.</li>
</ul>
<p>A worker started by a server-rendered route (in <code>mount</code>, which runs in the browser only) works the
same: the server renders the page, the resumed page starts the worker
(<a href="/server#the-server-target">server rendering</a>).</p>
<h2 id="server-rendered-routes">Server-rendered routes</h2>
<p>When a route's <code>page()</code> sets a <code>mode</code> other than <code>'client'</code>, <code>compress</code> also writes <code>dist/server/</code>:
<code>entry.mjs</code> (a <code>(request) =&gt; Promise&lt;Response&gt;</code> handler, and a server when run with
<code>node dist/server/entry.mjs</code>), the pages of <code>'static'</code> routes rendered at build, and their
<code>'static'</code> load values. The browser build resumes those pages instead of rendering them, and
<code>qatjs preview</code> serves the build through <code>entry.mjs</code>; <code>qatjs preview --target edge</code> serves an edge
adapter's build (<code>edge</code> or <code>edge-cloudflare</code>) through <code>dist/server/fetch.mjs</code> and names the
routes it leaves to the browser (<code>QX-EDGE-NO-ALS</code>, <code>QX-EDGE-NO-EVAL</code>, <a href="/server#edge">edge</a>). See <a href="/server">server rendering</a>.</p>
<h2 id="the-core-trimmed-to-the-app">The core, trimmed to the app</h2>
<p>The runtime core is a set of units — the <code>{for}</code> reconciler, <code>{if}</code>/<code>{switch}</code>, the delegated
event table, each binder, SVG templates, <code>transition:</code> leave hooks, <code>{try}</code> routing — and
<code>qatjs compress</code> ships only the ones your app uses. The compiled modules are standard ESM calling
the public runtime API, so a first pass reads every call (<code>.qx</code>, <code>.tsx</code>, plain <code>.js</code>/<code>.ts</code> and
packages alike) with the arguments that pick an algorithm: <code>on:</code>'s event type and modifiers, a
<code>{for}</code>'s <code>key</code> and index, an <code>&lt;svg&gt;</code> template, <code>render(…, { onError })</code>. The build then takes the
core from <code>qat/dist/units/</code> with the units it does not need folded away. Nothing is configured,
and nothing changes in the compiled code: an algorithm the app uses is the same code as in the
full core. Anything the reader cannot follow — <code>import * as q from '@qatjs/core'</code>, a runtime function
passed around as a value, an event type that is not a literal — keeps everything it could reach.
The <code>dom</code> renderer used directly keeps the unit of the method called (<code>dom.setStyle(…)</code>: <code>style</code>);
as a value, the units its methods belong to; a renderer made from it (<code>{ ...dom, … }</code>) none. A build
that resumes makes its renderer so: it is trimmed like any other.
<code>qatjs dev</code> always loads the full core.</p>
<p>A new app (<code>qatjs init</code>, then <code>qatjs compress</code>) ships 2.29 kB of core; the shop 3.75 kB; the full
core is 4.06 kB. <code>--analyze</code> lists every unit, kept or removed, and why — the syntax, file and line
that needed it (examples/shop, <code>qatjs compress examples/shop --analyze</code>):</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="13 lines">13 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">core units — core 3.75 kB gzip (the full core: 4.06 kB)</span>
<span class="l">  kept     core              every app: signals, effects, ownership, components, templates, \`{expr}\` content, render()</span>
<span class="l">  removed  svg               nothing uses an SVG template (\`&lt;svg&gt;\` root)</span>
<span class="l">  kept     attr              aria-label={…} at src/components/tabs.qx:48:28 (+86 more)</span>
<span class="l">  kept     class             class:selected at src/components/tabs.qx:66:7 (+2 more)</span>
<span class="l">  kept     events.delegated  on:click at src/components/likes.qx:23:15 (+19 more) — table: click, input, keydown</span>
<span class="l">  kept     events.direct     on:change at src/layouts/shell.qx:22:79 (+4 more)</span>
<span class="l">  kept     list              \`list\` used as a value at @qatjs/ui/components/virtual/virtual.ts:60:3 (+11 more)</span>
<span class="l">  removed  selector          nothing uses \`selector()\`</span>
<span class="l">  removed  transition        nothing uses \`transition:\`</span>
<span class="l">  removed  boundary          nothing uses \`{try}…{catch}\` or \`render(…, { onError })\`</span>
<span class="l">  removed  deep.collections  nothing uses deep \`state(new Map)\` / \`state(new Set)\`</span>
<span class="l">  …</span></code></pre></div>
<p>The same, as data, is <code>dist/core.json</code>. <code>qatjs compress --full-core</code> ships the whole core. In a
federation the shell's core serves its remotes too, so it keeps the union of every party's units
(each <code>qat.json</code> declares its <code>uses</code>): see <a href="/federation#core-trimming">federation</a>.</p>
<h2 id="security-sri-a-csp-the-audit">Security: SRI, a CSP, the audit</h2>
<p>Every build also writes:</p>
<ul>
<li><strong><code>integrity</code> (SRI)</strong> on each script, stylesheet and module preload <code>index.html</code> references
(sha384). The chunks loaded later, the lazy routes, are listed in an import map's <code>integrity</code>
section, so a changed file is refused wherever it comes from. A federated shell builds its
import map at boot, so there only the page's own references are covered.</li>
<li><strong><code>dist/csp.json</code></strong>: a strict Content-Security-Policy for this build — <code>'self'</code>, the hashes of
each inline script (the env bootstrap, the federation boot, the import map) and inline style
(the CSS the entry imports statically, when there is any), <code>object-src 'none'</code>, no <code>unsafe-inline</code>, no <code>unsafe-eval</code> — as
<code>policy</code>, ready for a header, and as <code>directives</code>. Filling <code>#qat-env</code> at deploy time changes no
hash: it is JSON, not script. For servers that send a nonce per response, <code>nonce.policy</code> uses
<code>__QAT_CSP_NONCE__</code>, which every inline script and style in <code>index.html</code> carries: replace it in
both. Add your API's origin to <code>connect-src</code>.</li>
<li><strong><code>dist/audit.json</code></strong>: every package in the bundle, its version, license and chunks.</li>
</ul>
<p>The shop's browser suite runs the build under its own <code>csp.json</code> policy with no violation, and
checks that a tampered chunk does not run.</p>
<h2 id="offline-and-installable---pwa">Offline and installable: <code>--pwa</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress --pwa</span></code></pre></div>
<p>adds three files to <code>dist/</code>, each built from what <code>compress</code> already knows. There is still no config:</p>
<ul>
<li>
<p><strong><code>sw.js</code></strong>, a service worker that knows your routes:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>request</th>
<th>strategy</th>
</tr>
</thead>
<tbody>
<tr>
<td>install</td>
<td>precaches the shell (<code>index.html</code>), the offline page, the manifest and its icons, and the entry route's set: every chunk and stylesheet <code>/</code> needs (the same files as its route budget)</td>
</tr>
<tr>
<td>a navigation</td>
<td>network first. Offline, a route whose whole set is cached (precached, or visited before) gets the shell and the router renders it; any other URL gets the offline page</td>
</tr>
<tr>
<td><code>/assets/…</code> (hashed)</td>
<td>cache first; a miss is fetched with the file's SRI hash, so the cache never keeps a file the page would refuse</td>
</tr>
<tr>
<td>a <code>load</code>'s GET</td>
<td>fresh within the load's <code>stale</code> from the cache (no request); after that, the network, with the cache as the offline answer. A response the server marks <code>cache-control: no-store</code> is never kept</td>
</tr>
<tr>
<td>anything else</td>
<td>not touched (POSTs, other origins, plain <code>fetch</code> outside a <code>load</code>)</td>
</tr>
</tbody>
</table></div>
<p><code>@qatjs/load</code> marks each request's <code>signal</code> with its <code>stale</code>. While the worker controls the page,
the page's <code>fetch</code> carries that value to the worker in an <code>x-qat-stale</code> header, and the worker
removes the header before the request leaves. A new build gets a new worker. The first worker
takes over at once. A later one waits until the pages of the old build are closed, so a running
page never loses its chunks. The cache of loads (<code>qat-data</code>) is the browser profile's, not a
user's: when someone signs out, <code>caches.delete('qat-data')</code>.</p>
</li>
<li>
<p><strong><code>app.webmanifest</code></strong>, from <code>index.html</code>: <code>&lt;title&gt;</code>, <code>&lt;meta name=&quot;description&quot;&gt;</code>,
<code>&lt;meta name=&quot;theme-color&quot;&gt;</code>, <code>&lt;meta name=&quot;application-name&quot;&gt;</code> (the short name), <code>&lt;html lang&gt;</code>,
and the <code>&lt;link rel=&quot;icon&quot;&gt;</code>s. If the page links its own manifest, that one is precached and
none is generated.</p>
</li>
<li>
<p><strong><code>offline.html</code></strong>: your own <code>offline.html</code> next to <code>index.html</code>, or a plain page with your
title and stylesheets.</p>
</li>
</ul>
<p><code>index.html</code> gains <code>&lt;link rel=&quot;manifest&quot;&gt;</code> and one inline script, which registers the worker.
Both go through the same steps as the rest of the page: the script gets its hash in <code>csp.json</code>
and the nonce placeholder, and every script and stylesheet keeps its SRI. The offline page has no
inline script or style, so the same policy covers it. Without <code>--pwa</code>, the build is byte for byte
what it was.</p>
<p>The worker also replays the queue of <a href="/form#offline-forms">offline forms</a> on Background Sync.</p>
<h2 id="route-budgets">Route budgets</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { page, router } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/products/:id'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/products/detail.qx'</span>, { <span class="hljs-attr">budget</span>: <span class="hljs-string">'30kb'</span> }),</span>
<span class="l">})</span></code></pre></div>
<p>A route's <code>budget</code> (gzip: <code>'30kb'</code>, <code>'1.5 kB'</code>, or bytes) is checked by <code>qatjs compress</code> against
the route's initial JavaScript. That covers the entry's chunks plus the route's layouts and page,
with everything they import statically: what the browser loads to show it. Over the budget, the
build fails, naming the route, the sizes and the files. <code>--analyze</code> shows every route:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">route                          initial JS   budget</span>
<span class="l">/                                12.88 kB   —</span>
<span class="l">/products/:id                    13.88 kB   30.00 kB ok</span></code></pre></div>
<h3 id="build-and-field-side-by-side-qatjs-budget">Build and field side by side: <code>qatjs budget</code></h3>
<p><code>qatjs budget</code> puts each route's build numbers beside what visitors measured with
<a href="/vitals"><code>@qatjs/vitals</code></a>: p75 LCP, INP and CLS over a window.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress</span>
<span class="l">qatjs budget --endpoint vitals.ndjson --window 28d --fail-on both</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">route          build kB  limit  p75 LCP  p75 INP  p75 CLS  target                 status</span>
<span class="l">/                  8.37      —   1.81 s    96 ms     0.02  2.50 s · 200 ms · 0.1  ok</span>
<span class="l">/products/:id      9.10  30.00   2.90 s   120 ms     0.02  2.50 s · 200 ms · 0.1  over: LCP</span>
<span class="l">/checkout          7.00      —        —        —        —  2.50 s · 200 ms · 0.1  —</span>
<span class="l"></span>
<span class="l">field: 412 visits in the last 28 days from vitals.ndjson</span></code></pre></div>
<ul>
<li><strong>build kB</strong> is the route's initial chunk set, read from <code>dist/graph.json</code> (the route's <code>chunk</code>
edges, what those chunks import, and the entry's chunks), each chunk's size from
<code>dist/report.json</code>: the same set the budget above checks. <strong>limit</strong> is its <code>page(…, { budget })</code>.</li>
<li><strong>The field columns</strong> are the p75 of each metric over the window's rows for the route's pattern
that have that metric. <code>--endpoint</code> is a URL that answers <code>GET</code> with the stored rows (NDJSON or
a JSON array; <code>?since=&lt;ms&gt;</code> is added) — the endpoint in <a href="/vitals#an-endpoint-in-node">vitals.md</a>
does — or a local file of them (<code>vitals.ndjson</code>). <code>--window</code> takes <code>28d</code> (the default), <code>12h</code>,
<code>2w</code> or milliseconds.</li>
<li><strong>Without the flags</strong>, the endpoint and window are <code>package.json#qat.vitals = { endpoint, window }</code>
(<a href="/vitals#where-qatjs-budget-and-the-devtools-read-it-packagejsonqatvitals">vitals.md</a>): a path
such as <code>/vitals</code> (read from <code>qat.site</code>'s origin), a file, or a URL on the site's origin. Another
origin is the warning <code>QX-VITALS-FOREIGN-ENDPOINT</code> and is not read. <code>qatjs dev --devtools</code> reads
the same key for the Routes tab.</li>
<li><strong>target</strong> defaults to the &quot;good&quot; thresholds (LCP 2.5 s, INP 200 ms, CLS 0.1);
<code>--target LCP=2000,INP=150</code> changes any of them.</li>
<li><strong>Missing field data is <code>—</code> and never fails</strong>: no <code>--endpoint</code>, an endpoint that cannot be read
(a warning says why), a route nobody visited, a metric a browser did not report.</li>
<li><code>--fail-on build</code> exits 1 when a route is over its limit, <code>--fail-on field</code> when a p75 is over
its target, <code>--fail-on both</code> on either. Without it, <code>qatjs budget</code> only reports. A build it cannot
read (no <code>dist/graph.json</code>: run <code>qatjs compress</code> first) exits 2.</li>
<li><code>--json</code> prints the table (schema <code>budget</code> v1). The same object comes from <code>budgetTable()</code> in
<code>@qatjs/graph/budget</code>, which the devtools Routes panel calls with what it fetched:</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { budgetTable, budgetText } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/graph/budget'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> table = <span class="hljs-title function_">budgetTable</span>({ graph, report, rows, <span class="hljs-attr">window</span>: <span class="hljs-number">28</span> * <span class="hljs-number">86_400_000</span> })</span>
<span class="l"><span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-title function_">budgetText</span>(table))</span></code></pre></div>
<p><code>qatjs preview</code> serves <code>dist/</code> as it would be deployed: hashed files cached forever, a directory's
own <code>index.html</code> (a prerendered page: <code>dist/guide/index.html</code> for <code>/guide</code>), <code>index.html</code> for any
other path (the router takes it from there), gzip for text and <code>.wasm</code> when the browser accepts it,
and CORS headers (a federation remote's files load from other origins).</p>
<p><code>qatjs federate</code> is <code>qatjs compress</code> for an app with <code>qat.federate.js</code>: exposes as entries, the shared
packages built once, and <code>qat.json</code> — see <a href="/federation">federation</a>.</p>
<h2 id="deploying-keep-the-earlier-builds">Deploying: keep the earlier builds</h2>
<p>A deploy never breaks a session that is open. <code>qatjs compress</code> writes <code>dist/versions.json</code>: this
build, then the earlier builds, newest first, up to <code>package.json#qat.retain</code> (3). Their chunks
stay in <code>dist/assets/</code>, so a page opened on an earlier build still loads its own lazy chunks.
Deploy <code>dist/</code> as it is: what it lists, it holds.</p>
<p>Retention needs the last deploy's <code>dist/</code> to build into. A CI job that builds from an empty
directory keeps nothing, so restore the deployed <code>assets/</code> and <code>versions.json</code> first (from the
host, an artifact or a cache). <code>qatjs preview</code> says when no earlier build is kept, or when one it
lists lost chunks: <code>QX-DEPLOY-NO-RETENTION</code>.</p>
<p>The page can tell its user. With <code>@qatjs/core/version</code> imported, the build names itself in the page
(<code>&lt;meta name=&quot;qat-version&quot;&gt;</code>). At each navigation, and when the tab comes back, the page reads
<code>versions.json</code>; a newer build sets <code>outdated</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines">6 lines</span><a class="try" href="/play#src=Ly8gdXBkYXRlLWJhci5xeAppbXBvcnQgeyBvdXRkYXRlZCB9IGZyb20gJ0BxYXRqcy9jb3JlL3ZlcnNpb24nCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBVcGRhdGVCYXIoKSB7CiAgcmV0dXJuIDxkaXY-e2lmIChvdXRkYXRlZCgpKX08cCByb2xlPSJzdGF0dXMiPkEgbmV3IHZlcnNpb24gaXMgYXZhaWxhYmxlLiA8YSBocmVmPSIiPlJlbG9hZDwvYT48L3A-ey9pZn08L2Rpdj4KfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// update-bar.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { outdated } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/version'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">UpdateBar</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span>{if (outdated())}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"status"</span>&gt;</span>A new version is available. <span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">""</span>&gt;</span>Reload<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p>Nothing reloads by itself. A navigation to a path only the newer build has a route for loads that
build, as a full navigation. Every other navigation stays in the running build.</p>
<h3 id="switching-in-place-qatjscoreversionlive">Switching in place: <code>@qatjs/core/version/live</code></h3>
<p>With <code>import '@qatjs/core/version/live'</code>, or a store with <code>version:</code> (see
<a href="/state#a-state-that-changes-between-deploys-version-and-migrate">state.md</a>), the build is a
live build, and a newer deploy is switched into the open page in place when that is provably safe.
Each component sits behind a wrapper and each state is kept by name, as in <code>qatjs dev</code>'s HMR. The
build also writes, for each build it keeps, its changed chunks again under <code>assets/live/&lt;id&gt;/</code>, with
their imports pointing at the files themselves: the page's import map cannot change.</p>
<p>When <code>outdated</code> turns, the switch is decided from <code>versions.json</code>. It goes ahead only if:</p>
<ul>
<li>every running component in a changed module keeps its state: the same <code>state</code>, <code>derived</code>,
<code>load</code>, <code>form</code> and prop names, kinds and types;</li>
<li>the runtime and the route table are the same;</li>
<li>every <code>qatjs api</code> operation the page calls is in the newer build unchanged (an added one is fine);</li>
<li>every changed module is a component's or a store's.</li>
</ul>
<p>It waits for a quiet moment (no request in flight, no focused input, no running animation), then
imports the changed chunks and re-creates their mounted components, which keep their state. Changed
stores take the running state, migrated; a changed stylesheet's link moves to the newer file.</p>
<p>When a check fails, the page keeps its build, and its next navigation is a full one: that loads the
newer build, so a checkout open during a contract change places its order on the build it started
with. <code>__qat.explain('version')</code> says where the switch stands and why.</p>
<p>A page rendered on the server switches the same way. Its components claimed the server's HTML, and
a switch re-creates a changed one in place, like any other component. A re-created component's
<code>load</code> starts with the data the running one had: its function runs with an aborted signal, for what
it reads, and makes no request when it passes that signal on. One more check applies: each changed
module's markup (its templates) must be the same. A component still waiting to claim the server's
HTML, and the newer server's next pages, need the markup the page was rendered with. A changed
template keeps the running build, and the next navigation loads the newer one.</p>
<h2 id="settings-in-packagejsonqat">Settings in <code>package.json#qat</code></h2>
<p>There is no config file. Behaviour lives in code (<code>router</code>, <code>page</code>, <code>load</code>, <code>federate</code>), one-off
choices are flags, and the few project settings are keys of <code>package.json#qat</code>:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>key</th>
<th>what</th>
<th>read by</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>adapter</code></td>
<td><code>&quot;node&quot;</code> (default), <code>&quot;edge&quot;</code>, <code>&quot;edge-cloudflare&quot;</code> or <code>&quot;static&quot;</code>: the deploy target (<a href="/server">server.md</a>)</td>
<td><code>compress</code></td>
</tr>
<tr>
<td><code>api</code></td>
<td><code>{ source, out }</code>: the API contract the typed client was generated from, and where it is (<a href="/backend#a-typed-client-qatjs-api">backend.md</a>); written by <code>qatjs api</code></td>
<td><code>api</code>, <code>dev</code>, <code>compress</code>, <code>check</code></td>
</tr>
<tr>
<td><code>base</code></td>
<td>the subdirectory the app is served from (<code>&quot;/shop/&quot;</code>); <code>--base</code> wins</td>
<td><code>compress</code></td>
</tr>
<tr>
<td><code>plugins</code></td>
<td>Vite and Rollup plugins: a package or <code>./path</code>, with its options (<a href="/dev">dev.md</a>)</td>
<td><code>dev</code>, <code>compress</code></td>
</tr>
<tr>
<td><code>lint</code></td>
<td>rule levels (<code>{ &quot;a11y-name&quot;: &quot;off&quot; }</code>)</td>
<td><code>check</code>, <code>dev</code>, the editor</td>
</tr>
<tr>
<td><code>site</code></td>
<td>the site's URL (<code>&quot;https://shop.example/&quot;</code>): <code>sitemap.xml</code>, and the app's own origin; <code>--site</code> wins</td>
<td><code>compress --static</code>, <code>budget</code>, <code>check</code></td>
</tr>
<tr>
<td><code>retain</code></td>
<td>how many earlier builds a deploy keeps, their chunks and their entries in <code>versions.json</code> (3; <code>0</code> keeps none)</td>
<td><code>compress</code></td>
</tr>
<tr>
<td><code>vitals</code></td>
<td><code>{ endpoint, window }</code>: where the field vitals rows are (<a href="/vitals#where-qatjs-budget-and-the-devtools-read-it-packagejsonqatvitals">vitals.md</a>); the app's own server only (<code>QX-VITALS-FOREIGN-ENDPOINT</code>); <code>--endpoint</code>/<code>--window</code> win</td>
<td><code>budget</code>, <code>dev --devtools</code>, <code>check</code></td>
</tr>
</tbody>
</table></div>
<h2 id="machine-readable-files">Machine-readable files</h2>
<p>Every JSON file and <code>--json</code> output Qat writes starts with its schema and version:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span> <span class="hljs-attr">"$schema"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"https://qat.dev/schema/csp/v1.json"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"version"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"policy"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"default-src 'self'; …"</span> <span class="hljs-punctuation">}</span></span></code></pre></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>File or output</th>
<th>Written by</th>
<th>Schema</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>qat.json</code></td>
<td><code>qatjs federate</code>, <code>qatjs dev</code></td>
<td><code>qat</code></td>
</tr>
<tr>
<td><code>dist/env.json</code>, <code>csp.json</code>, <code>audit.json</code>, <code>core.json</code>, <code>manifest.json</code></td>
<td><code>qatjs compress</code></td>
<td><code>env</code>, <code>csp</code>, <code>audit</code>, <code>core</code>, <code>manifest</code></td>
</tr>
<tr>
<td><code>dist/report.json</code>, <code>dist/proof.json</code></td>
<td><code>qatjs compress</code></td>
<td><code>report</code>, <code>proof</code></td>
</tr>
<tr>
<td><code>dist/server/routes.json</code>, <code>dist/server/cache.json</code></td>
<td><code>qatjs compress</code> (server routes)</td>
<td><code>routes</code>, <code>cache</code></td>
</tr>
<tr>
<td><code>dist/static.json</code></td>
<td><code>qatjs compress --static</code></td>
<td><code>static</code></td>
</tr>
<tr>
<td><code>dist/graph.json</code>, <code>dist/graph/**/*.json</code>, <code>.qat/graph.json</code></td>
<td><code>qatjs compress</code>, <code>qatjs dev</code> (<a href="/graph">graph.md</a>)</td>
<td><code>graph</code> (v2: the slices' index maps chunk → part)</td>
</tr>
<tr>
<td><code>GET /__qat/fragment</code></td>
<td>a federation remote's server</td>
<td><code>fragment</code></td>
</tr>
<tr>
<td><code>qatjs check --json</code>, <code>check --unused --json</code>, <code>explain --json</code>, <code>env --json</code></td>
<td>the CLI</td>
<td><code>check</code>, <code>unused</code>, <code>explain</code>, <code>variables</code></td>
</tr>
<tr>
<td><code>qatjs migrate --config … --json</code></td>
<td>the CLI</td>
<td><code>migrate-config</code></td>
</tr>
<tr>
<td><code>qatjs budget --json</code>, <code>budgetTable()</code></td>
<td>the CLI, <code>@qatjs/graph/budget</code></td>
<td><code>budget</code></td>
</tr>
<tr>
<td><code>upgrade-ledger.json</code> (in <code>@qatjs/toolchain</code>)</td>
<td>each release that changes an API; read by <code>qatjs upgrade</code></td>
<td><code>upgrade-ledger</code></td>
</tr>
<tr>
<td><code>dist/custom-elements.json</code> (<code>--lib</code>)</td>
<td><code>qatjs compress --lib</code></td>
<td>the standard <a href="https://github.com/webcomponents/custom-elements-manifest" rel="noopener">Custom Elements Manifest</a> (its own <code>$schema</code> and <code>schemaVersion</code>)</td>
</tr>
<tr>
<td>the <code>@qatjs/vitals</code> beacon</td>
<td>the browser</td>
<td><code>vitals</code></td>
</tr>
</tbody>
</table></div>
<p>The schemas ship in <code>@qatjs/schemas</code> (<code>@qatjs/schemas/schemas/&lt;name&gt;/v&lt;n&gt;.json</code>). Read a file through
<code>readManifest</code>: it takes any version ever written, including the unversioned files from before
schemas (v0), and returns the current shape, validated. A file from a newer Qat is refused.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { readManifest, validate } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/schemas'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> remote = <span class="hljs-title function_">readManifest</span>(<span class="hljs-keyword">await</span> (<span class="hljs-keyword">await</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">'https://pay.example/qat.json'</span>)).<span class="hljs-title function_">json</span>(), <span class="hljs-string">'qat'</span>)</span>
<span class="l"><span class="hljs-title function_">validate</span>(<span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(<span class="hljs-title function_">readFileSync</span>(<span class="hljs-string">'dist/csp.json'</span>, <span class="hljs-string">'utf8'</span>))) <span class="hljs-comment">// [] when valid</span></span></code></pre></div>
<p><code>qatjs check --json</code> was a bare array until 0.9.0-rc.1. <code>--json=0</code> still prints that array until
0.10.0 (the first entry of the upgrade ledger); <code>readManifest(json, 'check')</code> reads both.</p>
<p><code>qat.json</code> and <code>proof.json</code> may be signed (ed25519): <code>qatjs federate --sign key.pem</code> adds a
<code>signature</code> over the file's canonical JSON. <code>qatjs verify dist/qat.json --key public.pem</code> checks
the schema and that signature. Make a key with <code>openssl genpkey -algorithm ed25519 -out key.pem</code>
and its public half with <code>openssl pkey -in key.pem -pubout -out public.pem</code>.</p>
<h2 id="audience-builds">Audience builds</h2>
<p>One app, a build per audience: a route that only some users may see can be left out of the
others' builds entirely, instead of being hidden behind a guard.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="11 lines">11 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// routes.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { layout, page, router } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/'</span>: <span class="hljs-title function_">layout</span>(<span class="hljs-string">'./layouts/shell.qx'</span>, {</span>
<span class="l">    <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/home.qx'</span>),</span>
<span class="l">    <span class="hljs-string">'/reports'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/reports.qx'</span>, { <span class="hljs-attr">audience</span>: [<span class="hljs-string">'officer'</span>, <span class="hljs-string">'admin'</span>] }),</span>
<span class="l">    <span class="hljs-string">'/admin'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/admin.qx'</span>, { <span class="hljs-attr">audience</span>: [<span class="hljs-string">'admin'</span>] }),</span>
<span class="l">  }),</span>
<span class="l">  <span class="hljs-string">'*'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/404.qx'</span>),</span>
<span class="l">})</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l"><span class="hljs-built_in">cd</span> ../bundle-cases</span>
<span class="l">qatjs compress --audience officer --audience admin</span></code></pre></div>
<p>writes <code>dist/officer/</code> and <code>dist/admin/</code>, one build each (the example is
<code>examples/bundle-cases</code>):</p>
<ul>
<li><strong>Absent, not hidden.</strong> A page whose <code>audience</code> does not name the build's audience is cut from
the route table before anything is compiled. Nothing only it reaches is ever imported: its
components, stores, styles and <code>t()</code> keys, its path and its <code>to</code> helper, and the runtime units
only it used (core trimming reads the same graph). In <code>dist/officer/</code> above, a grep for anything
of <code>/admin</code> (or for the name <code>admin</code>) finds nothing; the <code>audience</code> lists themselves are dropped
from every build. A page without <code>audience</code> is in every build; a layout goes when all its pages
do. <code>audience</code> is read at build time: write it as a list of string literals on <code>page()</code>
(<code>QX-AUDIENCE-VALUE</code> otherwise).</li>
<li><strong>Links are checked.</strong> A link (<code>&lt;a href&gt;</code>, <code>navigate()</code>, <code>to.…()</code>) from code a build ships to a
route that build does not have is <code>QX-AUDIENCE-LINK</code>: it fails <code>qatjs compress --audience</code> for
that build, and <code>qatjs check</code> reports it for every audience the tables name, at the link. Show the
link from code only that route's audience reaches (the admin layout, not the shell), or add the
audience to the route. It is suppressed like a lint (<code>// qat-ignore QX-AUDIENCE-LINK</code>).</li>
<li><strong>Each build is complete:</strong> its own <code>index.html</code> with SRI, <code>csp.json</code>, <code>audit.json</code> (only the
packages that build ships) and <code>audience.json</code>: the routes it has and how many were removed.</li>
<li><code>--audience</code> names one of the audiences the tables name; anything else is an error listing
them. Without <code>--audience</code>, <code>qatjs compress</code> builds every route, as before.</li>
</ul>
<p>Only <code>page(…, { audience })</code> removes code from a build. <code>can()</code> of
<a href="/backend#permissions-qatjspolicy"><code>@qatjs/policy</code></a> decides in the browser what a user sees; it
removes nothing, so a route every audience's table lists ships to every audience.</p>
<h2 id="locale-split-messages">Locale-split messages</h2>
<p>With a <code>locales/</code> folder at the app root (<code>locales/en.json</code>, <code>locales/az.json</code>, … flat keys or
nested objects), <code>qatjs compress</code> splits the dictionaries by chunk instead of shipping one per
locale. Every call of an imported <code>t</code> with a literal key (<code>t('cart.title')</code>) is a request for
that key; a template key takes its static prefix (<code>t(\`nav.\${k}\`)</code> asks for every <code>nav.*</code>
key); any other argument asks for every key, and that chunk gets the whole dictionary
(<code>i18n.json</code> says why).</p>
<ul>
<li>Each chunk that asks for keys gets one file per locale, <code>assets/i18n/&lt;chunk&gt;.&lt;locale&gt;-&lt;hash&gt;.json</code>
(<code>{ &quot;$schema&quot;, &quot;version&quot;: 1, &quot;locale&quot;, &quot;messages&quot; }</code>) with only its keys, and registers them
first thing when it runs:
<code>await (globalThis.__qat_i18n ||= []).push([import.meta.url, { en: [url, integrity], … }])</code>.</li>
<li>A helper (<a href="/backend#messages-qatjscorei18n"><code>@qatjs/core/i18n</code></a>, or your own on the same
protocol, as examples/bundle-cases/src/i18n.js) takes
the entries registered before it loaded, then answers each push with a fetch of the active
locale's file (with its SRI hash), so a route's chunk runs once its messages are in. A locale
change fetches that locale's file of every chunk loaded so far, and nothing more. In <code>qatjs dev</code>
there are no chunks: the helper reads <code>locales/&lt;locale&gt;.json</code> whole.</li>
<li><code>dist/i18n.json</code> lists each chunk's files and, per route and locale, every file the route loads,
for a server that picks the locale from <code>Accept-Language</code> and preloads them; and the keys a
locale lacks. The example's Playwright suite checks that a route fetches only its own files for
the active locale and that a switch fetches the others.</li>
</ul>
<h2 id="semantic-shaking-qatshakejson">Semantic shaking: <code>qat.shake.json</code></h2>
<p>Tree shaking removes unused exports. A library can go further — drop the features its callers
never select — when it declares how in a <code>qat.shake.json</code> next to its <code>package.json</code>. The compiler
tells <code>qatjs compress</code> which functions of which packages are called, with which constant arguments;
nothing is guessed about a package without the file.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs compress</span></code></pre></div>
<p>With the example's date formatter (<code>vendor/tiny-date</code>), an app that only calls
<code>format(d, 'yyyy-MM-dd')</code> ships none of its month and day names, and one that also calls
<code>format(d, 'd MMMM yyyy', 'az')</code> ships the English and Azerbaijani names, not the German ones.
<code>dist/shake.json</code> lists every flag, kept or dropped, with the calls that decided it. The
library's side:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="14 lines">14 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span></span>
<span class="l">  <span class="hljs-attr">"$schema"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"https://qat.dev/schema/shake/v1.json"</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"version"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"flags"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span></span>
<span class="l">    <span class="hljs-attr">"__TINY_DATE_NAMES__"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"month and day names (MMMM, MMM, EEEE, EEE)"</span><span class="hljs-punctuation">,</span></span>
<span class="l">    <span class="hljs-attr">"__TINY_DATE_AZ__"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"the az names"</span></span>
<span class="l">  <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"calls"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span></span>
<span class="l">    <span class="hljs-attr">"format"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span></span>
<span class="l">      <span class="hljs-punctuation">{</span> <span class="hljs-attr">"arg"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"match"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"MMM|EEE"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"keep"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">"__TINY_DATE_NAMES__"</span><span class="hljs-punctuation">]</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span></span>
<span class="l">      <span class="hljs-punctuation">{</span> <span class="hljs-attr">"arg"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">2</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"equals"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"az"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"keep"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">"__TINY_DATE_AZ__"</span><span class="hljs-punctuation">]</span> <span class="hljs-punctuation">}</span></span>
<span class="l">    <span class="hljs-punctuation">]</span></span>
<span class="l">  <span class="hljs-punctuation">}</span></span>
<span class="l"><span class="hljs-punctuation">}</span></span></code></pre></div>
<ul>
<li><strong><code>flags</code></strong> are identifiers the library's own modules read as booleans, written to run unbuilt
too: <code>const AZ = typeof __TINY_DATE_AZ__ === 'undefined' || __TINY_DATE_AZ__</code>. In the library's
files (only there), <code>compress</code> replaces each with <code>true</code> or <code>false</code>, and the minifier removes
what a <code>false</code> gates, its imports included.</li>
<li><strong><code>calls</code></strong> describe the exports of the package's main entry. A rule keeps its flags when the
export is called and argument <code>arg</code> (0-based) is not a constant, or is a constant that <code>equals</code>
(a string or a list) or <code>match</code>es (a regular expression); a rule without <code>arg</code> keeps them
whenever the export is called. A missing argument is <code>undefined</code>, which selects nothing.</li>
<li><strong>What the reader cannot follow keeps everything it could reach:</strong> the export passed as a value
(<code>dates.map(format)</code>), a spread call, the namespace used as an object, a re-export, <code>require()</code>
or <code>import()</code> of the package, an import of a subpath.</li>
<li>An invalid file is an error naming it; a package without one is left as it is.</li>
</ul>
<p>No first-party package ships a <code>qat.shake.json</code>: <code>@qatjs/core/i18n</code> carries no rules per locale (plural and
number rules are the browser's <code>Intl</code>; its dictionaries are split by chunk,
<a href="#locale-split-messages">above</a>), and <code>@qatjs/ui</code> is copied into
the app (<code>qatjs add</code>), so its components are the app's own code, which the minifier already
shakes.</p>
<h2 id="libraries---lib">Libraries: <code>--lib</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l"><span class="hljs-built_in">cd</span> ../lib-elements</span>
<span class="l">qatjs compress --lib</span>
<span class="l"><span class="hljs-built_in">cd</span> ../shop</span></code></pre></div>
<p>builds a package of components for other apps, from <code>src/index.ts</code> (or <code>.js</code>):</p>
<ul>
<li><strong><code>dist/index.js</code></strong>: ESM, with the package's <code>dependencies</code> and <code>peerDependencies</code> left as
imports (<code>qat</code> is the app's), source maps, and each component's <code>&lt;style&gt;</code> registering itself:
there is no stylesheet to link.</li>
<li><strong><code>dist/index.d.ts</code></strong>: the declarations of every source (<code>dist/types/</code>), components typed with
their props and events.</li>
<li><strong><code>dist/custom-elements.json</code></strong>: the standard Custom Elements Manifest, one entry per
<code>define('tag', Component)</code> call: the attributes and properties from the component's props (types,
defaults and doc comments from its signature; an array or object prop is a property only), and
the events from its <code>emits&lt;…&gt;()</code>, each a <code>CustomEvent</code> with its detail type. Editors, Storybook
and documentation tools read it.</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="7 lines">7 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-comment">// counter.qx</span></span>
<span class="l"><span class="hljs-comment">/** A counter that starts at \`count\` and moves by \`step\`. */</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Counter</span>(<span class="hljs-params">{ count = <span class="hljs-number">0</span>, step = <span class="hljs-number">1</span> }: { count?: <span class="hljs-built_in">number</span>; step?: <span class="hljs-built_in">number</span> }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> emit = emits&lt;{ <span class="hljs-attr">change</span>: [<span class="hljs-attr">value</span>: <span class="hljs-built_in">number</span>] }&gt;()</span>
<span class="l">  …</span>
<span class="l">}</span>
<span class="l"><span class="hljs-title function_">define</span>(<span class="hljs-string">'qat-counter'</span>, <span class="hljs-title class_">Counter</span>)</span></code></pre></div>
<p>Any app then uses the elements: in React 19, <code>&lt;qat-counter count={n} onchange={(e) =&gt; setN(e.detail)} /&gt;</code>
sets the props as properties and listens to the event (examples/lib-react uses
examples/lib-elements this way, with a Playwright test). Point <code>package.json</code> at the outputs:
<code>&quot;exports&quot;: { &quot;.&quot;: { &quot;types&quot;: &quot;./dist/index.d.ts&quot;, &quot;default&quot;: &quot;./dist/index.js&quot; } }</code> and
<code>&quot;customElements&quot;: &quot;dist/custom-elements.json&quot;</code> (compress says when they are missing).</p>
`,toc:[{level:2,id:`on-first-render`,text:`On first render`},{level:2,id:`build-time-values-static`,text:`Build-time values: static()`},{level:2,id:`a-build-profile---profile`,text:`A build profile: --profile`},{level:2,id:`exact-route-sets`,text:`Exact route sets`},{level:2,id:`content-addressing`,text:`Content addressing`},{level:2,id:`incremental-builds`,text:`Incremental builds`},{level:2,id:`the-report-and-the-regression-gate`,text:`The report and the regression gate`},{level:2,id:`deterministic-provable-output`,text:`Deterministic, provable output`},{level:2,id:`the-production-size-while-you-work`,text:`The production size while you work`},{level:2,id:`streaming-output-deferred`,text:`Streaming output (deferred)`},{level:2,id:`serving-from-a-subdirectory---base`,text:`Serving from a subdirectory: --base`},{level:2,id:`sets-of-modules-importmetaglob`,text:`Sets of modules: import.meta.glob`},{level:2,id:`workers`,text:`Workers`},{level:2,id:`server-rendered-routes`,text:`Server-rendered routes`},{level:2,id:`the-core-trimmed-to-the-app`,text:`The core, trimmed to the app`},{level:2,id:`security-sri-a-csp-the-audit`,text:`Security: SRI, a CSP, the audit`},{level:2,id:`offline-and-installable---pwa`,text:`Offline and installable: --pwa`},{level:2,id:`route-budgets`,text:`Route budgets`},{level:3,id:`build-and-field-side-by-side-qatjs-budget`,text:`Build and field side by side: qatjs budget`},{level:2,id:`deploying-keep-the-earlier-builds`,text:`Deploying: keep the earlier builds`},{level:3,id:`switching-in-place-qatjscoreversionlive`,text:`Switching in place: @qatjs/core/version/live`},{level:2,id:`settings-in-packagejsonqat`,text:`Settings in package.json#qat`},{level:2,id:`machine-readable-files`,text:`Machine-readable files`},{level:2,id:`audience-builds`,text:`Audience builds`},{level:2,id:`locale-split-messages`,text:`Locale-split messages`},{level:2,id:`semantic-shaking-qatshakejson`,text:`Semantic shaking: qat.shake.json`},{level:2,id:`libraries---lib`,text:`Libraries: --lib`}]};export{e as default};
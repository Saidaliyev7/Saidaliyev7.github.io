var e={slug:`scale`,title:`Scale`,description:`Measured on a generated app of 104,495 lines in 1,310 files: 1,000 routes, 300 components (a tree: every page renders the header, the root of all 300), one…`,html:`<h1 id="scale">Scale</h1>
<p>Measured on a generated app of <strong>104,495 lines in 1,310 files</strong>: 1,000 routes, 300 components (a
tree: every page renders the header, the root of all 300), one store. The generator and the
scripts are in <code>benchmarks/scale</code>; numbers from an 11-core Apple Silicon laptop, Node 22.</p>
<p>The table is one run, of 2026-10-20 (<code>benchmarks/scale/results/phase-5.json</code> and
<code>phase-5-vscode.json</code>), not repeated since. The sections below were measured later, each with its
file: a clean <code>compress</code> is 3.00 s there, not 2.8 s.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>Measured (median)</th>
<th>Target</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>qatjs dev</code> cold start (server ready)</td>
<td><strong>12 ms</strong> (53 ms including Node's own start)</td>
<td>&lt; 300 ms</td>
</tr>
<tr>
<td>HMR, a leaf component</td>
<td><strong>18 ms</strong> (9–21)</td>
<td>&lt; 50 ms</td>
</tr>
<tr>
<td>HMR, the shared header (re-creates its 300-component subtree)</td>
<td><strong>38 ms</strong> (31–44)</td>
<td>&lt; 50 ms</td>
</tr>
<tr>
<td><code>qatjs compress</code> (1,000 route chunks)</td>
<td><strong>2.8 s</strong></td>
<td>&lt; 5 s</td>
</tr>
<tr>
<td><code>qatjs check</code> (compiler + TypeScript)</td>
<td><strong>11.1 s</strong> (compiler checks alone: 2.3 s)</td>
<td>&lt; 15 s</td>
</tr>
<tr>
<td>completion in VS Code on a 2,045-line <code>.qx</code>, after an edit</td>
<td><strong>98 ms</strong> (p95 140 ms; first 68 ms)</td>
<td>&lt; 200 ms</td>
</tr>
</tbody>
</table></div>
<h2 id="the-first-page-in-dev">The first page in dev</h2>
<p>The first run measured the first page at 870 ms: it loads the header's 300-component subtree as about 300
separate modules, each compiled on its first request. Now (median of 5; &quot;in page&quot; is navigation
to the page's <code>&lt;h1&gt;</code> in the DOM, &quot;with driver&quot; adds Playwright's round trips, as in the first run):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>First page (<code>/p500</code>)</th>
<th>in page</th>
<th>with driver</th>
<th>target</th>
</tr>
</thead>
<tbody>
<tr>
<td>a later <code>qatjs dev</code> start (compiled components kept), HTTP/1.1</td>
<td><strong>182 ms</strong></td>
<td><strong>216 ms</strong></td>
<td>&lt; 300 ms</td>
</tr>
<tr>
<td>the same, HTTP/2 (<code>--https</code>)</td>
<td>189 ms</td>
<td>226 ms</td>
<td>&lt; 300 ms</td>
</tr>
<tr>
<td>the first start on a machine (<code>--force</code>: nothing kept), HTTP/1.1</td>
<td>385 ms</td>
<td>419 ms</td>
<td>&lt; 300 ms (missed)</td>
</tr>
<tr>
<td>the same, HTTP/2</td>
<td>368 ms</td>
<td>418 ms</td>
<td>&lt; 300 ms (missed)</td>
</tr>
</tbody>
</table></div>
<p>What changed, in the order of the remedy rule (D115):</p>
<ol>
<li><strong>The compiler, profiled:</strong> 41% of a component's compile was the generic AST walk rebuilding
every node's child list on each of a dozen passes. Child lists are now computed once per
compile, and the parser hands over its AST without a JSON round trip (oxc's raw transfer).
300 components: 539 → 315 ms.</li>
<li><strong>No waterfall:</strong> the page carries <code>modulepreload</code> hints for its route's whole module set, and
the server starts compiling all of them when the page is requested.</li>
<li><strong>A worker pool</strong> (4 workers for this app: past four, each compile slows down on this machine).</li>
<li><strong>Nothing compiled twice:</strong> compiled components are kept in <code>node_modules/.qat/transform</code>
across restarts.</li>
<li><strong>HTTP/2</strong> (<code>qatjs dev --https</code>): measured, it hardly matters on localhost once the server keeps
up.</li>
</ol>
<p>The first start on a fresh machine still misses the target: about 130 ms of compiling, 70 ms of
rendering 300 components, and the rest is module evaluation. That stays an open issue; dev is not
bundled.</p>
<h2 id="compress">Compress</h2>
<p>Measured with <code>benchmarks/scale/compress.mjs</code> (medians of 5 on the same laptop, while other builds
ran on it). The scale app ships 1,106 chunks: 1,000 pages, about 100 chunks of components (each
component under 3 kB is merged into its most common requester of the same route set, so the
300-component tree becomes subtrees of 3–8 kB), the runtime, the route table.</p>
<p><strong>What a returning visitor downloads again after one edit</strong> (gzip; every file whose name is new):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>edit</th>
<th>before (chunk-level hashes)</th>
<th>after (content addressing through the import map)</th>
</tr>
</thead>
<tbody>
<tr>
<td>a leaf component (<code>c299.qx</code>)</td>
<td>1,003 files, 1,250 kB = <strong>99.4 %</strong></td>
<td>1 file, 1.4 kB = <strong>0.11 %</strong></td>
</tr>
<tr>
<td>the shared header (<code>c0.qx</code>, every page)</td>
<td>1,003 files, 1,250 kB = 99.4 %</td>
<td>1 file, 1.6 kB = 0.12 %</td>
</tr>
<tr>
<td>the store (<code>session.js</code>)</td>
<td>1,003 files, 1,251 kB = 99.4 %</td>
<td>1 file, 1.6 kB = 0.12 %</td>
</tr>
</tbody>
</table></div>
<p>Before, every chunk named its imports by their hashes, so one change re-addressed every importer up
to the entry. The price: index.html carries the import map (81 kB gzip instead of 61 kB; it is
the one file always downloaded), and all the JavaScript is 1,371 kB instead of 1,257 kB gzip
(+9 %: smaller chunks compress a little less well, and each dynamic import names its route's set).</p>
<p><strong>Incremental builds</strong> (the time <code>compress</code> reports; the process adds about 60 ms), before and
after the incremental cache (results/phase-8-a1.json; both measured in one session):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>build</th>
<th>before</th>
<th>after</th>
<th>target</th>
</tr>
</thead>
<tbody>
<tr>
<td>clean (<code>--no-cache</code>)</td>
<td>3.22 s (3.17 s when first measured)</td>
<td><strong>3.00 s</strong></td>
<td>not slower than 3.17 s + 5 % ✔</td>
</tr>
<tr>
<td>nothing changed</td>
<td>0.68 s</td>
<td><strong>0.39 s</strong></td>
<td>—</td>
</tr>
<tr>
<td>one leaf component changed (<code>c299.qx</code>)</td>
<td>0.76 s</td>
<td><strong>0.41 s</strong></td>
<td>≤ 0.5 s ✔</td>
</tr>
<tr>
<td>the shared header changed (<code>c0.qx</code>)</td>
<td>0.75 s</td>
<td>0.41 s</td>
<td></td>
</tr>
<tr>
<td>the store changed (<code>session.js</code>)</td>
<td>0.74 s</td>
<td>0.37 s</td>
<td></td>
</tr>
</tbody>
</table></div>
<p>After each of the three edits the incremental <code>dist/</code> is byte-identical to a clean build's in
another folder, all 2,218 files (<code>compress.mjs --only identity</code>; the shop's test does the same).</p>
<p>Where the time went, measured (a one-file build of 0.76 s): Rolldown's link, render and minify of
the 1,106 chunks was about 0.10 s; the JavaScript around it was most of the rest. What changed, all
of it algorithm, none of it Rust or a worker:</p>
<ul>
<li><strong>Sources are not read when they have not changed:</strong> each source's stat (size, mtime, ctime,
inode) is kept with its digest, and the compile result is found by the digest (Bazel's digest
cache does the same; a file changed in the last 2 s is read again). Opening a file costs 20–60 µs
here, a stat 3 µs.</li>
<li><strong>Fewer hook calls:</strong> Rolldown filters the glob, worker, <code>qat</code> and <code>@qatjs/resume</code> hooks; the facts
are read in the load hook; a module's size is found by its compile result's key, without its code.</li>
<li><strong>The chunk plan is reused</strong> while the modules' sizes move by less than its margin (the distance of
every size-dependent decision from flipping: 203 B on the scale app).</li>
<li><strong>The trim decision is remembered</strong> by the digests of the modules' facts, which are stored as text
and parsed only when asked.</li>
<li><strong>The cache is 16 files and cache.bin:</strong> a build writes only the ones it added to, and a build that
changed nothing writes nothing.</li>
<li><strong>Linear passes over the output:</strong> the import map's preload sets from bit-set closures (the route
table's 1,000 dynamic imports had sorted 100 names each), one union per distinct combination of
chunk facts in report.json, the commit read from <code>.git</code> without starting git, a folder's real path
once, one stat per written file, <code>report.json</code> copied to the cache instead of written twice.</li>
</ul>
<p>Not done, with numbers: linking only the changed chunk. Rolldown names a chunk's exports after
everything that imports it, so a link of a subgraph gives other bytes: page <code>p1</code>'s subgraph alone
(104 chunks, 21 ms) imports <code>qat.js</code> as <code>{_ as e,a as t,…}</code> where the full build has <code>{S as e,_ as t,…}</code>, and <code>qat.js</code> exports 23 names instead of 28. Rolldown's own <code>experimental.incrementalBuild</code>
lives in one process (watch mode), so it cannot serve a CLI build; even there a rebuild after one
edit took 173–230 ms against 106–117 ms for generating again.</p>
<p>What remains in a one-file build (0.41 s): Rolldown's scan and render, about 0.17 s; compiling the
edited component with a cold JIT, about 0.02 s; reading the cache, 0.03 s; importing Rolldown,
0.02 s; the rest under 0.03 s each.</p>
<h2 id="the-one-miss-and-why-there-is-no-rust-port">The one miss, and why there is no Rust port</h2>
<p><code>qatjs check</code> first measured <strong>22 s</strong>. A CPU profile put 70% of it in TypeScript's checker (relating
JSX attributes to each tag's attribute type), 14% in Qat's compiler, and I/O at noise level — so a
Rust compiler would not have moved it. Two fixes, both in TypeScript:</p>
<ul>
<li>each tag's attribute type is one flattened object type instead of an intersection of four
(about 17% of the checker's time on JSX-heavy files);</li>
<li>a project of more than 200 files is type-checked in worker threads, each with a program rooted
at its share of the files (TypeScript loads only what they import); the result is the same as a
serial check (tested).</li>
</ul>
<p><strong>Decision (DECISIONS D98):</strong> no Rust anywhere in the compiler for v1. Bundling already runs in
Rust (Rolldown); the compiler, <code>check</code>, the language server and the browser playground are
TypeScript. In one line: <em>Rust bundler, TypeScript compiler.</em> Rust stays reserved for a hot spot
that profiling attributes to the compiler itself, ported alone through napi.</p>
<h2 id="server-rendering-at-scale">Server rendering at scale</h2>
<p>The same app rendered on the server (<code>node generate.js --ssr</code>, <code>QAT_MODE=server|island qat compress</code>, <code>node measure-ssr.js</code>). Every page renders the header's 300-component tree (about
330 kB of HTML); <code>/big</code> adds 2,000 rows of route data, and <code>/big/fixed</code> is the remedy
<code>QX-RESUME-LARGE-SEED</code> suggests (100 rows of route data, the rest a <code>stream: 'deferred'</code> load).
<code>/big/async</code> is the same with the load resolving after a timer. <code>/r/…</code> are the same pages
with <code>resume: ['.search']</code>. Node 22, the same laptop; Chrome for resume (median of 3). The table
below is the first run; a later one follows it.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>server</th>
<th>island</th>
<th>target</th>
</tr>
</thead>
<tbody>
<tr>
<td>server render, typical route (300 routes, p50 / p95)</td>
<td>13.1 / <strong>26.4 ms</strong></td>
<td>11.8 / <strong>18.5 ms</strong></td>
<td>p95 &lt; 50 ms</td>
</tr>
<tr>
<td>server render, <code>/big</code> (p50 / p95)</td>
<td>34.1 / 63.7 ms</td>
<td>24.1 / 45.3 ms</td>
<td></td>
</tr>
<tr>
<td>resume, largest route (<code>/p500</code>), one pass, 1× CPU</td>
<td>64 ms</td>
<td>83 ms</td>
<td></td>
</tr>
<tr>
<td>resume, the same with <code>resume: ['.search']</code>: first pass, 1×</td>
<td><strong>19.5 ms</strong> (all resumed: 95 ms)</td>
<td><strong>17.9 ms</strong> (91 ms)</td>
<td>&lt; 100 ms</td>
</tr>
<tr>
<td>resume, <code>/big</code> one pass / <code>/r/big/fixed</code> first pass, 1×</td>
<td>94 / 25 ms</td>
<td>89 / 52 ms</td>
<td></td>
</tr>
<tr>
<td>first interactive element, 4× CPU: <code>/p500</code> one pass / prioritized</td>
<td>366 / <strong>177 ms</strong></td>
<td>363 / <strong>171 ms</strong></td>
<td></td>
</tr>
<tr>
<td>seeds, largest route by data: <code>/big</code> → <code>/big/fixed</code></td>
<td>200 kB → <strong>9.7 kB</strong> (190 kB streamed)</td>
<td>the same</td>
<td>≤ 50 kB</td>
</tr>
<tr>
<td>memory per request, node adapter, 100 concurrent</td>
<td>~1.1 MB (peak heap 213 MB, RSS 321 MB; 100 pages in 1.4 s)</td>
<td>~1.35 MB</td>
<td></td>
</tr>
</tbody>
</table></div>
<ul>
<li><strong>Met:</strong> p95 render (26 ms; island 19 ms); the largest route resumes its listed part in about
20 ms with prioritization; the seed of the largest route is 9.7 kB once the warning's remedy is
applied (<code>/big</code> reports <code>QX-RESUME-LARGE-SEED</code> — &quot;route data #1003 200 kB&quot;).</li>
<li><strong>At 4× CPU</strong> the prioritized first pass is 171–177 ms. The hot spot is not resume: the first
pass ends only after the route's modules have arrived and run — the page and the header's
300-component module graph — and that is most of it (the one-pass resume of all 300 components
adds about 190 ms on top). Splitting the header into a lazy chunk would be the remedy; not done.</li>
<li><strong>Corrected since:</strong> a load still pending when the pass ended but settled before the page is
written is a seed, not a streamed chunk. The server's DOM stays reactive until it is serialized,
so the HTML already shows its value (texts and blocks alike); streaming it made the browser start
on <code>loading</code>, against the markup it claims, and rebuild it. <code>/big/fixed</code>'s 190 kB rows settle
that early, so they are in its markup and in its seed (the figures above predate this); a load
that is still pending when the page is written streams as before.</li>
<li>Island mode runs the same components here (every one has state or handlers: none is pure), so it
only differs by noise and its markers.</li>
</ul>
<h3 id="seeds-with-data-that-arrives-later">Seeds with data that arrives later</h3>
<p><code>/big/fixed</code>'s deferred load reads rows from memory (<code>Promise.resolve</code>). It is resolved before the
page is written, so it is in the markup and in the seed, and <code>stream: 'deferred'</code> has nothing to
defer. <code>/big/async</code> serves the same rows through a loader that resolves after an <code>await</code> on a timer
(a real macrotask, as a database or network call would). That load is still pending when the page
is written, so it streams. <code>results/phase-8-ssr.json</code>, both modes, the same figures:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>route</th>
<th>seeds (<code>qat/state</code>)</th>
<th>streamed (<code>qat/data</code>)</th>
<th>HTML</th>
<th><code>QX-RESUME-LARGE-SEED</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>/big</code> (2,000 rows of route data)</td>
<td>200,323 B</td>
<td>0</td>
<td>943 kB</td>
<td>fires: &quot;route data #1003 200 kB&quot;</td>
</tr>
<tr>
<td><code>/big/fixed</code> (100 rows + a load resolved at render)</td>
<td>200,336 B</td>
<td>0</td>
<td>943 kB</td>
<td>fires: &quot;load #0 191 kB, route data #1004 9.5 kB&quot;</td>
</tr>
<tr>
<td><code>/big/async</code> (100 rows + a load pending at render)</td>
<td><strong>9,672 B</strong></td>
<td>190,661 B</td>
<td>614 kB</td>
<td>silent</td>
</tr>
</tbody>
</table></div>
<ul>
<li><strong>The target (≤ 50 kB) is met by <code>/big/async</code>: 9.7 kB.</strong> <code>/big/fixed</code> stays at 200 kB. That is a
documented limit: <em>a load that is already resolved at render time is seeded, not streamed.</em> The
warning adds that limit as a hint when a load is among the largest parts. <code>/big</code> gets no hint,
since route data is always a seed.</li>
<li><strong><code>QX-RESUME-STRUCTURE</code></strong> is silent for both routes, in server, island and static mode (checked
with <code>qatjs check</code> on the table with an explicit <code>mode</code>). It reports a <code>cache: 'user'</code> value the
server does not render deciding an <code>{if}</code>/<code>{switch}</code>. Both routes' loads have no <code>cache</code>, so the
server renders the <code>{if (more.loading)}</code> branch, as the seed or the stream then confirms. As a
control, the same <code>/big/async</code> with <code>cache: 'user', then: 'user'</code> makes it fire (&quot;<code>more</code>
(cache: 'user', then: 'user') decides the {if} at 19:12 … on the server route <code>/big/async</code>&quot;).</li>
<li>The rest of the run, for comparison with 7b (server / island): typical route p95 23.5 / 18.0 ms;
<code>/big/async</code> render p50 17.1 / 14.9 ms against 28.8 / 24.5 ms for <code>/big/fixed</code> (less HTML to
write); first pass at 1× for <code>/big/async</code> 109 ms against 147–160 ms for <code>/big/fixed</code> (a smaller
seed to parse, fewer rows to claim); <code>/r/p500</code> prioritized first pass at 4× 259 ms; memory per
request ~1.1 MB.</li>
</ul>
`,toc:[{level:2,id:`the-first-page-in-dev`,text:`The first page in dev`},{level:2,id:`compress`,text:`Compress`},{level:2,id:`the-one-miss-and-why-there-is-no-rust-port`,text:`The one miss, and why there is no Rust port`},{level:2,id:`server-rendering-at-scale`,text:`Server rendering at scale`},{level:3,id:`seeds-with-data-that-arrives-later`,text:`Seeds with data that arrives later`}]};export{e as default};
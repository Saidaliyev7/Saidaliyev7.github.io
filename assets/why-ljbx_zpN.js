var e={slug:`why`,title:`Why Qat`,description:`Measured numbers only. Each one names the file it comes from; rerun the command next to it to check it. Machine for every timing: an 11-core Apple Silicon…`,html:`<h1 id="why-qat">Why Qat</h1>
<p>Measured numbers only. Each one names the file it comes from; rerun the command next to it to
check it. Machine for every timing: an 11-core Apple Silicon laptop, Node 22 (docs/scale.md).</p>
<h2 id="size">Size</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>What</th>
<th>gzip</th>
<th>Budget</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>@qatjs/core</code>, the entry every component loads</td>
<td><strong>4.67 kB</strong></td>
<td>4.7 kB</td>
<td><code>pnpm size</code></td>
</tr>
<tr>
<td>the whole <code>@qatjs/core</code> package, all entry points</td>
<td>7.02 kB</td>
<td>7.1 kB</td>
<td><code>pnpm size</code></td>
</tr>
<tr>
<td><code>@qatjs/router</code></td>
<td>3.38 kB</td>
<td>3.4 kB</td>
<td><code>pnpm size</code></td>
</tr>
<tr>
<td><code>@qatjs/load</code> · <code>@qatjs/store</code> · <code>@qatjs/form</code> · <code>@qatjs/head</code></td>
<td>1.47 kB · 850 B · 1.53 kB · 397 B</td>
<td>1.5 · 1.5 · 3 kB · 400 B</td>
<td><code>pnpm size</code></td>
</tr>
<tr>
<td><code>@qatjs/federate</code></td>
<td>2.06 kB</td>
<td>2.1 kB</td>
<td><code>pnpm size</code></td>
</tr>
<tr>
<td><strong>all first-party runtime packages together</strong></td>
<td><strong>14.99 kB</strong></td>
<td>15 kB</td>
<td><code>pnpm size</code> (<code>scripts/size/first-party.js</code>)</td>
</tr>
<tr>
<td>a new app from <code>npm create qatjs</code>, built: initial JS</td>
<td>6.11 kB (its core trimmed to 2.72 kB)</td>
<td>—</td>
<td><code>qatjs init</code>, then <code>qatjs compress</code> (its <code>initial JS</code> line)</td>
</tr>
<tr>
<td>examples/shop, built: what the first route loads</td>
<td>12.97 kB</td>
<td>—</td>
<td><code>qatjs compress</code> in <code>examples/shop</code> (<code>initial JS</code>)</td>
</tr>
</tbody>
</table></div>
<p>Measured 2026-11-29. The budgets fail CI when exceeded (<code>pnpm size</code>). Comments, license headers
included, are stripped from what is measured, and a package's imports of other packages are
counted by a fixed short name, never by its length (<code>scripts/size/size.mjs</code>). An app ships less
than the core's full size: <code>qatjs compress</code> keeps the units of the core the app uses
(<a href="/compress">compress.md</a>).</p>
<h2 id="speed">Speed</h2>
<p>Qat's speed and memory are held by a gate, not by a claim: the js-framework-benchmark rows run in
CI against a reference implementation, and a row over its budget (1.05 for time, 1.10 for memory)
fails the build. The harness, its method and its results are in
<code>benchmarks/js-framework-benchmark</code>.</p>
<h2 id="dev-server-and-hmr">Dev server and HMR</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>What</th>
<th>Measured</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>qatjs dev</code> cold start, examples/shop</td>
<td>20 ms (server ready, median of five new processes) on a laptop; the CI runners' medians, 46–61 ms on Linux and 59–116 ms on Windows</td>
<td>docs/dev.md; <code>ci.budgets.json</code> (<code>gates.dev.cold-start.shop-ms</code>)</td>
</tr>
<tr>
<td><code>qatjs dev</code> cold start, a 104,495-line app (1,000 routes)</td>
<td>12 ms median (53 ms with Node's own start)</td>
<td>docs/scale.md; <code>benchmarks/scale/results/phase-5.json</code></td>
</tr>
<tr>
<td>first page in dev, that app, a later start</td>
<td>182 ms (216 ms with the test driver)</td>
<td>docs/scale.md</td>
</tr>
<tr>
<td>HMR, examples/shop, a component update, the server's part</td>
<td>1.4–2.6 ms (CI medians; write to DOM is not measured by a committed script)</td>
<td><code>ci.budgets.json</code> (<code>gates.dev.hmr-component.server-ms</code>)</td>
</tr>
<tr>
<td>HMR, that app, a leaf / the shared header (300 components)</td>
<td>18 ms / 38 ms median</td>
<td>docs/scale.md</td>
</tr>
<tr>
<td>HMR across federation, two hops</td>
<td>under 100 ms, each update</td>
<td><code>examples/federation/e2e/hmr.spec.js</code> (asserts it, and prints each timing)</td>
</tr>
</tbody>
</table></div>
<p>State is kept across a component swap; what each kind of edit keeps is the table in docs/dev.md.
The dev server does not bundle.</p>
<h2 id="qatjs-migrate"><code>qatjs migrate</code></h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>App</th>
<th>Constructs converted automatically</th>
<th>Left by hand</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>RealWorld &quot;Conduit&quot; (React 17, Redux Toolkit, react-router 5; 44 files, 2,423 lines), to <code>.tsx</code></td>
<td>293 of 299 (98%)</td>
<td>6</td>
<td>docs/migrate.md; <code>benchmarks/migrate/realworld-phase6-tsx.json</code></td>
</tr>
<tr>
<td>the same, to <code>.qx</code></td>
<td>293 of 300 (97.7%)</td>
<td>7</td>
<td>docs/migrate.md; <code>benchmarks/migrate/realworld-phase6-qx.json</code></td>
</tr>
<tr>
<td>the same, <code>--keep-unconverted</code></td>
<td>296 of 302 (98%), 1 file bridged as a React island</td>
<td>0 TODOs after 2 <code>--ai</code> proposals</td>
<td>docs/migrate.md</td>
</tr>
<tr>
<td>examples/migrate/react-checkout (11 files)</td>
<td>118 of 122 (97%)</td>
<td>4</td>
<td>docs/migrate.md</td>
</tr>
</tbody>
</table></div>
<p>Coverage counts every React construct met, including React left in the output and every compile
error of the output (docs/migrate.md, &quot;On an app we did not write&quot;).</p>
<h2 id="federation">Federation</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>What</th>
<th>Measured</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>@qatjs/federate</code> runtime</td>
<td>1.94 kB gzip of a 2 kB budget</td>
<td><code>pnpm size</code></td>
</tr>
<tr>
<td>build step a shell needs for a remote</td>
<td>0: manifests (<code>qat.json</code>) become one import map at boot</td>
<td>docs/federation.md</td>
</tr>
<tr>
<td>copies of <code>@qatjs/core</code> on a page with a shell and two Qat remotes</td>
<td>1</td>
<td><code>examples/federation/e2e/federation.spec.js</code> (&quot;singleton merge&quot;)</td>
</tr>
<tr>
<td>React remote shell side · Angular remote shell side</td>
<td>777 B · 777 B gzip</td>
<td><code>pnpm size</code></td>
</tr>
<tr>
<td>a remote with its own Angular (zoneless, one component)</td>
<td>about 37 kB gzip</td>
<td>docs/federation.md</td>
</tr>
</tbody>
</table></div>
<h2 id="qatjs-check"><code>qatjs check</code></h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Project</th>
<th>TypeScript 6</th>
<th>TypeScript 7</th>
<th>Source</th>
</tr>
</thead>
<tbody>
<tr>
<td>the 103,472-line app, 1,301 files, compiler + types</td>
<td>9.0 s</td>
<td>4.6 s</td>
<td><code>node benchmarks/scale/measure.js</code> (an earlier run; not run again since)</td>
</tr>
<tr>
<td>the same in the first run (TypeScript 6)</td>
<td>11.1 s (compiler checks alone: 2.3 s)</td>
<td>—</td>
<td>docs/scale.md</td>
</tr>
<tr>
<td>a new app from <code>npm create qatjs</code> (2 files)</td>
<td>1.0–1.4 s over 4 runs, with <code>npx</code> and Node's start</td>
<td>—</td>
<td><code>node scripts/release-verify.mjs</code> (the timestamps around <code>npx qatjs check</code>)</td>
</tr>
</tbody>
</table></div>
<p>Under TypeScript 6 and 7 the 100-file corpus gives the same file, line, column and code for every
diagnostic (<code>packages/language/test/ts7.test.ts</code>).</p>
<h2 id="scale">Scale</h2>
<p>On the generated 104,495-line app (<code>benchmarks/scale</code>; docs/scale.md):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>Measured</th>
<th>Target</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>qatjs dev</code> cold start</td>
<td>12 ms</td>
<td>&lt; 300 ms</td>
</tr>
<tr>
<td>HMR, leaf · shared header</td>
<td>18 ms · 38 ms</td>
<td>&lt; 50 ms</td>
</tr>
<tr>
<td><code>qatjs compress</code>, 1,000 route chunks</td>
<td>2.8 s</td>
<td>&lt; 5 s</td>
</tr>
<tr>
<td><code>qatjs compress</code>, 10,000 lines (100 routes)</td>
<td>0.35–0.5 s on a laptop (docs/compress.md); the CI runners' medians 1.09–1.20 s on Linux, 0.98–1.56 s on Windows (<code>ci.budgets.json</code>, <code>gates.compress.10k-loc.ms</code>), over the target</td>
<td>&lt; 1 s</td>
</tr>
<tr>
<td><code>qatjs check</code></td>
<td>11.1 s (TS 6, the first run); 9.0 s (TS 6) and 4.6 s (TS 7) since</td>
<td>&lt; 15 s</td>
</tr>
<tr>
<td>completion in VS Code, 2,045-line <code>.qx</code></td>
<td>98 ms median, p95 140 ms</td>
<td>&lt; 200 ms</td>
</tr>
<tr>
<td>first dev page, a later start · the first start on a machine</td>
<td>182 ms · 385 ms</td>
<td>&lt; 300 ms (the second missed)</td>
</tr>
</tbody>
</table></div>
`,toc:[{level:2,id:`size`,text:`Size`},{level:2,id:`speed`,text:`Speed`},{level:2,id:`dev-server-and-hmr`,text:`Dev server and HMR`},{level:2,id:`qatjs-migrate`,text:`qatjs migrate`},{level:2,id:`federation`,text:`Federation`},{level:2,id:`qatjs-check`,text:`qatjs check`},{level:2,id:`scale`,text:`Scale`}]};export{e as default};
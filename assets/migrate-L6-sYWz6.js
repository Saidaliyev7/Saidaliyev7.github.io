var e={slug:`migrate`,title:`Migrating from React: qatjs migrate`,description:`qatjs migrate <dir> rewrites a React app in place, with the React → Qat dictionary. The default target is standard .tsx — the smaller diff, and your tsc,…`,html:`<h1 id="migrating-from-react-qatjs-migrate">Migrating from React: <code>qatjs migrate</code></h1>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs migrate react-checkout --audit</span>
<span class="l">qatjs migrate react-checkout --dry</span>
<span class="l">qatjs migrate react-checkout</span>
<span class="l">qatjs migrate react-checkout --to qx</span></code></pre></div>
<p><code>qatjs migrate &lt;dir&gt;</code> rewrites a React app in place, with the <a href="#react--qat">React → Qat dictionary</a>.
The default target is standard <code>.tsx</code> — the smaller diff, and your <code>tsc</code>, Prettier and ESLint keep
working (<a href="/tsx">tsx.md</a>); <code>--to qx</code> goes all the way. <code>--dry</code> reports without writing; <code>--json</code>
prints the report as data.</p>
<p>What it cannot convert stays visible: a <code>// TODO:qat</code> line saying what to do, with the original
code in the comment. Every React construct it meets is counted, so you know how much was automatic.</p>
<h2 id="react--qat">React → Qat</h2>
<p>What each React construct becomes — the table <code>qatjs migrate</code> works from, and the one
<code>qatjs init</code> gives coding agents (<code>AGENTS.md</code>):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>React</th>
<th>Qat</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>useState</code></td>
<td><code>state</code> (<code>setX(v)</code> → <code>x = v</code>)</td>
</tr>
<tr>
<td><code>useMemo</code></td>
<td><code>derived</code></td>
</tr>
<tr>
<td><code>useCallback</code>, <code>memo</code>, <code>forwardRef</code></td>
<td>removed</td>
</tr>
<tr>
<td><code>useEffect(fn, [])</code> / <code>useLayoutEffect</code></td>
<td><code>mount</code></td>
</tr>
<tr>
<td><code>useEffect(fn, [a])</code></td>
<td><code>effect</code> or <code>watch(a, ...)</code></td>
</tr>
<tr>
<td><code>useRef</code></td>
<td><code>let x</code> + <code>ref={x}</code></td>
</tr>
<tr>
<td><code>useContext</code> / Provider</td>
<td><code>inject</code> / <code>provide</code></td>
</tr>
<tr>
<td><code>useReducer</code></td>
<td><code>store()</code> or plain function + <code>state</code></td>
</tr>
<tr>
<td>ErrorBoundary</td>
<td><code>{try}{catch}{/try}</code></td>
</tr>
<tr>
<td><code>Suspense</code> + <code>use()</code></td>
<td><code>load</code> + <code>{if (x.loading)}</code></td>
</tr>
<tr>
<td><code>useTransition</code></td>
<td><code>transition()</code> / <code>defer()</code></td>
</tr>
<tr>
<td><code>{a &amp;&amp; &lt;B/&gt;}</code>, <code>? :</code></td>
<td><code>{if}{else}{/if}</code></td>
</tr>
<tr>
<td><code>.map(... key)</code></td>
<td><code>{for}{/for}</code> + <code>key</code></td>
</tr>
<tr>
<td><code>className</code>, <code>htmlFor</code>, <code>onClick</code></td>
<td><code>class</code>, <code>for</code>, <code>on:click</code> (<code>onClick</code> is accepted on elements too)</td>
</tr>
<tr>
<td><code>value</code> + <code>onChange</code></td>
<td><code>bind:value</code></td>
</tr>
</tbody>
</table></div>
<h2 id="on-an-app-we-did-not-write">On an app we did not write</h2>
<p><code>qatjs migrate</code> was run on <a href="https://github.com/angelguzmaning/ts-redux-react-realworld-example-app" rel="noopener">ts-redux-react-realworld-example-app</a>
(the RealWorld &quot;Conduit&quot; app in React 17 + Redux Toolkit + react-router 5; MIT; commit <code>cb39756</code>):
44 source files, 2,423 lines, plus 18 test files (2,352 lines) that migrate leaves as they are.
Coverage counts every React construct, including what migrate does not know: a scan of its output
counts any React left (imports, <code>React.*</code> types, unconverted hooks, <code>className</code>/<code>onX</code> on elements,
undefined React components) and every compile error as left by hand.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>to <code>.tsx</code></th>
<th>to <code>.qx</code></th>
</tr>
</thead>
<tbody>
<tr>
<td>first run</td>
<td>245 of 281 converted (87%), <strong>36</strong> left</td>
<td>—</td>
</tr>
<tr>
<td>after the fixes below</td>
<td>291 of 303 (<strong>96%</strong>), <strong>12</strong> left</td>
<td>291 of 304 (96%), 13 left</td>
</tr>
<tr>
<td>with guard wrappers and <code>HashRouter</code></td>
<td>293 of 299 (<strong>98%</strong>), <strong>6</strong> left</td>
<td>293 of 300 (97.7%), 7 left</td>
</tr>
</tbody>
</table></div>
<p>(The totals grew because the fixed version recognizes constructs the first one did not count; the
number left by hand is the comparable figure. Each row is a file of <code>benchmarks/migrate/</code>:
<code>realworld-before.json</code>, <code>realworld-after-tsx.json</code> and <code>-qx.json</code>, <code>realworld-phase6-tsx.json</code> and
<code>-qx.json</code>.)</p>
<p>The ten construct types left after the first run, and what changed:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Left after the first run</th>
<th>Count</th>
<th>Now</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>React.FormEvent</code> type</td>
<td>7</td>
<td>DOM <code>Event</code></td>
</tr>
<tr>
<td><code>&lt;Route&gt;</code> (react-router 5)</td>
<td>6</td>
<td><code>routes.js</code>, pages by their named exports; <code>exact</code>-less paths get <code>/**</code></td>
</tr>
<tr>
<td><code>React.ChangeEvent</code> type</td>
<td>5</td>
<td><code>InputEvent &amp; { target: T; currentTarget: T }</code> (accepted by <code>on:input</code> and <code>on:change</code>)</td>
</tr>
<tr>
<td><code>&lt;Redirect&gt;</code></td>
<td>3</td>
<td>a <code>redirect()</code> route</td>
</tr>
<tr>
<td>compile error: <code>&lt;If&gt;</code> as a component's result</td>
<td>3</td>
<td>allowed — a block can be a component's result (the compiler accepts it)</td>
</tr>
<tr>
<td><code>.map(…)</code> that is not one element</td>
<td>3</td>
<td>statements before the return, conditional rows, nested maps, destructured items</td>
</tr>
<tr>
<td>compile error: <code>{...{ a, b }}</code> on an element</td>
<td>3</td>
<td>expanded into attributes</td>
</tr>
<tr>
<td><code>.map()</code> inside <code>&amp;&amp;</code></td>
<td>2</td>
<td><code>&lt;If&gt;</code> around <code>&lt;For&gt;</code></td>
</tr>
<tr>
<td><code>React.KeyboardEvent</code> type</td>
<td>1</td>
<td>DOM <code>KeyboardEvent</code></td>
</tr>
<tr>
<td><code>NavLink</code></td>
<td>1</td>
<td>still by hand (the active class)</td>
</tr>
</tbody>
</table></div>
<p>Also fixed on the way: a custom hook's parameters are accessors only where they are values (one
typed or called as a function is passed as is); destructuring a hook's result reads its signal
(<code>const { user } = useStore(…)</code> → <code>storeState().user</code>); a render that returns a computed
expression (<code>return article.match({ some: (a) =&gt; &lt;X /&gt; })</code>) or returns early becomes a function
result that re-runs with what it reads; <code>useLocation()</code>; names that collide with Qat's (<code>load</code>).
Three more: <strong>render props</strong> and <strong>children as a function</strong> are recognized
and counted, and a component that returns <code>children(value)</code> re-renders when the value changes
(tested in <code>examples/migrate/react-checkout</code>, <code>Orders.jsx</code>); <strong><code>--write-package</code></strong> rewrites
package.json from the audit.</p>
<p>Two more dictionary entries are mechanical:</p>
<ul>
<li><strong>Route guard wrappers</strong> (react-router 5): a component that renders <code>&lt;Route {...rest}&gt;{children}&lt;/Route&gt;</code>
with <code>{cond &amp;&amp; &lt;Redirect to=&quot;/x&quot; /&gt;}</code> becomes, at each use inside <code>&lt;Switch&gt;</code>,
<code>guard(() =&gt; !cond, page(…), { redirect: '/x' })</code> in routes.js, the use's props substituted
(<code>&lt;UserOnly logged={isLoggedIn()}&gt;</code> → <code>guard(() =&gt; isLoggedIn(), …)</code>, with the import); the
wrapper's definition goes. When the condition is the layout's own value (Conduit:
<code>userIsLogged</code>, computed in <code>App</code>), the guard is written with it and a <code>// TODO:qat</code> says to
read the same value there — a guard runs before any component.</li>
<li><strong><code>HashRouter</code></strong>: the wrapper goes, <code>/#/x</code> links become <code>/x</code>, and the entry sends old <code>/#/…</code> URLs
and bookmarks to their path (<code>history.replaceState</code>) before the first render.</li>
</ul>
<p>All the way, on the same app (one run, not repeated since; unlike the table above, its numbers have
no file in <code>benchmarks/migrate/</code>):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Step</th>
<th>Result</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>qatjs migrate --keep-unconverted</code></td>
<td>296 of 302 constructs converted (98%), <strong>1 file bridged</strong> (the header, a React 17 island), <code>tsconfig.json</code> set for Qat: the app runs at once (checked in Chrome with its API stubbed)</td>
</tr>
<tr>
<td><code>qatjs migrate --ai</code>, through <code>qatjs mcp</code></td>
<td>the 6 TODOs left (5 guard values, 1 <code>NavLink</code>) put to the agent: <strong>2 proposals</strong> (one answer wrote all five guards from the Redux store), both applied; no TODO and no island left; the guards redirect as before</td>
</tr>
<tr>
<td><code>qatjs check</code> afterwards</td>
<td>0 type errors in the migrated source (with <code>useUnknownInCatchVariables: false</code>, which migrate sets for a project written for TypeScript 4.3); the 18 test files are still React's and report theirs</td>
</tr>
</tbody>
</table></div>
<p>Left on this app after the first step: those five guards' value (one TODO each) and one <code>NavLink</code>; in <code>.qx</code> also one
component whose several roots have text between them (<code>.qx</code> roots are elements; <code>.tsx</code> handles it).</p>
<p><strong>A 32k-line app builds:</strong> HospitalRun's frontend at <code>c45aa100</code> (CRA 3, Redux,
react-query 2, <code>@hospitalrun/components</code>).</p>
<ul>
<li><code>qatjs migrate --write-package</code> converts 1,531 of 1,709 constructs (90%) in 0.8 s.</li>
<li><code>qatjs compress</code> builds it in 1.9 s: 137 chunks, 8.1 kB of initial JS.</li>
</ul>
<p>What it needed, done by migrate now:</p>
<ul>
<li><code>react</code>/<code>react-dom</code> stay while a React library is kept (its components run in islands, on
React 17's <code>render</code>);</li>
<li><code>react-redux</code> stays while the hand-left <code>useSelector</code>s import it;</li>
<li><code>process.env.REACT_APP_*</code> is <code>import.meta.env.PUBLIC_*</code>, and the one no <code>.env</code> defines is
written as <code>runtime</code>;</li>
<li><code>import * as x</code> and <code>import './x.css'</code> survive;</li>
<li>a context provider that returns its children is a component.</li>
</ul>
<p>What it needed by hand: the browser packages of the Node built-ins PouchDB imports (<code>events</code>,
<code>util</code>, <code>assert</code>, <code>stream-browserify</code>, <code>crypto-browserify</code>, <code>process</code>). CRA's webpack 4 put them
in; <code>qatjs compress</code> names each one (QX-COMPRESS-UNRESOLVED) and uses it once it is installed.</p>
<p>It does not start in the browser before its TODOs are done (184 constructs: <code>useHistory</code>,
<code>useSelector</code>, react-query 2's hooks): the root layout's <code>useSelector</code> stops it.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs migrate react-checkout --write-package --dry</span></code></pre></div>
<p>On the RealWorld app, <code>--write-package</code> removes <code>react</code>, <code>react-dom</code>, <code>react-redux</code>,
<code>react-router-dom</code>, <code>react-scripts</code>, <code>@types/react*</code> and <code>@testing-library/react</code>, adds <code>qat</code>,
<code>@qatjs/router</code>, <code>@qatjs/store</code>, <code>@qatjs/toolchain</code> and <code>@testing-library/dom</code>, keeps Redux Toolkit,
axios, ramda, date-fns and the rest, and moves <code>start</code>/<code>build</code> to <code>qatjs dev</code>/<code>qatjs compress</code>
(<code>react-scripts test</code> has no qat equivalent: it says so).</p>
<h2 id="what-is-left">What is left</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs migrate react-checkout --keep-unconverted</span></code></pre></div>
<ul>
<li><strong><code>--keep-unconverted</code></strong> makes the app run on day one.
<ul>
<li>A component file that still holds React, or a <code>// TODO:qat</code>, stays React. Its original is kept
as <code>&lt;name&gt;.react.tsx</code> and its migrated name mounts it as an island: <code>island()</code> from
<code>@qatjs/bridge-react/island</code>, with the app's own React (18+ with <code>createRoot</code>, 17 with <code>render</code>).</li>
<li>What the island imports that migrate changed (a hook, a component) comes along as React too,
as <code>.react</code> copies of the originals. What migrate left alone (a store, types, services) is
shared, so an island and the Qat pages read the same store.</li>
<li>Props and callbacks pass as they are; Qat children are not passed.</li>
<li>A guard whose value is still to write lets everyone in, with one console warning, instead of
failing.</li>
<li><code>--write-package</code> keeps React and the packages the islands import.</li>
<li>On the RealWorld app, the header (one <code>NavLink</code>) runs as React and everything else is Qat.</li>
</ul>
</li>
<li><strong><code>--ai</code></strong> puts each remaining <code>// TODO:qat</code> to the agent connected to <code>qatjs mcp</code>, through MCP
sampling.
<ul>
<li>What goes with it: the file, the React original, the React → Qat dictionary and the project's
<code>AGENTS.md</code>.</li>
<li>The proposal is shown as a diff and applied only when you answer yes (<code>--yes</code> applies without
asking); <code>qatjs check</code> runs at the end.</li>
<li><code>qatjs mcp</code> must be running for the project: open your agent there, connected as in
<a href="/dev#for-agents-qatjs-mcp-qatjs-explain">dev.md</a>.</li>
</ul>
</li>
</ul>
<h2 id="the-state-flow-first---map">The state flow first: <code>--map</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs migrate react-checkout --map</span>
<span class="l">qatjs migrate react-checkout --map --json</span>
<span class="l">qatjs migrate react-checkout --apply-map</span></code></pre></div>
<p>The first prints Markdown with a Mermaid graph. <code>--json</code> prints <code>{ schema: 1, components, contexts, slices, proposals }</code>. <code>--apply-map</code> performs the safe proposals, then the conversion.</p>
<p>A React app's state is spread over Contexts, hook state, store slices and props passed down.
Converted one file at a time, it keeps that shape. <code>--map</code> reads the app first, without running
it. It draws the flow as a graph: each Context with its providers and its consumers (a consumer
through a custom hook counts), each Redux slice with the components that select from it, each
<code>useReducer</code>, and each prop as it is passed from component to component. Then it proposes the Qat
shape:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>it finds</th>
<th>it proposes</th>
<th>safe</th>
</tr>
</thead>
<tbody>
<tr>
<td>Contexts provided by one component, or sharing most of their consumers</td>
<td>one <code>store()</code></td>
<td>no: review how they are written</td>
</tr>
<tr>
<td>a prop passed down 3 or more levels by components that only pass it on</td>
<td><code>provide</code> at the origin, <code>inject</code> where it is read</td>
<td>when the name is the same all the way, each component passes it on as <code>x={x}</code> with destructured props, and each one in between has a single parent</td>
</tr>
<tr>
<td>a <code>useReducer</code> whose state and dispatch stay in its component</td>
<td>component <code>state</code>; the reducer stays a plain function</td>
<td>yes</td>
</tr>
<tr>
<td>a slice read by one component</td>
<td>component <code>state</code></td>
<td>no: its actions may be dispatched elsewhere</td>
</tr>
</tbody>
</table></div>
<p>Each proposal links its files. <code>--apply-map</code> performs only the safe ones, on the React source, so
that the conversion that follows sees them. A prop passed down becomes a Context in
<code>src/qat-map/</code>, provided where the prop starts and read where it is used. The components in
between stop receiving it. migrate then turns the Context into <code>provide</code>/<code>inject</code>. Run <code>--map</code>
again: an applied proposal is no longer listed.</p>
<p>On three apps we did not write (pinned commits; read, never installed or run):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>app</th>
<th>components</th>
<th>Contexts</th>
<th>slices</th>
<th>proposals</th>
<th>safe</th>
<th>time</th>
</tr>
</thead>
<tbody>
<tr>
<td>Conduit (Redux Toolkit)</td>
<td>42</td>
<td>0</td>
<td>8</td>
<td>3 slices read by one page</td>
<td>0</td>
<td>25 ms</td>
</tr>
<tr>
<td>HospitalRun frontend (Redux + Contexts)</td>
<td>99</td>
<td>4</td>
<td>6</td>
<td>2 Context pairs provided together, 2 slices</td>
<td>0</td>
<td>104 ms</td>
</tr>
<tr>
<td>Taskcafe frontend (Apollo + Contexts)</td>
<td>187</td>
<td>2</td>
<td>0</td>
<td>5 props passed 3–4 levels</td>
<td>2</td>
<td>120 ms</td>
</tr>
</tbody>
</table></div>
<h2 id="the-build-config---config">The build config: <code>--config</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs migrate webpack-dashboard --config webpack.config.js --dry</span>
<span class="l">qatjs migrate webpack-dashboard --config webpack.config.js</span></code></pre></div>
<p>Qat has no config file, so a webpack or Vite config (<code>--config vite.config.ts</code>) becomes the
conventions that replace it. Create React App keeps its config inside react-scripts: <code>--config react-scripts</code> reads its conventions instead (public/index.html, <code>REACT_APP_*</code>, <code>proxy</code> and
<code>homepage</code> in package.json, a <code>baseUrl</code>). The config is read, never run: its syntax is evaluated
as far as it is literal (strings, objects, <code>path.resolve(__dirname, …)</code>, <code>JSON.stringify(…)</code>,
plugin constructors and their options).</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>section</th>
<th>becomes</th>
</tr>
</thead>
<tbody>
<tr>
<td>entry (and HtmlWebpackPlugin's template and title)</td>
<td><code>index.html</code> with the entry's module script</td>
</tr>
<tr>
<td>alias</td>
<td><code>package.json#imports</code> (<code>@</code> → <code>#src/*</code>), and the imports in <code>src/</code> rewritten, with their files' extensions</td>
</tr>
<tr>
<td>define, EnvironmentPlugin, <code>REACT_APP_*</code></td>
<td><code>.env</code> (<code>PUBLIC_</code> names), and the reads rewritten to <code>import.meta.env.PUBLIC_…</code></td>
</tr>
<tr>
<td>devServer / server: proxy, port, https</td>
<td><code>--proxy /api=…</code>, <code>--port</code>, <code>--https</code> in the package's dev script</td>
</tr>
<tr>
<td>devtool, output.path, build.outDir, build.sourcemap</td>
<td><code>--sourcemap</code>, <code>--out</code> in the compress script</td>
</tr>
<tr>
<td>Module Federation (webpack's plugin, Vite's)</td>
<td><code>qat.federate.js</code></td>
</tr>
<tr>
<td>splitChunks, optimization, manualChunks</td>
<td>convention, delete: <code>page()</code> boundaries are the chunks</td>
</tr>
<tr>
<td>loaders: babel/ts/swc, css/style, postcss, sass, assets</td>
<td>nothing (Qat does it), <code>postcss.config.*</code>, <code>.scss</code> with sass-embedded</td>
</tr>
<tr>
<td>plugins: MiniCssExtract, Copy (public/), ForkTsChecker, BundleAnalyzer, Workbox</td>
<td>nothing, <code>public/</code>, <code>qatjs check</code>, <code>--analyze</code>, <code>--pwa</code></td>
</tr>
<tr>
<td>other Vite plugins</td>
<td><code>package.json#qat.plugins</code> (qat runs Vite plugins)</td>
</tr>
<tr>
<td>anything else (svgr, CSS Modules, a rewrite in a proxy, <code>performance</code>, unknown plugins)</td>
<td>manual, with what to do</td>
</tr>
</tbody>
</table></div>
<p>Each section is reported as <code>mapped</code>, <code>convention</code> (nothing to write: delete it) or <code>MANUAL</code>. The
old config is removed only when nothing is manual; otherwise it stays, for the rows you finish by
hand. Run it after the code step (<code>qatjs migrate &lt;dir&gt;</code>): the alias rewrites name the files as they
are then. <code>--json</code> prints the report (schema <code>migrate-config</code>).</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>config</th>
<th>sections mapped</th>
<th>manual</th>
<th>the file</th>
</tr>
</thead>
<tbody>
<tr>
<td>Conduit (CRA, <code>--config react-scripts</code>)</td>
<td>14 of 14 (100%)</td>
<td>—</td>
<td>inside react-scripts (<code>--write-package</code> removes the package)</td>
</tr>
<tr>
<td>examples/migrate/webpack-dashboard (webpack 5, written for this test)</td>
<td>26 of 29 (90%)</td>
<td>the SVG rule (<code>@svgr/webpack</code>), SentryWebpackPlugin, <code>performance</code></td>
<td>kept</td>
</tr>
</tbody>
</table></div>
<h2 id="the-audit">The audit</h2>
<p><code>--audit</code> classifies every dependency before you start. On <code>examples/migrate/react-checkout</code>:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="17 lines">17 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">react                  replaced by            qat</span>
<span class="l">react-dom              replaced by            qat (render)</span>
<span class="l">react-router-dom       replaced by            @qatjs/router</span>
<span class="l">@tanstack/react-query  replaced by            @qatjs/load</span>
<span class="l">zustand                replaced by            @qatjs/store</span>
<span class="l">styled-components      replaced by            &lt;style&gt; in .qx (class and style:--var bindings)</span>
<span class="l">react-hook-form        replaced by            @qatjs/form</span>
<span class="l">react-helmet-async     replaced by            @qatjs/head</span>
<span class="l">@mui/material          keep via bridge-react  React components: mount them in a bridge-react island (its own React copy)</span>
<span class="l">recharts               keep via bridge-react  React components: mount them in a bridge-react island (its own React copy)</span>
<span class="l">clsx                   replaced by            class:name={…} bindings (or keep: it works as is)</span>
<span class="l">date-fns               works as is            framework-independent</span>
<span class="l">zod                    works as is            framework-independent</span>
<span class="l">next                   no equivalent          a React framework (routing, SSR, server components): the app moves, not the package</span>
<span class="l">@vitejs/plugin-react   replaced by            nothing (qat compiles JSX)</span>
<span class="l">vite                   replaced by            qatjs dev / qatjs compress</span>
<span class="l">typescript             works as is            framework-independent</span></code></pre></div>
<p>(<code>@reduxjs/toolkit</code> and <code>redux</code> are framework-independent: works as is, with <code>@qatjs/store</code> as the
Qat-native alternative; <code>@testing-library/react</code> is replaced by <code>@testing-library/dom</code>; <code>@types/x</code>
follows <code>x</code>.)</p>
<p><strong>Works as is</strong>: no React in it. <strong>Replaced by</strong>: the dictionary's answer. <strong>Keep via
bridge-react</strong>: React components you keep for now, each in an island with its own React
(<a href="/federation#react-remotes">federation</a>). <strong>No equivalent</strong>: the app moves off it.</p>
<p>The same tables classify import specifiers: <code>auditImports(['react-dom/client', '@mui/material/Button'])</code>
from <code>@qatjs/toolchain/src/migrate.js</code> is a pure function (no <code>node_modules</code> lookup unless you pass
<code>metadata</code>). The migrate playground on the docs site runs it, with <code>convert()</code>, in the browser
(<code>packages/toolchain/dist/browser/qat-migrate.js</code>, built by <code>build-browser.mjs</code>).</p>
<h2 id="the-migration">The migration</h2>
<div class="code"><div class="code-bar"><span class="code-status" data-status="13 lines">13 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">src/App.jsx → src/App.tsx: 13/15 automatic, 2 TODO:qat</span>
<span class="l">src/components/Countdown.jsx → src/components/Countdown.tsx: 5/5 automatic</span>
<span class="l">src/components/Input.jsx → src/components/Input.tsx: 3/4 automatic, 1 TODO:qat</span>
<span class="l">src/components/OrderList.jsx → src/components/OrderList.tsx: 5/5 automatic</span>
<span class="l">src/components/Summary.jsx → src/components/Summary.tsx: 10/10 automatic</span>
<span class="l">src/hooks/useDebounce.js → src/hooks/useDebounce.js: 5/5 automatic</span>
<span class="l">src/main.jsx → src/main.js: 3/3 automatic</span>
<span class="l">src/pages/Cart.jsx → src/pages/Cart.tsx: 10/10 automatic</span>
<span class="l">src/pages/Checkout.jsx → src/pages/Checkout.tsx: 47/48 automatic, 1 TODO:qat</span>
<span class="l">src/pages/Orders.jsx → src/pages/Orders.tsx: 8/8 automatic</span>
<span class="l">src/store/cart.js → src/store/cart.js: 7/7 automatic</span>
<span class="l">src/theme.js → src/theme.js: 2/2 automatic</span>
<span class="l">118 of 122 React constructs converted automatically (97%), target tsx</span></code></pre></div>
<p>(<code>--to qx</code>: 118 of 122, 97%.) Every converted file compiles with no diagnostics, and after
<code>--write-package</code>, <code>qatjs check</code> on the sample gives 0 errors (17 warnings). What else to know:</p>
<ul>
<li><strong>Run it with <code>--write-package</code></strong> to run the result: without it, package.json still lists React
and no <code>qat</code>, and <code>qatjs dev</code> has nothing to serve (migrate says so). <code>--write-package</code> takes React
and its libraries out, puts in <code>qat</code> and the <code>@qatjs/*</code> packages the code imports, and sets
<code>qat.lint</code> <code>class-unknown</code> to <code>warn</code>: the classes the React app used with no CSS rule, which React
never checked, are warnings until you define them. Two things stay, and it says which: a package
the migrated code still imports (a hand-left <code>useSelector</code> keeps <code>react-redux</code> until its
<code>// TODO:qat</code> is done), and <code>react</code>/<code>react-dom</code> while a React component library is kept
(<code>@mui/material</code>, <code>@hospitalrun/components</code>: its components run in bridge-react islands, on the
app's React).</li>
<li><strong>What is left is marked in the file.</strong> Each construct migrate could not convert gets a
<code>// TODO:qat</code> line under the file's imports (<code>hook useHistory (5×): not converted, still React</code>),
as well as a line in the report.</li>
<li><strong>Run it once.</strong> On a project whose sources already import <code>@qatjs/core</code>, it converts nothing and says
so; <code>--write-package</code> then writes package.json alone.</li>
<li><strong>A <code>.tsx</code> made from a <code>.jsx</code></strong> starts with <code>// @ts-nocheck</code> and a note: its code never had
types, so TypeScript's strict checks would fail on it first. Add the types, then remove the
line.</li>
<li><strong>A layout's other URLs:</strong> where React's <code>&lt;Routes&gt;</code> matched nothing, React still showed the
layout (the nav). The route table gets <code>'/'</code> and <code>'*'</code> pages that render nothing inside the
layout, so it does the same.</li>
</ul>
<p>What it does:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>React</th>
<th>becomes</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>useState</code>, <code>setX(v)</code>, <code>setX(n =&gt; n + 1)</code></td>
<td><code>state</code>; <code>x.set(v)</code> (<code>.tsx</code>) or <code>x = v</code> (<code>.qx</code>)</td>
</tr>
<tr>
<td><code>useMemo</code>, <code>useCallback</code>, <code>memo</code></td>
<td><code>derived</code>; the plain function; the component</td>
</tr>
<tr>
<td><code>useEffect(fn, [])</code> / <code>useEffect(fn, [a])</code></td>
<td><code>mount(fn)</code> / <code>effect(fn)</code> (dependencies are tracked)</td>
</tr>
<tr>
<td><code>useRef</code></td>
<td><code>let x</code> + <code>ref={x}</code>; <code>x.current</code> → <code>x</code></td>
</tr>
<tr>
<td><code>useContext</code>, <code>createContext(d)</code>, <code>&lt;Ctx.Provider value&gt;</code></td>
<td><code>inject(Ctx) ?? Ctx.default</code>; <code>{ default: d }</code>; <code>provide(Ctx, …)</code> with live getters</td>
</tr>
<tr>
<td><code>useReducer(r, init)</code></td>
<td><code>state(init)</code> and <code>dispatch = (a) =&gt; s.set(r(s(), a))</code></td>
</tr>
<tr>
<td>a custom hook <code>useX(a)</code></td>
<td>plain reactive JS (<code>signal</code>, <code>effect</code>); its arguments become accessors, called as <code>useX(() =&gt; a)</code> (a default too: <code>initial = () =&gt; false</code>); what it returns is its signals — alone, or in the tuple or object it returns (<code>return [on, toggle]</code>, read <code>on()</code> by the caller)</td>
</tr>
<tr>
<td><code>const left = todos.filter(…).length</code> in a component's body</td>
<td><code>derived</code>: React computes it at every render; a body that runs once would keep the first value</td>
</tr>
<tr>
<td><code>lazy(() =&gt; import('./Chart'))</code>, <code>&lt;Suspense fallback&gt;</code></td>
<td><code>import Chart from './Chart'</code>; the children (<code>qatjs compress</code> finds what to load late)</td>
</tr>
<tr>
<td><code>&lt;button {...rest}&gt;</code></td>
<td>as written (<code>@qatjs/core/spread</code>)</td>
</tr>
<tr>
<td><code>strokeWidth</code>, <code>ariaLabel</code>, <code>xlinkHref</code>, <code>defaultValue</code> on an element</td>
<td><code>stroke-width</code>, <code>aria-label</code>, <code>xlink:href</code>, <code>value</code></td>
</tr>
<tr>
<td><code>useContext(Ctx)</code> anywhere, <code>const useAuth = () =&gt; useContext(Auth)</code></td>
<td><code>inject(Ctx) ?? Ctx.default</code>; the hook's callers read what was provided as it is (<code>auth.user</code>)</td>
</tr>
<tr>
<td><code>usePrevious</code> (a ref written in an effect, read in the render)</td>
<td>a signal a <code>watch</code> writes: the value before the last change</td>
</tr>
<tr>
<td><code>useId()</code>, <code>useImperativeHandle(ref, () =&gt; h)</code> (+ its <code>forwardRef</code>), <code>X.propTypes</code>, <code>prop-types</code></td>
<td>an id; <code>expose(h)</code>; removed</td>
</tr>
<tr>
<td><code>forwardRef((props, ref) =&gt; &lt;input ref={ref} /&gt;)</code> — the ref only handed on, to an element or a component</td>
<td><code>let forwardedRef</code> given to that <code>ref</code>, and <code>mount(() =&gt; expose(forwardedRef))</code>: the parent's <code>ref</code> holds what stood there, once it is there</td>
</tr>
<tr>
<td><code>const propTypes = {…}; X.propTypes = propTypes</code>, <code>const defaultProps = {…}; X.defaultProps = defaultProps</code></td>
<td>the types and their const go; each default into the props pattern (<code>{ size = 18 }</code>) — all of them, or none and a note</td>
</tr>
<tr>
<td><code>&lt;&gt;{ok ? children : fallback}&lt;/&gt;</code>, <code>&lt;Fragment&gt;</code></td>
<td>the expression; <code>&lt;&gt;</code></td>
</tr>
<tr>
<td><code>.map((x, i) =&gt; &lt;li key={i}&gt;)</code></td>
<td><code>{for}</code> / <code>&lt;For&gt;</code> without a key (rows by position)</td>
</tr>
<tr>
<td>hooks written in a component's file</td>
<td>stay there (<code>effect</code>/<code>watch</code> in a function named <code>use…</code> are the component's)</td>
</tr>
<tr>
<td><code>&lt;Routes&gt;&lt;Route path element&gt;</code></td>
<td>a generated <code>routes.js</code> (that component is the layout, with <code>&lt;qat-outlet /&gt;</code>)</td>
</tr>
<tr>
<td><code>useParams</code>, <code>useSearchParams().get</code>, <code>useNavigate</code>, <code>&lt;Link to&gt;</code></td>
<td><code>params()</code>, <code>query(name, '')</code>, <code>navigate()</code>, <code>&lt;a href&gt;</code></td>
</tr>
<tr>
<td><code>useQuery({ queryKey, queryFn })</code>, <code>useMutation</code></td>
<td><code>load(queryFn, { key: () =&gt; queryKey })</code>; an object with <code>mutate()</code> and a pending state</td>
</tr>
<tr>
<td>zustand <code>create((set, get) =&gt; …)</code>, <code>useStore(s =&gt; s.x)</code></td>
<td><code>store({ state, derived, actions })</code>; the store's signal</td>
</tr>
<tr>
<td>styled-components / emotion</td>
<td>a class rule (<code>&lt;style&gt;</code>, or a <code>.css</code> imported <code>with { scope: 'component' }</code>) and a CSS custom property per interpolation</td>
</tr>
<tr>
<td><code>className</code>, <code>htmlFor</code>, <code>onClick</code>, <code>value</code> + <code>onChange</code></td>
<td><code>class</code>, <code>for</code>, <code>onClick</code> (kept: Qat accepts it on elements; <code>onChange</code> on a text field becomes <code>on:input</code>), <code>bind:value</code></td>
</tr>
<tr>
<td><code>{a &amp;&amp; &lt;B/&gt;}</code>, <code>? :</code>, <code>.map(x =&gt; &lt;li key&gt;)</code>, <code>&lt;&gt;…&lt;/&gt;</code></td>
<td><code>{if}</code> / <code>&lt;If&gt;</code>, <code>{for}</code> / <code>&lt;For key&gt;</code>, several roots</td>
</tr>
<tr>
<td><code>ReactDOM.createRoot(el).render(&lt;App /&gt;)</code></td>
<td><code>render(routes, el)</code></td>
</tr>
</tbody>
</table></div>
<p>A class component is first written as the function component it stands for — its <code>state</code> as
states, <code>componentDidMount</code>/<code>componentWillUnmount</code> as one <code>mount</code>, its methods as functions,
<code>this.props.x</code> as a prop — and <code>X.defaultProps</code> (or <code>static defaultProps</code>) as the defaults of the
props pattern. A class that cannot be said exactly stays a class and is said:
<code>componentDidUpdate</code>, a <code>contextType</code>, <code>setState</code> with a callback, <code>this</code> passed on.</p>
<p>Said, not converted: React's <code>Children</code>/<code>cloneElement</code>/<code>createPortal</code>, such a class, a
<code>defaultProps</code> whose prop a <code>...rest</code> hides, a hook that returns a ref's value.</p>
<p>Left for you on the sample: a <code>forwardRef</code> whose ref is used
for more than handing it on (a Qat parent's <code>ref</code> gets what the child <code>expose()</code>s), and a styled
interpolation that reads the theme. The custom-hook rule is the important one: in Qat a component runs once, so a hook that
received <code>query</code> would see its first value forever; <code>migrate</code> passes <code>() =&gt; query</code> instead.</p>
<h3 id="three-more-apps-whole-d350">Three more apps, whole (D350)</h3>
<p>Three public React apps were migrated to <code>.qx</code> and <strong>every output file compiled</strong> — the count
migrate prints is of constructs; whether the result is a program is another question, and the one
that found the most. Sources only, never run:
<a href="https://github.com/alan2207/bulletproof-react" rel="noopener">bulletproof-react</a> (<code>apps/react-vite</code>, TypeScript,
react-query, zustand, shadcn-style components; commit <code>9506629</code>),
<a href="https://github.com/oldboyxx/jira_clone" rel="noopener">jira_clone</a> (<code>client</code>, JavaScript, styled-components,
prop-types; <code>26a9e77</code>), and
<a href="https://github.com/cruip/tailwind-dashboard-template" rel="noopener">tailwind-dashboard-template</a> (<code>173f641</code>).</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>App</th>
<th>files, lines</th>
<th>converted, before → after</th>
<th>compile errors in the output, before → after</th>
</tr>
</thead>
<tbody>
<tr>
<td>bulletproof-react</td>
<td>116, 6,108</td>
<td>85 % → 92 %</td>
<td>13 and 3 files the compiler could not finish → 1 (<code>enum</code>, which <code>.qx</code> does not read)</td>
</tr>
<tr>
<td>jira_clone</td>
<td>134, 6,977</td>
<td>65 % → 77 %</td>
<td>2 → 2</td>
</tr>
<tr>
<td>dashboard template</td>
<td>45, 5,742</td>
<td>94 % → 94 %</td>
<td>4 → 1</td>
</tr>
</tbody>
</table></div>
<p>What is left, and why: jira's 198 styled interpolations that are not functions of props
(<code>\${color.primary}</code>, <code>\${font.size(15)}</code>, <code>\${mixin.clickable}</code> — values and whole declarations from
the app's own style helpers); a <code>NavLink</code> that names a class or a style for the active link (65
in the dashboard: the link is an <code>&lt;a&gt;</code>, which the router marks <code>aria-current=&quot;page&quot;</code> — the rule
for <code>a[aria-current=&quot;page&quot;]</code> is yours to write; a <code>NavLink</code> that only links is converted);
react-query's and zustand's hooks used through
the app's own wrappers; and the files whose fragment holds bare text among its roots. (A
fragment that begins with an expression — a layout's <code>&lt;&gt;{children}&lt;Footer /&gt;&lt;/&gt;</code> — is its roots
now: <code>.qx</code> takes an expression as the first of them in the result's parentheses.)</p>
<h2 id="from-angular">From Angular</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs migrate my-angular-app --audit</span>
<span class="l">qatjs migrate my-angular-app --map</span>
<span class="l">qatjs migrate my-angular-app --dry</span>
<span class="l">qatjs migrate my-angular-app --write-package</span>
<span class="l">qatjs migrate my-angular-app --keep-unconverted</span></code></pre></div>
<p>The same command, on an Angular 17+ standalone app: <code>@angular/core</code> in its dependencies, or an
<code>angular.json</code>. It is detected by those, so there is nothing to choose. The target is <code>.qx</code>. The
flags are the React ones:</p>
<ul>
<li><code>--dry</code> reports without writing, <code>--json</code> gives the report as data;</li>
<li><code>--audit</code> says what each dependency becomes;</li>
<li><code>--write-package</code> swaps Angular's packages for Qat's and <code>ng serve</code>/<code>ng build</code> for
<code>qatjs dev</code>/<code>qatjs compress</code>;</li>
<li><code>--ai</code> hands each <code>// TODO:qat</code> left to the agent connected to <code>qatjs mcp</code>.</li>
</ul>
<p>Each converted file replaces the Angular one: a component's <code>.ts</code>, its template and its stylesheet
become one <code>.qx</code>. <code>index.html</code> moves to the app's root with Qat's entry. The helpers the
converted code uses are written to <code>src/qat-migrate/</code>:</p>
<ul>
<li><code>http.js</code>: HttpClient's calls as promises, the interceptors as <code>http.use</code>, <code>HttpParams</code>;</li>
<li><code>pipes.js</code>: Angular's pipes on Intl;</li>
<li><code>router.js</code>: guards, resolvers, the route streams;</li>
<li><code>forms.js</code>, <code>lifecycle.js</code>, <code>outlet.qx</code>, and <code>snack-bar.js</code> for MatSnackBar.</li>
</ul>
<h3 id="what-it-does">What it does</h3>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Angular</th>
<th>becomes</th>
</tr>
</thead>
<tbody>
<tr>
<td>a standalone <code>@Component</code> (class, template, styles)</td>
<td>one <code>.qx</code> component: the class's members in its body, the template its JSX, the styles its scoped <code>&lt;style&gt;</code> (<code>:host</code> → <code>:scope</code>, <code>::ng-deep x</code> → <code>:global(x)</code>)</td>
</tr>
<tr>
<td><code>signal</code>, <code>computed</code>, <code>effect</code></td>
<td><code>state</code>, <code>derived</code>, <code>effect</code></td>
</tr>
<tr>
<td><code>input()</code>, <code>@Input</code>, <code>input.required</code>, <code>model()</code>, an <code>@Input</code> setter</td>
<td>props (a setter runs with the prop at setup and on each change: <code>onInput</code>)</td>
</tr>
<tr>
<td><code>output()</code>, <code>@Output</code> + <code>EventEmitter</code>, <code>x.emit(v)</code></td>
<td><code>emits&lt;…&gt;()</code>, <code>emit('x', v)</code></td>
</tr>
<tr>
<td>a field written later / read only</td>
<td><code>state</code> / <code>const</code></td>
</tr>
<tr>
<td>a getter</td>
<td><code>derived</code></td>
</tr>
<tr>
<td><code>ngOnInit</code></td>
<td>its statements in setup, in a block (setup runs once with the props set: ngOnInit's moment)</td>
</tr>
<tr>
<td><code>ngOnChanges(changes)</code></td>
<td>the same function: once at setup, then on each change of a prop, with Angular's <code>SimpleChanges</code> (<code>onChanges</code>)</td>
</tr>
<tr>
<td><code>ngAfterViewInit</code>, <code>ngOnDestroy</code>, <code>DestroyRef.onDestroy</code></td>
<td><code>mount</code>, <code>unmount</code></td>
</tr>
<tr>
<td><code>@ViewChild</code>/<code>viewChild</code>, <code>#ref</code></td>
<td><code>let x</code> + <code>ref={x}</code></td>
</tr>
<tr>
<td><code>@if</code>/<code>*ngIf</code> (<code>; else</code>, <code>as</code>), <code>@for</code>/<code>*ngFor</code> (<code>track</code>, <code>$index</code>, <code>$first</code>…, <code>@empty</code>), <code>@switch</code>, <code>@let</code>, <code>@defer</code>, <code>&lt;ng-container&gt;</code>, <code>&lt;ng-content&gt;</code></td>
<td><code>{if}</code>, <code>{for}</code> + <code>key</code>, <code>{switch}</code>, the expression where the name is read, the content at once, its children, <code>{children}</code></td>
</tr>
<tr>
<td><code>[prop]</code>, <code>[class.x]</code>, <code>[style.x.px]</code>, <code>[attr.x]</code>, <code>[ngClass]</code>, <code>[ngStyle]</code>, <code>(event)</code>, <code>(keyup.enter)</code>, <code>[(ngModel)]</code>, <code>[(x)]</code></td>
<td>the attribute, <code>class:x</code>, <code>style:x</code>, the attribute, <code>class:</code> per key, <code>style</code>, <code>on:event</code>, a key check, <code>bind:value</code>/<code>bind:checked</code>, <code>bind:x</code></td>
</tr>
<tr>
<td>pipes: <code>date</code>, <code>currency</code>, <code>number</code>, <code>percent</code>, <code>json</code>, <code>uppercase</code>, <code>slice</code>, <code>keyvalue</code>, <code>async</code>, the app's own, <code>translate</code></td>
<td>Intl helpers, JavaScript, the converted pipe's function, <code>t()</code> from @qatjs/core/i18n</td>
</tr>
<tr>
<td><code>jhiTranslate</code> / <code>translate</code> attributes (+ <code>translateValues</code>)</td>
<td><code>{t(key, values)}</code></td>
</tr>
<tr>
<td>a root service (<code>providedIn: 'root'</code>, <code>@Service()</code>)</td>
<td>its class, and its one instance exported (<code>export const orders = new OrdersService()</code>)</td>
</tr>
<tr>
<td>a service a component provides; an <code>InjectionToken</code></td>
<td><code>provide(X, new X())</code> there and <code>inject(X)</code> below; a root factory's value, or a <code>provide</code> key</td>
</tr>
<tr>
<td><code>inject(X)</code>, constructor injection</td>
<td>the service's instance</td>
</tr>
<tr>
<td><code>HttpClient</code>, an interceptor (<code>req.clone({ url, setHeaders })</code>, <code>next(req)</code>)</td>
<td><code>http.get/post/…</code>, promises; <code>http.use(fn)</code> with the same function</td>
</tr>
<tr>
<td>the routes: <code>component</code>, <code>loadComponent</code>, <code>children</code>, <code>loadChildren</code>, <code>redirectTo</code>, <code>**</code>, <code>canActivate</code>/<code>canMatch</code>, <code>resolve</code>, the bootstrapped component</td>
<td>@qatjs/router's table: <code>page</code>, <code>layout</code>, a redirect, <code>*</code>, <code>guard(ngGuard([...]))</code>, the page's <code>load</code> (the page gets the values as <code>data</code>), the root layout</td>
</tr>
<tr>
<td><code>router.navigate([...])</code>, <code>routerLink</code>, <code>snapshot.params</code>/<code>queryParams</code>, <code>route.params</code>/<code>data</code> streams, <code>NavigationEnd</code></td>
<td><code>navigate(path)</code>, <code>href</code>, <code>params()</code> / the URL's, an effect re-run on each navigation (<code>routeChanged()</code>)</td>
</tr>
<tr>
<td><code>FormGroup</code>, <code>FormBuilder.group</code>, <code>Validators.*</code>, <code>formControlName</code>, <code>[formGroup]</code>, <code>.value</code>, <code>.valid</code>, <code>.patchValue</code>, <code>.reset</code>, <code>get('x')?.errors?.required</code></td>
<td><code>form({ … })</code> with the rules as the schema, <code>ref={f.field('x')}</code>, <code>f.values</code>, <code>f.valid</code>, <code>Object.assign(f.values, …)</code>, <code>f.reset()</code>, <code>invalidBy(f, 'x', 'required')</code> (the field's <code>ValidityState</code>)</td>
</tr>
<tr>
<td>a lone <code>FormControl</code>, <code>[formControl]</code></td>
<td>a <code>state</code>, <code>bind:value</code></td>
</tr>
<tr>
<td><code>app.config.ts</code>: <code>withInterceptors([...])</code>, <code>provideAppInitializer(fn)</code></td>
<td><code>http.use</code> in order; <code>initializers</code>, run by <code>main.js</code> before it renders</td>
</tr>
<tr>
<td>Angular Material: card, form field, label, error, hint, icon, divider, toolbar, list, grid, select/option, progress, sidenav, expansion panel, chips (display), button and input looks, <code>matTooltip</code></td>
<td>HTML elements with the Material class kept (<code>&lt;article class=&quot;mat-card&quot;&gt;</code>), <code>title</code></td>
</tr>
<tr>
<td><code>mat-checkbox</code>, <code>mat-slide-toggle</code>, <code>mat-radio-group</code>, <code>mat-button-toggle-group</code>, <code>mat-menu</code> + trigger, <code>mat-tab-group</code>, <code>mat-table</code>, the date picker, <code>mat-slider</code>, MatSnackBar</td>
<td>qat/ui's <code>Checkbox</code>, <code>Toggle</code>, <code>RadioGroup</code>, <code>Segmented</code>, <code>Menu</code>, <code>Tabs</code> (<code>qatjs add</code> them); a <code>&lt;table&gt;</code> with <code>{for}</code> and <code>{switch}</code>; <code>type=&quot;date&quot;</code>; <code>type=&quot;range&quot;</code>; <code>toast()</code></td>
</tr>
<tr>
<td><code>&lt;fa-icon&gt;</code> (angular-fontawesome), <code>FaIconLibrary.addIcons</code></td>
<td><code>&lt;FaIcon&gt;</code> on FontAwesome's own svg-core, <code>library.add</code></td>
</tr>
<tr>
<td><code>*rxLet</code> / <code>*ngrxLet</code></td>
<td><code>{if}</code> with its value named</td>
</tr>
</tbody>
</table></div>
<p><strong>RxJS</strong> converts by what the stream <em>is</em>. The converter reads the services first: which fields
hold state (a <code>BehaviorSubject</code>, or what derives from one), and which methods return a request.</p>
<ul>
<li><strong>A request</strong> (HttpClient, a service method returning one, <code>of</code>, <code>forkJoin</code>/<code>combineLatest</code> of
requests) becomes a promise. <code>pipe(map, tap, catchError, switchMap, finalize)</code> become its steps,
and <code>subscribe(next, error)</code> its <code>then</code>.</li>
<li><strong>State</strong> becomes a signal or a <code>computed</code>. Its <code>subscribe</code> becomes an <code>effect</code> in setup, which
runs again on each change, as the subscription did. In an event handler, or with <code>take(1)</code>, it
reads the current value once.</li>
<li><strong>A stream over time</strong> stays as it was, with a <code>// TODO:qat</code> naming the operator: <code>timer</code>,
<code>interval</code>, <code>debounceTime</code>, <code>filter</code>, a <code>Subject</code> of events, <code>valueChanges</code>, <code>merge</code>,
<code>router.events</code> other than NavigationEnd.</li>
<li><strong>Requests mixed with state</strong> in one <code>combineLatest</code> read the state once, and are named.</li>
</ul>
<h3 id="on-three-apps-we-did-not-write">On three apps we did not write</h3>
<p>Each was cloned at a pinned commit as data: nothing was installed, nothing of it ran during the
conversion. Run <code>node benchmarks/migrate/angular.mjs</code> to repeat it. The per-category numbers and
every unconverted kind are in <code>benchmarks/migrate/angular-&lt;app&gt;.json</code>. Coverage counts every
construct met, converted or not, plus each output's compile errors (a module that does not parse
counts too).</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>app</th>
<th>lines</th>
<th>converted</th>
<th>lowest categories</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://github.com/realworld-apps/angular-realworld-example-app" rel="noopener">angular-realworld-example-app</a> <code>dd99ed2</code> (MIT; Angular 21)</td>
<td>2.5k</td>
<td>620 of 634, <strong>97.8%</strong></td>
<td>5 accessibility errors of the source (below); forms 97%</td>
</tr>
<tr>
<td><a href="https://github.com/ng-matero/ng-matero" rel="noopener">ng-matero</a> <code>d351bf5</code> (MIT; Angular 22, Material)</td>
<td>16.4k</td>
<td>2,829 of 3,179, <strong>89.0%</strong></td>
<td>third-party components 0 of 60 (@ng-matero/extensions, ngx-permissions, formly); RxJS 57%; services 79%; Material 87%</td>
</tr>
<tr>
<td><a href="https://github.com/jhipster/jhipster-sample-app" rel="noopener">jhipster-sample-app</a> <code>6b000b5</code> (Apache-2.0; Angular 22)</td>
<td>13.1k</td>
<td>2,482 of 2,585, <strong>96.0%</strong></td>
<td>third-party components 106 of 119 (the 13 left are ng-bootstrap's); RxJS 85%</td>
</tr>
</tbody>
</table></div>
<p>With <code>--keep-unconverted</code>, a component not converted in full stays Angular, mounted through
@qatjs/bridge-angular. The app's components its template uses stay with it, because an Angular
template renders Angular components only. The rest converts at 98.6%, 95.7% and 96.1%, while
339, 2,453 and 1,977 constructs keep running as Angular.</p>
<p><strong>The two large apps build.</strong> ng-matero and jhipster-sample-app, converted with
<code>--write-package</code> and installed as it wrote package.json, pass <code>qatjs compress</code>:</p>
<ul>
<li>ng-matero: 3.9 s, 112 chunks, 7.9 kB of initial JS;</li>
<li>jhipster: 1.5 s, 65 chunks, 8.2 kB, after one step by hand.</li>
</ul>
<p>What it took, done by migrate now:</p>
<ul>
<li>the files of several components keep all of them;</li>
<li>tsconfig <code>paths</code> (<code>@shared</code>, jhipster's catch-all <code>*</code>) become the relative imports they name;</li>
<li>the qat/ui components the templates use are copied in;</li>
<li><code>sass-embedded</code> is added for the components' SCSS;</li>
<li>what the converted code still imports stays in package.json: Angular Material for its SCSS
mixins, Angular for a bridged library, rxjs for a stream left to a person.</li>
</ul>
<p>jhipster's step by hand: <code>angular.json</code> runs two esbuild plugins of its own, an i18n merge and
some defines. migrate names them as TODOs. Ported as one Rollup plugin in
<code>package.json#qat.plugins</code> (30 lines), they are what <code>qatjs compress</code> needed.</p>
<p>Neither app starts in the browser before its TODOs are done, and the first one stops it. For
ng-matero that is the <code>inject()</code> of a library service (ngx-permissions, <code>MatDialog</code>); for
jhipster, <code>NgbModal</code>. That is 252 and 113 <code>// TODO:qat</code> lines, listed by kind in the JSON.</p>
<p><strong>It runs.</strong> RealWorld, converted, was built and opened in Chromium against the live RealWorld API.
The person's part was five <code>alt</code> texts: the source's <code>&lt;img&gt;</code>s have none, and Qat refuses an image
without one. Its <code>qatjs compress</code> takes 0.26 s, with 22 chunks and 7.8 kB of initial JS. In dev and
in the build, these flows work:</p>
<ul>
<li>the feed loads, through the converted interceptors and the initializer;</li>
<li>an article opens;</li>
<li>a wrong sign-in shows the API's error;</li>
<li>a tag filters the feed.
Running it found what compiling each file could not: a resolver left unattached, a type imported
as a value, a component's named export as a route, a local shadowing a member. Each was fixed in
the converter, with a fixture case.</li>
</ul>
<p><strong>What the map changes:</strong> nothing in the numbers. Its safe proposals are what the conversion
already does: a store module per stateful root service, an API module per request-only service,
<code>provide</code>/<code>inject</code> for a component's provider, a token's factory as its value. <code>--apply-map</code>
lists them. The unsafe ones need a person:</p>
<ul>
<li><code>qatjs api</code> when the repository has an OpenAPI spec;</li>
<li>a stateless service read by one class, folded into it;</li>
<li>the interceptors.</li>
</ul>
<h3 id="the-di-graph-first---map">The DI graph first: <code>--map</code></h3>
<p><code>qatjs migrate &lt;dir&gt; --map</code> prints the services (root or provided, and what each holds: state,
requests), who injects them, the tokens and the interceptors, as Markdown with a Mermaid graph or
as <code>--json</code>. It took 20–51 ms on the apps above (<code>ms.map</code> in <code>benchmarks/migrate/angular-*.json</code>).</p>
<h3 id="limits">Limits</h3>
<ul>
<li><strong>Third-party Angular components</strong> (ng-bootstrap, @ng-matero/extensions, ngx-permissions, formly…)
are named, not converted. Keep them with <code>--keep-unconverted</code>, or replace them with qat/ui.</li>
<li><strong>Material beyond the table above</strong> (autocomplete, stepper, paginator, sort headers, dialogs,
bottom sheets, tree, chip listbox) is named. Material's look is not carried: the elements keep
Material's classes, for the app's CSS or the qat theme.</li>
<li><strong>Streams over time</strong>, as listed above, and class-based interceptors and guards.</li>
<li><strong><code>ngDoCheck</code>, <code>@HostBinding</code>/<code>@HostListener</code>, <code>host: {}</code>, structural directives of the app's
own, <code>[innerHTML]</code></strong> are named. So are attribute directives: an action (<code>ref</code>) or a component
does what they did.</li>
<li><strong>Guards run before the URL changes:</strong> a guard's <code>state.url</code> is the current URL, not the target
(named where read). <code>false</code> sends to the guard's redirect (<code>/</code>), where Angular stayed put.</li>
<li><strong>App initializers are not awaited.</strong> An <code>EMPTY</code> in a converted chain is a promise that never
settles (so the steps after it do not run), and awaiting one would block the app.</li>
<li><strong>An error by validator</strong> reads the field's <code>ValidityState</code>, so a custom validator's key is true
whenever the field has an error.</li>
</ul>
`,toc:[{level:2,id:`react--qat`,text:`React → Qat`},{level:2,id:`on-an-app-we-did-not-write`,text:`On an app we did not write`},{level:2,id:`what-is-left`,text:`What is left`},{level:2,id:`the-state-flow-first---map`,text:`The state flow first: --map`},{level:2,id:`the-build-config---config`,text:`The build config: --config`},{level:2,id:`the-audit`,text:`The audit`},{level:2,id:`the-migration`,text:`The migration`},{level:3,id:`three-more-apps-whole-d350`,text:`Three more apps, whole (D350)`},{level:2,id:`from-angular`,text:`From Angular`},{level:3,id:`what-it-does`,text:`What it does`},{level:3,id:`on-three-apps-we-did-not-write`,text:`On three apps we did not write`},{level:3,id:`the-di-graph-first---map`,text:`The DI graph first: --map`},{level:3,id:`limits`,text:`Limits`}]};export{e as default};
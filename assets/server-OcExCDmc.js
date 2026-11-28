var e={slug:`server`,title:`Server rendering: render modes`,description:`A route can render on the server. The browser then resumes the page: it runs setup again but keeps every node the server wrote. Nothing is rebuilt or…`,html:`<h1 id="server-rendering-render-modes">Server rendering: render modes</h1>
<p>A route can render on the server. The browser then <strong>resumes</strong> the page: it runs setup again but
keeps every node the server wrote. Nothing is rebuilt or hydrated; only the values of the <code>load</code>s
and the route's data are sent along.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="10 lines">10 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// routes.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { page, router } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/home.qx'</span>, { <span class="hljs-attr">mode</span>: <span class="hljs-string">'server'</span> }),</span>
<span class="l">  <span class="hljs-string">'/about'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/about.qx'</span>, { <span class="hljs-attr">mode</span>: <span class="hljs-string">'static'</span> }),</span>
<span class="l">  <span class="hljs-string">'/search'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/search.qx'</span>, { <span class="hljs-attr">mode</span>: <span class="hljs-string">'server'</span>, <span class="hljs-attr">resume</span>: [<span class="hljs-string">'#search'</span>] }),</span>
<span class="l">  <span class="hljs-string">'/docs/:slug'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/doc.qx'</span>, { <span class="hljs-attr">mode</span>: <span class="hljs-string">'island'</span> }),</span>
<span class="l">  <span class="hljs-string">'/account'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/account.qx'</span>),</span>
<span class="l">})</span></code></pre></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th><code>mode</code></th>
<th>the server</th>
<th>the browser</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>'client'</code> (default)</td>
<td>sends the app shell</td>
<td>renders</td>
</tr>
<tr>
<td><code>'server'</code></td>
<td>renders each request, streamed</td>
<td>resumes</td>
</tr>
<tr>
<td><code>'static'</code></td>
<td>renders once (at build, or a path's first request)</td>
<td>resumes</td>
</tr>
<tr>
<td><code>'island'</code></td>
<td>renders each request</td>
<td>resumes interactive components only</td>
</tr>
<tr>
<td><code>'auto'</code></td>
<td>what <code>qatjs compress</code> picks: <code>'server'</code> or <code>'client'</code></td>
<td>(as the pick)</td>
</tr>
</tbody>
</table></div>
<p>Write <code>mode</code> as a literal: the build reads it. A page's mode is its literal <code>mode</code>, else
<code>QAT_MODE</code>, else <code>'client'</code>. <code>QAT_MODE=server qatjs compress</code> renders every route without a <code>mode</code>
that way, for a trial, and <code>QAT_MODE=server qatjs check</code> checks them that way. On the server, setup
and the markup run; <code>mount</code>, <code>effect</code> and <code>idle</code> do not. Use <code>store.scoped</code> for per-user state. <code>throw redirect()</code> is a 302, <code>notFound()</code> a 404,
<code>&lt;Head&gt;</code> goes into <code>&lt;head&gt;</code>, <code>{try}</code> renders its catch branch, and <code>define(…, { shadow: true })</code>
is written as Declarative Shadow DOM. A <code>form(schema)</code> works without JavaScript: the browser posts
it, the server validates it with the same schema and runs its submit handler
(<a href="/form#progressive-forms-they-work-without-javascript">progressive forms</a>).</p>
<h2 id="mode-auto-the-build-chooses"><code>mode: 'auto'</code>: the build chooses</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/pricing'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/pricing.qx'</span>, { <span class="hljs-attr">mode</span>: <span class="hljs-string">'auto'</span> }),</span>
<span class="l">})</span></code></pre></div>
<p><code>qatjs compress</code> runs the render-mode checks of <code>qatjs check</code> for every <code>'auto'</code> route as a server
route, route by route, and picks:</p>
<ul>
<li><code>'client'</code> behind a <code>guard()</code>: what it protects is the browser's to fetch;</li>
<li><code>'client'</code> when a check fails for it (a browser API in what it renders, a module-scope store it
reads): the reason names the codes;</li>
<li>else <code>'server'</code> (<code>'static'</code> under the static adapter: the page is rendered at build).</li>
</ul>
<p>It never picks a mode the checks fail, and never <code>'island'</code>: on the admin example's orders page
island cost 783 B more JS than server (measured when <code>mode: 'auto'</code> was built, not repeated
since), so it stays a choice you write. The pick replaces the
literal in the built route table, and <code>dist/report.json</code> lists it under <code>decisions</code> with its
reason (<code>--analyze</code> prints them). A route that names its mode keeps it: <code>mode: 'server'</code> pins it.
In <code>qatjs dev</code> and <code>qatjs check</code> an <code>'auto'</code> route is a client route.</p>
<h2 id="load-on-the-server"><code>load</code> on the server</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines, 2 reactive names">6 lines, 2 reactive names</span><a class="try" href="/play#src=Ly8gcHJvZHVjdC5xeApleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9kdWN0KHsgaWQgfSkgewogIGxldCBwcm9kdWN0ID0gbG9hZCgoKSA9PiBhcGkucHJvZHVjdChpZCksIHsgY2FjaGU6ICc1bScgfSkKICBsZXQgcHJpY2UgPSBsb2FkKCgpID0-IGFwaS5wcmljZShpZCksIHsgY2FjaGU6ICdzdGF0aWMnLCB0aGVuOiAndXNlcicgfSkKICByZXR1cm4gPGgxPntwcm9kdWN0LmRhdGE_Lm5hbWV9IHtwcmljZS5kYXRhfTwvaDE-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// product.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Product</span>(<span class="hljs-params">{ id }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="product">product</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">() =&gt;</span> api.<span class="hljs-title function_"><span class="q-id q-load" data-id="product">product</span></span>(id), { <span class="hljs-attr">cache</span>: <span class="hljs-string">'5m'</span> })</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="price">price</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">() =&gt;</span> api.<span class="hljs-title function_"><span class="q-id q-load" data-id="price">price</span></span>(id), { <span class="hljs-attr">cache</span>: <span class="hljs-string">'static'</span>, <span class="hljs-attr">then</span>: <span class="hljs-string">'user'</span> })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>{<span class="q-id q-load" data-id="product">product</span>.data?.name} {<span class="q-id q-load" data-id="price">price</span>.data}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>product</code> load</span><span><span class="code-dot q-load" aria-hidden="true"></span><code>price</code> load</span></div></div>
<ul>
<li><code>cache: 'static'</code>: computed once and reused; <code>'5m'</code>: reused for that long, then served stale
while one request refreshes it; <code>'user'</code> (or none): per request, never shared — on a <code>'static'</code>
route, left to the browser.</li>
<li><code>then: 'user'</code>: the server renders the shared value, the browser then loads its own.</li>
<li><code>stream: 'critical'</code>: the page waits for it. Otherwise (<code>stream: 'deferred'</code>, the default, which
may be written out) the page goes out at once with the loading state, and the value follows
(<code>&lt;script type=&quot;qat/data&quot;&gt;</code>), in the order the loads finish. A load that is already resolved
when the page renders (a value in memory, a <code>Promise.resolve</code>) is in the markup, so it is seeded,
not streamed: only data still pending when the page is written streams.</li>
</ul>
<p><code>resume: ['#search']</code> makes the listed parts interactive first; the rest resumes in idle slices,
its interactive elements <code>aria-busy</code> meanwhile, with clicks and keys replayed when ready.</p>
<h2 id="what-the-server-does-not-render">What the server does not render</h2>
<p><code>qatjs check</code> warns where a server-rendered page depends on the browser:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>code</th>
<th>when</th>
<th>fix</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>QX-SEO-CLIENT-ONLY</code></td>
<td>a <code>cache: 'user'</code> load shown on a <code>'static'</code> route; a deferred load filling the page's headings, <code>&lt;title&gt;</code> or <code>&lt;meta&gt;</code>; state filled in <code>mount</code>/<code>effect</code>/<code>idle</code> that decides a block or a heading</td>
<td><code>cache: 'static', then: 'user'</code>; <code>stream: 'critical'</code> (or write <code>stream: 'deferred'</code> to keep it streamed); <code>load(…)</code></td>
</tr>
<tr>
<td><code>QX-RESUME-STRUCTURE</code></td>
<td>a <code>cache: 'user'</code> value the server leaves out (a <code>'static'</code> route, or <code>then: 'user'</code>) decides an <code>{if}</code>/<code>{switch}</code>: that branch is built after resume, and the page shifts</td>
<td>decide it with data the server renders, or a default of the same shape</td>
</tr>
</tbody>
</table></div>
<p>The server build warns (<code>QX-RESUME-LARGE-SEED</code>, once per path, on stderr) when a page's seeds —
the route data and loads the browser parses before it resumes — exceed 50 kB, naming the largest.
Streamed loads are not seeds; send less, stream it, or leave per-user data to the browser with
<code>then: 'user'</code> (the server renders a shared value, the browser loads the user's own). <code>cache: 'user'</code> alone does not: on a <code>'server'</code> route that load is still rendered and seeded per request. When
a load is among the largest parts, the warning adds the limit above: a load already resolved at
render time is seeded, not streamed, even with <code>stream: 'deferred'</code>.</p>
<h3 id="what-the-browser-knows-and-the-server-does-not">What the browser knows and the server does not</h3>
<p>A store kept in <code>localStorage</code> (<code>persist: 'local'</code>), the viewport, the clock: the server renders
without them, and the browser's first value is its own. That is allowed. The page resumes with the
browser's value: a text is changed in place, a branch that is not the one the server rendered makes
its own content, the server's is removed — the rest of the page stays the server's nodes. The page
shifts where the two differ (an empty cart, then its lines), so decide what is above the fold with
what the server renders.</p>
<h2 id="guards-on-the-server">Guards on the server</h2>
<p>A guard runs on the server for a server-rendered route, before anything is rendered. It is given
where the navigation goes — <code>path</code>, <code>params</code>, <code>url</code> — and there the request being answered:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="7 lines">7 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// routes.js</span></span>
<span class="l"><span class="hljs-keyword">const</span> <span class="hljs-title function_">signedIn</span> = (<span class="hljs-params">{ request }</span>) =&gt;</span>
<span class="l">  <span class="hljs-regexp">/(^|; )in=1/</span>.<span class="hljs-title function_">test</span>(<span class="hljs-keyword">typeof</span> <span class="hljs-variable language_">document</span> !== <span class="hljs-string">'undefined'</span> ? <span class="hljs-variable language_">document</span>.<span class="hljs-property">cookie</span> : (request?.<span class="hljs-property">headers</span>.<span class="hljs-title function_">get</span>(<span class="hljs-string">'cookie'</span>) ?? <span class="hljs-string">''</span>))</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/orders'</span>: <span class="hljs-title function_">guard</span>(signedIn, <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/orders.qx'</span>, { <span class="hljs-attr">mode</span>: <span class="hljs-string">'server'</span>, <span class="hljs-attr">load</span>: <span class="hljs-function">(<span class="hljs-params">{ request }</span>) =&gt;</span> <span class="hljs-title function_">orders</span>(request) }), { <span class="hljs-attr">redirect</span>: <span class="hljs-string">'/login'</span> }),</span>
<span class="l">})</span></code></pre></div>
<p>A guard that says no is a <code>302</code> to its <code>redirect</code>. A route's <code>load</code> is given <code>request</code> too (on the
server only): what the visitor may read is checked there, by your backend — a cookie that only
says &quot;signed in&quot; decides what to render, not what to send. <code>mode: 'auto'</code> picks <code>'client'</code> for a
guarded route; name the mode to render it on the server. (Rendered for a file — a static build —
there is no request: write the guard so it says no.)</p>
<h2 id="navigating-between-server-routes">Navigating between server routes</h2>
<p>After the first page, a link to another server-rendered page does not make the browser load the
data itself. It asks the server once, with <code>Accept: application/qat-delta</code>, for what changed:</p>
<ul>
<li>the route data the browser does not have yet (a layout's unchanged list is not sent again);</li>
<li>the loads of the part that renders anew;</li>
<li>that part's HTML, when the page around it changes (another layout).</li>
</ul>
<p><code>/users/1</code> → <code>/users/2</code> keeps every node of the page and changes only the texts and attributes
whose values changed: about 260 bytes in the example. The navigation still runs in a view
transition. Pages that are <code>keep</code>, or that <code>speculate</code>, do not ask; a page the server cannot
render (an error, a redirect) answers 204, and the browser renders as it always does. A response
holding a per-user or uncached value is <code>private, no-store</code>.</p>
<h2 id="deploying">Deploying</h2>
<h3 id="the-server-target">The server target</h3>
<p><code>dist/server/</code> is the server target: what <code>qatjs compress</code> builds for the server, next to the
browser's <code>dist/assets/</code>, when a route is not <code>'client'</code>. Every adapter starts from it:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>file</th>
<th>what it is</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>dist/server/entry.mjs</code></td>
<td><code>handler</code>, a <code>(request: Request) =&gt; Promise&lt;Response&gt;</code> that renders the routes and serves <code>dist/</code>; run directly, a Node server</td>
</tr>
<tr>
<td><code>dist/server/routes.json</code></td>
<td>each route module's client chunk and stylesheet, the default mode, the prerendered paths</td>
</tr>
<tr>
<td><code>dist/server/pages/</code></td>
<td>the <code>'static'</code> routes without params, rendered at build</td>
</tr>
<tr>
<td><code>dist/server/cache.json</code></td>
<td>the <code>'static'</code> load values, filled at build</td>
</tr>
</tbody>
</table></div>
<p>The handler is the standard <code>Request → Response</code> function, so a host adapter is a few lines
around it (Node's is <code>@qatjs/server/node</code>). The browser-only parts of the app — workers,
<code>mount</code>, handlers — are in the client build only: a worker started by a server-rendered page is
the client build's own hashed entry (<a href="/compress#workers">workers</a>).</p>
<h3 id="what-a-load-may-give">What a load may give</h3>
<p>A load's value — a route's <code>load</code>, a component's — goes from the server's page to the browser
with the page. Beside what JSON carries it may hold a <code>Date</code>, a <code>Map</code>, a <code>Set</code>, a <code>BigInt</code>,
<code>NaN</code>, the infinities and <code>-0</code>: each arrives as what it was. What does not arrive: a class's
methods (its fields do), a function, a symbol, and the sameness of two references to one object.
A value that holds itself cannot be sent at all: the server says so, sends the page without it,
and the browser loads it itself — the page is not an error for it.</p>
<h3 id="adapters">Adapters</h3>
<p><code>package.json#qat.adapter</code> picks the target:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th><code>adapter</code></th>
<th><code>qatjs compress</code> writes</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>node</code> (default)</td>
<td><code>dist/server/entry.mjs</code> (<code>node</code> it; <code>PORT=3000</code>)</td>
</tr>
<tr>
<td><code>edge</code></td>
<td><code>dist/_worker.js</code> (Cloudflare), <code>dist/server/fetch.mjs</code> (<code>{ fetch }</code>)</td>
</tr>
<tr>
<td><code>edge-cloudflare</code></td>
<td>the same two files, plus forms without JavaScript; the Worker needs <code>nodejs_compat</code> (<a href="#edge">edge</a>)</td>
</tr>
<tr>
<td><code>static</code></td>
<td>files only, <code>dist/&lt;path&gt;/index.html</code></td>
</tr>
</tbody>
</table></div>
<p>The node server refuses a request body over 10 MiB with 413 (<code>listen(handler, port, { maxBody })</code>
from <code>@qatjs/server/node</code> sets another limit), and it never serves <code>dist/server/</code> or the shell as
files, however the request spells the path.</p>
<p>Each fills <code>#qat-env</code> (<a href="/dev#env">dev</a>): node from <code>process.env</code>, edge from <code>env</code>, static from
the build's environment.</p>
<p><code>qatjs compress --static</code> renders every <code>'static'</code> route at build (under <code>static</code>, <code>'server'</code> ones
too), with its resume state. Such a page is one page for its path: opened with a query
(<code>/catalog?q=lamp</code>), its loads start with the page's values and then load for what the URL says,
as a <code>then: 'user'</code> load does. A route with params is rendered per entry of
<code>paths: () =&gt; [{ slug: 'a' }]</code>. With <code>package.json#qat.site</code> (or <code>--site</code>) it writes
<code>sitemap.xml</code>: those paths, no guarded route, no <code>'*'</code>.</p>
<p><code>qatjs preview</code> serves each build as its target would. <code>qatjs dev</code> renders every route in the browser.</p>
<h3 id="edge">Edge</h3>
<p>There are two edge targets, built the same way. They differ in one import: <code>edge-cloudflare</code> adds
progressive forms, whose per-request context is <code>AsyncLocalStorage</code> (<code>node:async_hooks</code>).</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>what works, by platform</th>
<th>Node (<code>node</code>)</th>
<th>Cloudflare Workers (<code>edge-cloudflare</code>)</th>
<th>Cloudflare Workers, Vercel Edge (<code>edge</code>)</th>
<th>a static host (<code>static</code>)</th>
</tr>
</thead>
<tbody>
<tr>
<td>server, static and island routes, streaming, resume</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>prerendered pages only</td>
</tr>
<tr>
<td>delta navigation between server routes</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>no: no server</td>
</tr>
<tr>
<td>forms without JavaScript (422 / 303 / 403)</td>
<td>yes</td>
<td>yes</td>
<td>no: the browser's form (<code>QX-EDGE-NO-ALS</code>)</td>
<td>no</td>
</tr>
<tr>
<td>federation <code>remote(…, { ssr: 'fragment' })</code></td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td>federation <code>remote(…, { ssr: 'import' })</code></td>
<td>yes</td>
<td>no: the browser's (<code>QX-EDGE-NO-EVAL</code>)</td>
<td>no: the browser's (<code>QX-EDGE-NO-EVAL</code>)</td>
<td>no</td>
</tr>
<tr>
<td>a new deploy never breaks an open session (<code>versions.json</code>, its kept chunks)</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>store migrations (<code>store({ version, migrate })</code>)</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>a newer deploy switched in place (<code>@qatjs/core/version/live</code>)</td>
<td>client-rendered routes</td>
<td>client-rendered routes</td>
<td>client-rendered routes</td>
<td>yes: every route is the browser's</td>
</tr>
<tr>
<td>Node APIs in the build</td>
<td>all</td>
<td><code>node:async_hooks</code> only</td>
<td>none</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<p>Each column is tested:</p>
<ul>
<li><strong>Node:</strong> the shop and examples/ssr in every render mode.</li>
<li><strong>Cloudflare Workers:</strong> in workerd, Cloudflare's runtime (<code>examples/workerd</code>). The form suite runs
on the <code>edge-cloudflare</code> build, and a shell built for each target renders a remote by fragment.</li>
<li><strong>Vercel Edge:</strong> in edge-runtime, the runtime <code>vercel dev</code> runs Edge Functions in
(<code>examples/vercel-edge</code>, a CI job). The <code>edge</code> build's <code>dist/server/fetch.mjs</code> runs there as the
function behind <code>dist/</code>'s files, and examples/ssr's render-mode and delta suites pass on it.
Deploying it to Vercel is the host's part: Qat writes no platform config. Another runtime with
<code>fetch</code>, <code>Request</code> and <code>Response</code> (Deno, Bun's own server) should run the same file, but is not
tested here.</li>
<li><strong>A static host:</strong> the shop's static mode, and the docs site.</li>
</ul>
<p>A deploy keeps an open session working only if it serves the files of the builds <code>versions.json</code>
keeps (see <a href="/compress#deploying-keep-the-earlier-builds">Deploying</a>). A host that makes each
deploy a fresh copy, as Vercel and Cloudflare Pages do, keeps them only if the build ran in the
last deploy's <code>dist/</code>: restore it before <code>qatjs compress</code>. A server-rendered page also switches in
place when its markup is unchanged
(<a href="/compress#switching-in-place-qatjscoreversionlive">the live switch</a>). The server restarts with the
newer build, as any deploy does.</p>
<ul>
<li><strong><code>edge</code></strong> imports no Node API, so it runs on any runtime with <code>fetch</code>. On it a form is rendered
as the browser renders it, with no <code>method</code>/<code>action</code>/<code>name</code> from the server. It works once the
page resumes; a POST without JavaScript is not answered.</li>
<li><strong><code>edge-cloudflare</code></strong> answers forms posted without JavaScript, as the node adapter does. Its
Worker needs the <code>nodejs_compat</code> compatibility flag. Qat writes no platform config, so set it in
your own wrangler file (<code>compatibility_flags = [&quot;nodejs_compat&quot;]</code>); <code>qatjs compress</code> prints this
line. Without the flag, the Worker does not start: <code>No such module &quot;node:async_hooks&quot;</code>.</li>
<li><strong><code>ssr: 'fragment'</code></strong> needs only <code>fetch</code>, so both targets render it. The worker asks the remote's
own server (<code>/__qat/fragment</code>) within the timeout. A late remote leaves its marker, and the
browser renders it.</li>
<li><strong><code>ssr: 'import'</code></strong> runs the remote's server entry, loaded from a string
(<code>import('data:…')</code>). Workers refuse that under every flag, so both edge builds mount such a
remote as if it had no <code>ssr</code>: the worker sends the shell, and the browser renders the remote.
Use <code>'fragment'</code> on edge.</li>
</ul>
<p><code>qatjs preview --target edge</code> serves either edge build (<code>dist/server/fetch.mjs</code>, with <code>dist/</code> as its
<code>ASSETS</code>) and names the routes it leaves to the browser, one note per cause:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">[qat] QX-EDGE-NO-ALS (info) the edge build has no AsyncLocalStorage (node:async_hooks), so this route works as in the browser on edge: /apply (a form: rendered in the browser; a POST without JavaScript is not answered). Where a route must work without JavaScript, deploy with the edge-cloudflare adapter (nodejs_compat) or the node adapter (docs/server.md#edge)</span>
<span class="l">[qat] QX-EDGE-NO-EVAL (info) Workers refuse code loaded from a string (import('data:…'), new Function), so ssr: 'import' cannot run a remote's server entry on edge, and this route works as without ssr: /pay/** (remote payments: resolved in the browser). Use ssr: 'fragment' (the remote's own server renders it) or the node adapter (docs/server.md#edge)</span></code></pre></div>
<p>Deploy an app whose forms must work without JavaScript (public-sector forms, <a href="/form">form</a>)
with <code>edge-cloudflare</code> or the node adapter.</p>
`,toc:[{level:2,id:`mode-auto-the-build-chooses`,text:`mode: 'auto': the build chooses`},{level:2,id:`load-on-the-server`,text:`load on the server`},{level:2,id:`what-the-server-does-not-render`,text:`What the server does not render`},{level:3,id:`what-the-browser-knows-and-the-server-does-not`,text:`What the browser knows and the server does not`},{level:2,id:`guards-on-the-server`,text:`Guards on the server`},{level:2,id:`navigating-between-server-routes`,text:`Navigating between server routes`},{level:2,id:`deploying`,text:`Deploying`},{level:3,id:`the-server-target`,text:`The server target`},{level:3,id:`what-a-load-may-give`,text:`What a load may give`},{level:3,id:`adapters`,text:`Adapters`},{level:3,id:`edge`,text:`Edge`}]};export{e as default};
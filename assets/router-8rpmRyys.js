var e={slug:`router`,title:`Routing`,description:`The route table is a module named routes.js; its default export is the app's root component:`,html:`<h1 id="routing">Routing</h1>
<p>The route table is a module named <code>routes.js</code>; its default export is the app's root component:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="23 lines">23 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// routes.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { router, page, layout, guard, redirect, notFound } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { api } <span class="hljs-keyword">from</span> <span class="hljs-string">'./api.js'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { session } <span class="hljs-keyword">from</span> <span class="hljs-string">'./session.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/home.qx'</span>),</span>
<span class="l">  <span class="hljs-string">'/users'</span>: <span class="hljs-title function_">layout</span>(<span class="hljs-string">'./layouts/users.qx'</span>, {</span>
<span class="l">    <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/users/list.qx'</span>, { <span class="hljs-attr">load</span>: <span class="hljs-function">(<span class="hljs-params">{ signal }</span>) =&gt;</span> api.<span class="hljs-title function_">users</span>(signal) }),</span>
<span class="l">    <span class="hljs-string">'/:id'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/users/detail.qx'</span>, {</span>
<span class="l">      <span class="hljs-attr">load</span>: <span class="hljs-title function_">async</span> ({ params, signal }) =&gt; {</span>
<span class="l">        <span class="hljs-keyword">const</span> user = <span class="hljs-keyword">await</span> api.<span class="hljs-title function_">user</span>(params.<span class="hljs-property">id</span>, signal)</span>
<span class="l">        <span class="hljs-keyword">if</span> (!user) <span class="hljs-keyword">throw</span> <span class="hljs-title function_">notFound</span>()</span>
<span class="l">        <span class="hljs-keyword">return</span> user</span>
<span class="l">      },</span>
<span class="l">      <span class="hljs-attr">keep</span>: { <span class="hljs-attr">max</span>: <span class="hljs-number">5</span> },</span>
<span class="l">      <span class="hljs-attr">catch</span>: <span class="hljs-string">'./pages/users/error.qx'</span>,</span>
<span class="l">    }),</span>
<span class="l">  }, { <span class="hljs-attr">load</span>: <span class="hljs-function">(<span class="hljs-params">{ signal }</span>) =&gt;</span> api.<span class="hljs-title function_">teams</span>(signal) }),</span>
<span class="l">  <span class="hljs-string">'/old'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/home.qx'</span>, { <span class="hljs-attr">load</span>: <span class="hljs-function">() =&gt;</span> { <span class="hljs-keyword">throw</span> <span class="hljs-title function_">redirect</span>(<span class="hljs-string">'/'</span>) } }),</span>
<span class="l">  <span class="hljs-string">'/admin/**'</span>: <span class="hljs-title function_">guard</span>(<span class="hljs-function">() =&gt;</span> session.<span class="hljs-title function_">admin</span>(), <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/admin.qx'</span>), { <span class="hljs-attr">redirect</span>: <span class="hljs-string">'/'</span> }),</span>
<span class="l">  <span class="hljs-string">'*'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/404.qx'</span>),</span>
<span class="l">})</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// main.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> routes <span class="hljs-keyword">from</span> <span class="hljs-string">'./routes.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">render</span>(routes, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">getElementById</span>(<span class="hljs-string">'app'</span>))</span></code></pre></div>
<ul>
<li><strong>Patterns</strong>: static segments, <code>:param</code>, a trailing <code>/**</code> (the rest), and <code>'*'</code> for everything
else. Each page file is a split point: its module loads when the route is first visited.</li>
<li><strong>Layouts</strong> render their child page into <code>&lt;qat-outlet /&gt;</code>, and a layout instance survives
navigations between its children (its state, its DOM). What a layout <code>provide</code>s, its pages can
<code>inject</code>.</li>
<li><strong>Lazy child tables</strong>: a layout's children can be a module whose default export is a table,
<code>layout('./layouts/admin.qx', () =&gt; import('./admin/routes.js'))</code> under a <code>'/admin/**'</code> key. It
loads on the first visit below the prefix (after the route's guard), and its routes then match
under <code>/admin</code>. Federation's <code>remote('payments', './routes')</code> is this, with the remote's module
(see <a href="/federation">federation</a>).</li>
<li><strong>Links are plain <code>&lt;a href&gt;</code></strong>: same-origin clicks are routed (no modifier key, no <code>target</code>,
no <code>download</code>); <code>&lt;a data-no-router&gt;</code> opts out.</li>
<li><strong>Render modes</strong>: <code>page(p, { mode: 'server' })</code> renders the route on the server and resumes it in
the browser; also <code>'static'</code>, <code>'island'</code>, <code>'client'</code> (the default), and <code>'auto'</code>, the build's
choice (<a href="/server#mode-auto-the-build-chooses">server rendering</a>). <code>resume: ['#search']</code>
makes the listed parts interactive first; <code>paths</code> lists a route's entries for <code>--static</code>. See
<a href="/server">server rendering</a>.</li>
<li><strong>Audiences</strong>: <code>page(p, { audience: ['officer', 'admin'] })</code> keeps the route only in those
audiences' builds: <code>qatjs compress --audience officer</code> writes <code>dist/officer/</code> without the routes
that do not name <code>officer</code>, and without everything only they reach. A link to such a route from
code another audience's build ships is a compile error. See
<a href="/compress#audience-builds">audience builds</a>.</li>
</ul>
<h2 id="route-data">Route data</h2>
<p>A route's <code>load({ params, query, signal, parent })</code> runs when the navigation starts; the page
receives the result as <code>props.data</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="4 lines">4 lines</span><a class="try" href="/play#src=Ly8gcGFnZXMvdXNlcnMvZGV0YWlsLnF4CmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERldGFpbCh7IGRhdGEgfSkgewogIHJldHVybiA8aDE-e2RhdGEubmFtZX08L2gxPgp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// pages/users/detail.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Detail</span>(<span class="hljs-params">{ data }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>{data.name}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<ul>
<li>The loads of the matched chain (layouts and page) <strong>run in parallel</strong>. A page's load can
<code>await parent()</code> for its layout's data — sequential where it needs it, parallel otherwise.</li>
<li>A navigation <strong>superseded</strong> by another is aborted through <code>signal</code>; its page never renders.</li>
<li><code>throw redirect('/login')</code> and <code>throw notFound()</code> (from a load or a guard) are handled by the
router: a redirect replaces the URL, not-found renders the <code>'*'</code> route at the same URL.</li>
<li><strong><code>catch</code></strong>: when a load fails, the route's own <code>catch</code> page renders with <code>{ error, retry }</code>;
without one, the nearest layout's; then the router's (<code>router(table, { catch })</code>). With none
at all the navigation still happens: the layouts stay, and in the page's place stands the
error's message as <code>&lt;p role=&quot;alert&quot;&gt;</code> (and the error goes to <code>onError</code>). Give the router a
<code>catch</code> page to say it your way. A guard that rejects is different: its navigation does not
happen.</li>
<li><strong><code>defer: true</code></strong> renders the page at once with <code>data</code> = <code>{ loading: true }</code>, then <code>{ value }</code> or
<code>{ error }</code>.</li>
</ul>
<h2 id="navigation-state">Navigation state</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="11 lines">11 lines</span><a class="try" href="/play#src=Ly8gc2hlbGwucXgKaW1wb3J0IHJvdXRlcyBmcm9tICcuLi9yb3V0ZXMuanMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBTaGVsbCgpIHsKICByZXR1cm4gKAogICAgPGRpdj4KICAgICAge2lmIChyb3V0ZXMucGVuZGluZygpKX08ZGl2IGNsYXNzPSJwcm9ncmVzcyIgLz57L2lmfQogICAgICA8cWF0LW91dGxldCAvPgogICAgPC9kaXY-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// shell.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> routes <span class="hljs-keyword">from</span> <span class="hljs-string">'../routes.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Shell</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (routes.pending())}<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"progress"</span> /&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">qat-outlet</span> /&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<ul>
<li>
<p><code>routes.pending()</code> is true while a navigation runs; <code>routes.pending.to()</code> is where it is going.</p>
</li>
<li>
<p>To navigate from code, <code>navigate(to, { replace? })</code> from <code>@qatjs/router</code> uses the app's router, so
a page does not import <code>routes.js</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines">6 lines</span><a class="try" href="/play#src=aW1wb3J0IHsgbmF2aWdhdGUgfSBmcm9tICdAcWF0anMvcm91dGVyJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRG9uZSgpIHsKICBtb3VudCgoKSA9PiBzZXRUaW1lb3V0KCgpID0-IG5hdmlnYXRlKCcvJyksIDMwMDApKQogIHJldHVybiA8cD5UaGFua3MhIEJhY2sgdG8gdGhlIHNob3AgaW4gYSBtb21lbnQuPC9wPgp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { navigate } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Done</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-built_in">setTimeout</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">navigate</span>(<span class="hljs-string">'/'</span>), <span class="hljs-number">3000</span>))</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Thanks! Back to the shop in a moment.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
</li>
<li>
<p>Navigations commit inside <code>transition()</code>: the new page is built, then swapped in one batch (and in
a view transition, where the browser supports them). Scroll is restored on back/forward and
reset (or moved to the <code>#hash</code>) otherwise.</p>
</li>
<li>
<p><strong>Focus follows the navigation</strong>, so keyboard and screen-reader users land on the new page: after
each client-side navigation (links, <code>navigate()</code>, back/forward — not the first render) focus moves
to the last, in document order, of the <code>[autofocus]</code> elements, the <code>&lt;h1&gt;</code>s and the
<code>&lt;qat-outlet&gt;</code>s: the page's own, since a layout's header comes before its outlet. There is no
priority among them: an <code>&lt;input autofocus&gt;</code> above the page's <code>&lt;h1&gt;</code> loses to the <code>&lt;h1&gt;</code>, so put
it after the heading.
A target that is not focusable gets <code>tabindex=&quot;-1&quot;</code>; a focusable one keeps its tab order. Focus
stays where it is while the user types in a text field that is still on the page (a layout's
search box), and <code>query()</code> writes never move it (they do not navigate). Screen readers read the
focused <code>&lt;h1&gt;</code>, and the new page's title is announced in a polite live region (a visually hidden
<code>&lt;p aria-live=&quot;polite&quot;&gt;</code> the router appends to <code>&lt;body&gt;</code>).</p>
</li>
<li>
<p>A link to the page being shown has <code>aria-current=&quot;page&quot;</code> — by its path, whatever its query or
fragment — and loses it when the page is left: a screen reader says &quot;current page&quot;, and a
stylesheet selects it (<code>nav a[aria-current='page'] { font-weight: 600 }</code>). A link that
comes later — a list that arrives, a menu that opens — is marked, and watched for prefetch, as
it comes.</p>
</li>
<li>
<p><code>routes.navigate('/users/7', { replace })</code> navigates from code; <code>routes.onNavigate((from, to) =&gt; …)</code> runs before each navigation made by a link or <code>navigate()</code>, and returning <code>false</code> cancels it
(unsaved changes). It does not run for back/forward, nor for the first render: Back is never
cancelled. (Leaving the site is the browser's <code>beforeunload</code>.)</p>
</li>
<li>
<p><code>routes.prefetch(href)</code> warms a route; links do it themselves: modules when a link enters the
viewport, modules and loads on hover. <code>page(…, { prefetch: false })</code> opts a route out. A route
under a <code>guard()</code> is not prefetched on hover (neither modules nor loads: the guard has not
decided yet); its modules still preload when a link to it is in view.</p>
</li>
<li>
<p><code>guard(check, target, { redirect })</code> calls <code>check(to)</code> (sync or async) before the route's loads:
<code>to.path</code>, <code>to.params</code>, <code>to.url</code> — and on a server-rendered route <code>to.request</code>, the request
being answered (<a href="/server#guards-on-the-server">server.md</a>). False redirects.</p>
</li>
</ul>
<h2 id="speculative-navigation">Speculative navigation</h2>
<p><code>page(p, { load, speculate: true })</code> builds the page detached on link hover or viewport entry, once
its module and data are prefetched and the main thread is idle; the click only inserts it, then runs
its <code>mount</code> and effects. Its <code>load</code> runs before any click, so it must be idempotent. At most 2 pages
are held, each for 30 s, none on <code>saveData</code>, 2g or low memory, and only under a layout already
shown. The compiler then loads <code>@qatjs/router/speculate</code> (1.46 kB, <code>pnpm size</code>).</p>
<h2 id="keep"><code>keep</code></h2>
<p><code>keep: true</code> (≡ <code>{ max: 5 }</code>) keeps instances of a page alive when you navigate away: state, form
values and scroll positions come back. Instances are kept per <code>key(params)</code> (default: the path and
query), least recently used first out; an evicted instance is disposed normally.</p>
<h2 id="params-and-the-query-string">Params and the query string</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="9 lines">9 lines</span><a class="try" href="/play#src=Ly8gcGFnZXMvcHJvZHVjdHMucXgKaW1wb3J0IHsgcGFyYW1zLCBxdWVyeSB9IGZyb20gJ0BxYXRqcy9yb3V0ZXInCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9kdWN0cygpIHsKICBjb25zdCBwID0gcGFyYW1zKCkgLy8gcmVhY3RpdmU6IHAuaWQKICBjb25zdCBxID0gcXVlcnkoJ3EnLCAnJykgLy8gYSBzaWduYWwgYm91bmQgdG8gP3E9CiAgY29uc3QgcGFnZU5vID0gcXVlcnkoJ3BhZ2UnLCAxKSAvLyBudW1iZXJzIGNvbWUgYmFjayBhcyBudW1iZXJzOyBgP3BhZ2U9YWJjYCBhbmQgYD9wYWdlPWAgYXJlIHRoZSBmYWxsYmFjaywgMQogIHJldHVybiA8aW5wdXQgYXJpYS1sYWJlbD0iU2VhcmNoIiBiaW5kOnZhbHVlPXtxfSAvPiAvLyAoYSBzaWduYWwgaW4gYSBjb25zdCBiaW5kcyBsaWtlIGEgc3RhdGUpCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// pages/products.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { params, query } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Products</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> p = <span class="hljs-title function_">params</span>() <span class="hljs-comment">// reactive: p.id</span></span>
<span class="l">  <span class="hljs-keyword">const</span> q = <span class="hljs-title function_">query</span>(<span class="hljs-string">'q'</span>, <span class="hljs-string">''</span>) <span class="hljs-comment">// a signal bound to ?q=</span></span>
<span class="l">  <span class="hljs-keyword">const</span> pageNo = <span class="hljs-title function_">query</span>(<span class="hljs-string">'page'</span>, <span class="hljs-number">1</span>) <span class="hljs-comment">// numbers come back as numbers; \`?page=abc\` and \`?page=\` are the fallback, 1</span></span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"Search"</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{q}</span> /&gt;</span></span> <span class="hljs-comment">// (a signal in a const binds like a state)</span></span>
<span class="l">}</span></code></pre></div>
<p>Writing a <code>query</code> signal updates the URL (replacing the history entry); navigating updates it.</p>
<h2 id="typed-routes">Typed routes</h2>
<p>The compiler reads <code>routes.js</code> and generates <code>routes.d.ts</code> next to it (<code>qatjs check</code> and the build
write it). Links are typed from the page files' names:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines">6 lines</span><a class="try" href="/play#src=Ly8gbmF2LnF4CmltcG9ydCB7IHRvIH0gZnJvbSAnLi9yb3V0ZXMuanMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBOYXYoeyBpZCB9KSB7CiAgcmV0dXJuIDxhIGhyZWY9e3RvLnVzZXJzLmRldGFpbCh7IGlkIH0pfT5Qcm9maWxlPC9hPgp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// nav.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { to } <span class="hljs-keyword">from</span> <span class="hljs-string">'./routes.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Nav</span>(<span class="hljs-params">{ id }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">{to.users.detail({</span> <span class="hljs-attr">id</span> })}&gt;</span>Profile<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p><code>to.users.detail({ id })</code> returns <code>/users/&lt;id&gt;</code>; a missing parameter is a type error, and so is a
literal <code>&lt;a href=&quot;/userz/7&quot;&gt;</code> that matches no route (external, <code>#hash</code> and <code>?query</code> links are fine).
Both are TypeScript's errors: <code>qatjs check --no-types</code> skips TypeScript, so it neither writes
<code>routes.d.ts</code> nor reports them.</p>
`,toc:[{level:2,id:`route-data`,text:`Route data`},{level:2,id:`navigation-state`,text:`Navigation state`},{level:2,id:`speculative-navigation`,text:`Speculative navigation`},{level:2,id:`keep`,text:`keep`},{level:2,id:`params-and-the-query-string`,text:`Params and the query string`},{level:2,id:`typed-routes`,text:`Typed routes`}]};export{e as default};
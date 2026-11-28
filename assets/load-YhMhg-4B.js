var e={slug:`load`,title:`Loading data: load`,description:`load(fn, options?) runs an async function for a component and gives you its state as values:`,html:`<h1 id="loading-data-load">Loading data: <code>load</code></h1>
<p><code>load(fn, options?)</code> runs an async function for a component and gives you its state as values:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="12 lines, 1 reactive name">12 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gdXNlci5xeApleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBVc2VyKHsgaWQgfSkgewogIGxldCB1c2VyID0gbG9hZCgoeyBzaWduYWwgfSkgPT4gZmV0Y2goYC9hcGkvdXNlcnMvJHtpZH1gLCB7IHNpZ25hbCB9KS50aGVuKChyKSA9PiByLmpzb24oKSkpCiAgcmV0dXJuICgKICAgIDxzZWN0aW9uPgogICAgICB7aWYgKHVzZXIubG9hZGluZyl9PHA-TG9hZGluZ-KApjwvcD4KICAgICAge2Vsc2UgaWYgKHVzZXIuZXJyb3IpfTxwPkNvdWxkIG5vdCBsb2FkOiB7U3RyaW5nKHVzZXIuZXJyb3IpfTwvcD4KICAgICAge2Vsc2V9PGgxPnt1c2VyLmRhdGEubmFtZX08L2gxPgogICAgICB7L2lmfQogICAgPC9zZWN0aW9uPgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// user.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">User</span>(<span class="hljs-params">{ id }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="user">user</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">(<span class="hljs-params">{ signal }</span>) =&gt;</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">\`/api/users/<span class="hljs-subst">\${id}</span>\`</span>, { signal }).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-title function_">json</span>()))</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (<span class="q-id q-load" data-id="user">user</span>.loading)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Loading…<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {else if (<span class="q-id q-load" data-id="user">user</span>.error)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Could not load: {String(<span class="q-id q-load" data-id="user">user</span>.error)}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {else}<span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>{<span class="q-id q-load" data-id="user">user</span>.data.name}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/if}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>user</code> load</span></div></div>
<ul>
<li><code>load</code> compiles to an import of <code>@qatjs/load</code>: <code>qatjs init</code> lists it in <code>package.json</code>; in an
app made another way, <code>npm i @qatjs/load</code>.</li>
<li><code>user.loading</code>, <code>user.data</code>, <code>user.error</code> are reactive values; an error is a value, not a throw.</li>
<li><strong>It refetches</strong> when anything <code>fn</code> read changes (here the <code>id</code> prop), and the superseded request
is aborted through <code>signal</code>. It is aborted too when the component goes away.</li>
<li>Inside <code>fn</code>, signals read as values, exactly as in <code>derived</code> and <code>effect</code>: <code>state</code>, props, and
imported signals such as <code>const page = query('page', 1)</code> (<code>\${page}</code> is the number). Reads after
an <code>await</code> are not tracked.</li>
<li><code>user.reload()</code> fetches again now (see below).</li>
</ul>
<h2 id="reloading-reload">Reloading: <code>reload()</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="12 lines, 1 reactive name">12 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gb3JkZXJzLnF4CmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE9yZGVycygpIHsKICBsZXQgb3JkZXJzID0gbG9hZCgoKSA9PiBmZXRjaCgnL2FwaS9vcmRlcnMnKS50aGVuKChyKSA9PiByLmpzb24oKSkpCiAgcmV0dXJuICgKICAgIDxzZWN0aW9uPgogICAgICA8YnV0dG9uIG9uOmNsaWNrPXsoKSA9PiBvcmRlcnMucmVsb2FkKCl9IGRpc2FibGVkPXtvcmRlcnMubG9hZGluZ30-UmVmcmVzaDwvYnV0dG9uPgogICAgICA8YnV0dG9uIG9uOmNsaWNrPXsoKSA9PiBvcmRlcnMucmVsb2FkKHsgY2xlYXI6IHRydWUgfSl9PlN0YXJ0IG92ZXI8L2J1dHRvbj4KICAgICAge2lmIChvcmRlcnMubG9hZGluZyl9PHA-UmVmcmVzaGluZ-KApjwvcD57L2lmfQogICAgICA8cD57b3JkZXJzLmRhdGE_Lmxlbmd0aCA_PyAwfSBvcmRlcnM8L3A-CiAgICA8L3NlY3Rpb24-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// orders.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Orders</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="orders">orders</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">'/api/orders'</span>).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-title function_">json</span>()))</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> <span class="q-id q-load" data-id="orders">orders</span>.reload()} disabled={<span class="q-id q-load" data-id="orders">orders</span>.loading}&gt;Refresh<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> <span class="q-id q-load" data-id="orders">orders</span>.reload({ clear: true })}&gt;Start over<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (<span class="q-id q-load" data-id="orders">orders</span>.loading)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Refreshing…<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{<span class="q-id q-load" data-id="orders">orders</span>.data?.length ?? 0} <span class="q-id q-load" data-id="orders">orders</span><span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>orders</code> load</span></div></div>
<p><code>loading</code> is true for the whole of a <code>reload()</code> (retries included), and <code>pending()</code> counts it.
The previous <code>data</code> stays visible until the new result arrives; <code>reload({ clear: true })</code> clears
it at the start instead. A refetch because something <code>fn</code> read changed sets <code>loading</code> only while
there is no data yet.</p>
<h2 id="shared-data-key">Shared data: <code>key</code></h2>
<p>With a <code>key</code>, every <code>load</code> of an equal key (compared structurally: <code>['user', { id: 1 }]</code> equals
<code>['user', { id: 1 }]</code>) shares one cache entry — one request, the same data everywhere.</p>
<p>The key is reactive, like <code>fn</code>: state, props and imported signals in it are read as values. When
the <code>id</code> prop below changes, the load moves to the entry of <code>['reviews', &lt;new id&gt;]</code> and fetches
once (aborting the request for the old id); the old entry keeps its data, and every
<code>&lt;ReviewCount&gt;</code> showing the same product shares one request:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="5 lines, 1 reactive name">5 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gcmV2aWV3LWNvdW50LnF4CmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFJldmlld0NvdW50KHsgaWQgfSkgewogIGxldCByZXZpZXdzID0gbG9hZCgoKSA9PiBmZXRjaChgL2FwaS9wcm9kdWN0cy8ke2lkfS9yZXZpZXdzYCkudGhlbigocikgPT4gci5qc29uKCkpLCB7IGtleTogWydyZXZpZXdzJywgaWRdIH0pCiAgcmV0dXJuIDxzcGFuPntyZXZpZXdzLmRhdGE_Lmxlbmd0aCA_PyAwfSByZXZpZXdzPC9zcGFuPgp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// review-count.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">ReviewCount</span>(<span class="hljs-params">{ id }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="reviews">reviews</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">\`/api/products/<span class="hljs-subst">\${id}</span>/reviews\`</span>).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-title function_">json</span>()), { <span class="hljs-attr">key</span>: [<span class="hljs-string">'reviews'</span>, id] })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">span</span>&gt;</span>{<span class="q-id q-load" data-id="reviews">reviews</span>.data?.length ?? 0} <span class="q-id q-load" data-id="reviews">reviews</span><span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>reviews</code> load</span></div></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>option</th>
<th>default</th>
<th>meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>key</code></td>
<td>none</td>
<td>share a cache entry; read reactively, written as a value (<code>['reviews', id]</code>) or a function (<code>() =&gt; [...]</code>)</td>
</tr>
<tr>
<td><code>stale</code></td>
<td><code>0</code></td>
<td>ms during which cached data is reused without a request; after that it is shown while it revalidates</td>
</tr>
<tr>
<td><code>dedupe</code></td>
<td><code>true</code></td>
<td>loads of the same key share an in-flight request</td>
</tr>
<tr>
<td><code>retry</code></td>
<td><code>0</code></td>
<td>retries after a failure: a count (300 ms × 2ⁿ backoff), or <code>{ count, delay }</code> (delay × 2ⁿ)</td>
</tr>
<tr>
<td><code>refetch</code></td>
<td>none</td>
<td>refetch every <code>ms</code>, paused while the document is hidden</td>
</tr>
<tr>
<td><code>refetchOnFocus</code></td>
<td><code>false</code></td>
<td>refetch when the window regains focus</td>
</tr>
<tr>
<td><code>cache</code></td>
<td>none</td>
<td>on a server-rendered route: <code>'static'</code>, a duration (<code>'5m'</code>) or <code>'user'</code> — see <a href="/server">server rendering</a></td>
</tr>
<tr>
<td><code>then</code></td>
<td>none</td>
<td><code>'user'</code>: render the <code>cache</code> value on the server, then load the user's own in the browser</td>
</tr>
<tr>
<td><code>stream</code></td>
<td>deferred</td>
<td><code>'critical'</code>: the server waits for it before sending the page</td>
</tr>
<tr>
<td><code>live</code></td>
<td><code>false</code></td>
<td><code>true</code>: the server keeps it current, pushing new data for its <code>key</code>; needs a key (<code>QX-LIVE-KEY</code>) unless an api operation keys it — see <a href="/collaboration#live-loads-the-server-keeps-them-current">live loads</a></td>
</tr>
</tbody>
</table></div>
<p>A shared request is aborted only when its last subscriber is gone.</p>
<p><code>stale</code> also reaches the service worker of a <a href="/compress#offline-and-installable---pwa"><code>qatjs compress --pwa</code></a>
build, which keeps each load's GET response. If you pass <code>signal</code> to <code>fetch</code>, as above, a reload
within <code>stale</code> is answered from the worker's cache, and offline the last response is the answer.
(<code>signal.qatStale</code> carries the value. Without <code>--pwa</code> nothing reads it.)</p>
<h2 id="optimistic-updates-mutate">Optimistic updates: <code>mutate</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines, 1 reactive name">6 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gcmV2aWV3cy5xeApleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBSZXZpZXdzKHsgaWQgfSkgewogIGxldCByZXZpZXdzID0gbG9hZCgoKSA9PiBhcGkucmV2aWV3cyhpZCksIHsga2V5OiBbJ3Jldmlld3MnLCBpZF0gfSkKICBjb25zdCBwb3N0ID0gKHRleHQpID0-IHJldmlld3MubXV0YXRlKChsaXN0KSA9PiBbLi4uKGxpc3QgPz8gW10pLCB7IHRleHQgfV0sIGFwaS5hZGRSZXZpZXcoaWQsIHRleHQpKS5jYXRjaCgoKSA9PiB7fSkKICByZXR1cm4gPGJ1dHRvbiBvbjpjbGljaz17KCkgPT4gcG9zdCgnR3JlYXQnKX0-UG9zdCBhIHJldmlldyAoe3Jldmlld3MuZGF0YT8ubGVuZ3RoID8_IDB9KTwvYnV0dG9uPgp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// reviews.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Reviews</span>(<span class="hljs-params">{ id }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="reviews">reviews</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">() =&gt;</span> api.<span class="hljs-title function_"><span class="q-id q-load" data-id="reviews">reviews</span></span>(id), { <span class="hljs-attr">key</span>: [<span class="hljs-string">'reviews'</span>, id] })</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">post</span> = (<span class="hljs-params">text</span>) =&gt; <span class="q-id q-load" data-id="reviews">reviews</span>.<span class="hljs-title function_">mutate</span>(<span class="hljs-function">(<span class="hljs-params">list</span>) =&gt;</span> [...(list ?? []), { text }], api.<span class="hljs-title function_">addReview</span>(id, text)).<span class="hljs-title function_">catch</span>(<span class="hljs-function">() =&gt;</span> {})</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> post('Great')}&gt;Post a review ({<span class="q-id q-load" data-id="reviews">reviews</span>.data?.length ?? 0})<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>reviews</code> load</span></div></div>
<p><code>mutate(fn)</code> shows <code>fn(data)</code> at once, to every load of the key. With a second argument (a promise
or a function returning one), a rejection rolls back to the previous data, sets <code>error</code> and rejects <code>mutate</code>'s own promise
too (catch it, as above, or it is an unhandled rejection); a resolved value other than
<code>undefined</code> becomes the data.</p>
<h2 id="one-spinner-per-page-pending">One spinner per page: <code>pending()</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="9 lines, 2 reactive names">9 lines, 2 reactive names</span><a class="try" href="/play#src=Ly8gZGFzaGJvYXJkLnF4CmltcG9ydCB7IHBlbmRpbmcgfSBmcm9tICdAcWF0anMvbG9hZCcKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERhc2hib2FyZCgpIHsKICBjb25zdCBidXN5ID0gcGVuZGluZygpIC8vIGJlZm9yZSB0aGUgbG9hZHMgYmVsb3cgaXQKICBsZXQgc3RhdHMgPSBsb2FkKCgpID0-IGFwaS5zdGF0cygpKQogIGxldCBmZWVkID0gbG9hZCgoKSA9PiBhcGkuZmVlZCgpKQogIHJldHVybiA8bWFpbj57aWYgKGJ1c3kpfTxkaXYgY2xhc3M9InNwaW5uZXIiIC8-ey9pZn08cD57c3RhdHMuZGF0YT8udXNlcnN9IHVzZXJzPC9wPjwvbWFpbj4KfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// dashboard.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { pending } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/load'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Dashboard</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> busy = <span class="hljs-title function_">pending</span>() <span class="hljs-comment">// before the loads below it</span></span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="stats">stats</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">() =&gt;</span> api.<span class="hljs-title function_"><span class="q-id q-load" data-id="stats">stats</span></span>())</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="feed">feed</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">() =&gt;</span> api.<span class="hljs-title function_"><span class="q-id q-load" data-id="feed">feed</span></span>())</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span>{if (busy)}<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"spinner"</span> /&gt;</span>{/if}<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{<span class="q-id q-load" data-id="stats">stats</span>.data?.users} users<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>stats</code> load</span><span><span class="code-dot q-load" aria-hidden="true"></span><code>feed</code> load</span></div></div>
<p><code>pending()</code> is true while any <code>load</code> in the component's subtree — this component and everything it
renders, nested <code>pending()</code> scopes included — is loading. A load that goes away stops counting.</p>
<h2 id="from-plain-code">From plain code</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { invalidate, prefetch } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/load'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">await</span> <span class="hljs-title function_">prefetch</span>([<span class="hljs-string">'reviews'</span>, <span class="hljs-string">'3'</span>], <span class="hljs-function">() =&gt;</span> api.<span class="hljs-title function_">reviews</span>(<span class="hljs-string">'3'</span>)) <span class="hljs-comment">// fill the cache ahead of use</span></span>
<span class="l"><span class="hljs-title function_">invalidate</span>([<span class="hljs-string">'reviews'</span>, <span class="hljs-string">'3'</span>]) <span class="hljs-comment">// mark stale and refetch for every live load of the key</span></span></code></pre></div>
<h2 id="the-cache-is-per-root">The cache is per root</h2>
<p>The cache is global by default. <code>provide(LoadCache, createCache())</code> (from <code>@qatjs/load</code>) gives a tree
its own. The server renderer does this for every request, so one user's data never reaches another
(see <a href="/server">server rendering</a>).</p>
<h2 id="a-list-a-page-at-a-time-qatjsloadpages">A list a page at a time: <code>@qatjs/load/pages</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="20 lines">20 lines</span><a class="try" href="/play#src=Ly8gb3JkZXJzLnF4CmltcG9ydCB7IHBhZ2VzIH0gZnJvbSAnQHFhdGpzL2xvYWQvcGFnZXMnCmltcG9ydCB7IHZpcnR1YWwgfSBmcm9tICdAcWF0anMvdWkvdmlydHVhbCcKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE9yZGVycygpIHsKICBjb25zdCBvcmRlcnMgPSBwYWdlcyhbJ29yZGVycyddLCAoY3Vyc29yLCB7IHNpZ25hbCB9KSA9PiBhcGkub3JkZXJzLmxpc3QoeyBjdXJzb3IsIHNpZ25hbCB9KSkKICBjb25zdCB2ID0gdmlydHVhbChvcmRlcnMuaXRlbXMsIHsgc2l6ZTogNDggfSkKICBsZXQgc2Nyb2xsZXIKICBtb3VudCgoKSA9PiB2LmF0dGFjaChzY3JvbGxlcikpCiAgLy8gdGhlIHdpbmRvdyBuZWFyIHRoZSBlbmQ6IHRoZSBuZXh0IHBhZ2UgKG5vbmUgd2hpbGUgb25lIGlzIG9uIGl0cyB3YXkpCiAgZWZmZWN0KCgpID0-IHYubGFzdCA-IG9yZGVycy5pdGVtcy5sZW5ndGggLSAyMCAmJiBvcmRlcnMuaGFzTmV4dCgpICYmIG9yZGVycy5uZXh0KCkpCiAgcmV0dXJuICgKICAgIDxkaXYgcmVmPXtzY3JvbGxlcn0gY2xhc3M9Imxpc3QiPgogICAgICA8ZGl2IHN0eWxlOmhlaWdodD17di50b3RhbCArICdweCd9IHN0eWxlOnBvc2l0aW9uPSJyZWxhdGl2ZSI-CiAgICAgICAge2ZvciAoY29uc3QgbyBvZiB2KX08ZGl2IGNsYXNzPSJyb3ciPntvLm5hbWV9PC9kaXY-ey9mb3J9CiAgICAgIDwvZGl2PgogICAgICB7aWYgKG9yZGVycy5sb2FkaW5nKX08cCByb2xlPSJzdGF0dXMiPkxvYWRpbmfigKY8L3A-ey9pZn0KICAgIDwvZGl2PgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// orders.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { pages } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/load/pages'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { virtual } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/ui/virtual'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Orders</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> orders = <span class="hljs-title function_">pages</span>([<span class="hljs-string">'orders'</span>], <span class="hljs-function">(<span class="hljs-params">cursor, { signal }</span>) =&gt;</span> api.<span class="hljs-property">orders</span>.<span class="hljs-title function_">list</span>({ cursor, signal }))</span>
<span class="l">  <span class="hljs-keyword">const</span> v = <span class="hljs-title function_">virtual</span>(orders.<span class="hljs-property">items</span>, { <span class="hljs-attr">size</span>: <span class="hljs-number">48</span> })</span>
<span class="l">  <span class="hljs-keyword">let</span> scroller</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> v.<span class="hljs-title function_">attach</span>(scroller))</span>
<span class="l">  <span class="hljs-comment">// the window near the end: the next page (none while one is on its way)</span></span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">effect</span></span>(<span class="hljs-function">() =&gt;</span> v.<span class="hljs-property">last</span> &gt; orders.<span class="hljs-property">items</span>.<span class="hljs-property">length</span> - <span class="hljs-number">20</span> &amp;&amp; orders.<span class="hljs-title function_">hasNext</span>() &amp;&amp; orders.<span class="hljs-title function_">next</span>())</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{scroller}</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"list"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">style:height</span>=<span class="hljs-string">{v.total</span> + '<span class="hljs-attr">px</span>'} <span class="hljs-attr">style:position</span>=<span class="hljs-string">"relative"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {for (const o of v)}<span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"row"</span>&gt;</span>{o.name}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span>{/for}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (orders.loading)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"status"</span>&gt;</span>Loading…<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<p><code>fetch(cursor)</code> answers <code>{ items, next?, prev? }</code>. The first page is an ordinary load: cached by
its key, rendered on the server and resumed. Pages after it (<code>next()</code>) and before it (<code>prev()</code>) are
added to <code>items</code>, one deep store, so a page arrives as element changes, not as a new list. A virtual
window and a delta-mode chain over <code>items</code> redo only what is new. A new key (or <code>reload()</code>) starts
the list again; a page still on its way from the list before is dropped. Only the first page's
<code>fetch</code> gets the load's <code>signal</code>: a later page gets <code>{}</code>, so it is not aborted with the key or the
component (it is the user's to stop, and its result is dropped if the list started again). A later page that fails rejects its <code>next()</code>; <code>error()</code> is the first page's.
<code>loading</code> is true while any page is on its way. In <code>.qx</code>, <code>loading</code>, <code>data</code> and <code>error</code> read as a
load's do; <code>items</code> is a deep store, read as it is. 400 B.</p>
<h2 id="a-store-changed-at-once-undone-if-refused-qatjsloadoptimistic">A store changed at once, undone if refused: <code>@qatjs/load/optimistic</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="9 lines">9 lines</span><a class="try" href="/play#src=Ly8gb3JkZXIucXgKaW1wb3J0IHsgb3B0aW1pc3RpYyB9IGZyb20gJ0BxYXRqcy9sb2FkL29wdGltaXN0aWMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBPcmRlcih7IG9yZGVyIH0pIHsKICBjb25zdCBjYW5jZWwgPSAoKSA9PgogICAgb3B0aW1pc3RpYyhvcmRlciwgKG8pID0-IChvLnN0YXR1cyA9ICdDYW5jZWxsZWQnKSwgKCkgPT4gYXBpLm9yZGVycy51cGRhdGUoeyBpZDogb3JkZXIuaWQsIHN0YXR1czogJ0NhbmNlbGxlZCcgfSkpCiAgICAgIC5jYXRjaCgoKSA9PiB0b2FzdCh7IHRpdGxlOiAnTm90IGNhbmNlbGxlZCcsIGtpbmQ6ICdlcnJvcicgfSkpCiAgcmV0dXJuIDxidXR0b24gb246Y2xpY2s9e2NhbmNlbH0-Q2FuY2VsICh7b3JkZXIuc3RhdHVzfSk8L2J1dHRvbj4KfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// order.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { optimistic } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/load/optimistic'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Order</span>(<span class="hljs-params">{ order }</span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">cancel</span> = (<span class="hljs-params"></span>) =&gt;</span>
<span class="l">    <span class="hljs-title function_">optimistic</span>(order, <span class="hljs-function">(<span class="hljs-params">o</span>) =&gt;</span> (o.<span class="hljs-property">status</span> = <span class="hljs-string">'Cancelled'</span>), <span class="hljs-function">() =&gt;</span> api.<span class="hljs-property">orders</span>.<span class="hljs-title function_">update</span>({ <span class="hljs-attr">id</span>: order.<span class="hljs-property">id</span>, <span class="hljs-attr">status</span>: <span class="hljs-string">'Cancelled'</span> }))</span>
<span class="l">      .<span class="hljs-title function_">catch</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">toast</span>({ <span class="hljs-attr">title</span>: <span class="hljs-string">'Not cancelled'</span>, <span class="hljs-attr">kind</span>: <span class="hljs-string">'error'</span> }))</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{cancel}</span>&gt;</span>Cancel ({order.status})<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p><code>mutate</code> replaces a load's data. <code>optimistic</code> writes into a deep store: a <code>state</code>, a store's field,
or one row of a list. <code>draft</code> writes through a proxy that records each write's inverse. If
<code>commit</code> rejects, exactly those writes are undone, in reverse; a write made meanwhile by someone
else stays. If the response contradicts a value the draft wrote, that is a conflict: the draft is
undone and the server's values are taken. Otherwise the server's values are merged in. Two drafts of
one field in flight at once cannot both be undone correctly, so let one save run at a time (the
explore corpus's <code>08-optimistic</code> shows the race and this fix). 380 B.</p>
<h2 id="retries-qatjsloadretry">Retries: <code>@qatjs/load/retry</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines, 1 reactive name">6 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { retry } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/load/retry'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="orders">orders</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-title function_">retry</span>(<span class="hljs-function">(<span class="hljs-params">{ signal }</span>) =&gt;</span> api.<span class="hljs-property"><span class="q-id q-load" data-id="orders">orders</span></span>.<span class="hljs-title function_">list</span>({}, { signal }), { <span class="hljs-attr">count</span>: <span class="hljs-number">4</span>, <span class="hljs-attr">when</span>: <span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> e.<span class="hljs-property">status</span> &gt;= <span class="hljs-number">500</span> }))</span>
<span class="l"><span class="hljs-keyword">await</span> <span class="hljs-title function_">retry</span>(api.<span class="hljs-property"><span class="q-id q-load" data-id="orders">orders</span></span>.<span class="hljs-property">replace</span>, { <span class="hljs-attr">write</span>: <span class="hljs-literal">true</span> })({ id, body }) <span class="hljs-comment">// PUT: retried</span></span>
<span class="l"><span class="hljs-keyword">await</span> <span class="hljs-title function_">retry</span>(api.<span class="hljs-property"><span class="q-id q-load" data-id="orders">orders</span></span>.<span class="hljs-property">create</span>, { <span class="hljs-attr">write</span>: <span class="hljs-literal">true</span> })({ body }) <span class="hljs-comment">// POST: tried once</span></span>
<span class="l"><span class="hljs-keyword">await</span> <span class="hljs-title function_">retry</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">fetch</span>(url, { <span class="hljs-attr">method</span>: <span class="hljs-string">'PUT'</span>, body }), { <span class="hljs-attr">write</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">idempotent</span>: <span class="hljs-literal">true</span> })() <span class="hljs-comment">// said so: retried</span></span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>orders</code> load</span></div></div>
<p><code>count</code> retries (default 3), <code>backoff: 'exponential'</code> (delay × 2ⁿ, from <code>delay</code>, default 300 ms)
or a fixed number of ms, each wait jittered (half to all of it, so many clients do not retry in
step). <code>when(err, attempt)</code> decides per error. The load's signal stops it, even mid-wait. A write
(<code>write: true</code>) is retried only if it is idempotent: <code>idempotent: true</code>, or a <code>qatjs api</code> operation
that is idempotent (GET, PUT, DELETE, or one the document marks <code>x-idempotent: true</code>; each
operation carries <code>.idempotent</code>) passed to <code>retry</code> itself, as above, with its parameters given to
the function <code>retry</code> returns. An arrow carries no mark: a write in one is tried once unless it
says <code>idempotent: true</code>. 389 B.</p>
<h2 id="an-app-with-a-tanstack-queryclient-qatjstanstack-query">An app with a TanStack QueryClient: <code>@qatjs/tanstack-query</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// main.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">QueryClient</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@tanstack/query-core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { queryClient } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/tanstack-query'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">queryClient</span>(<span class="hljs-keyword">new</span> <span class="hljs-title class_">QueryClient</span>())</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="7 lines">7 lines</span><a class="try" href="/play#src=Ly8gcHJvZHVjdHMucXgKaW1wb3J0IHsgcXVlcnkgfSBmcm9tICdAcWF0anMvdGFuc3RhY2stcXVlcnknCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9kdWN0cyh7IHBhZ2UgfSkgewogIGNvbnN0IHByb2R1Y3RzID0gcXVlcnkoKHsgc2lnbmFsIH0pID0-IGFwaS5wcm9kdWN0cyh7IHBhZ2UgfSwgeyBzaWduYWwgfSksIHsga2V5OiBbJ3Byb2R1Y3RzJywgcGFnZV0gfSkKICByZXR1cm4gPHA-e3Byb2R1Y3RzLmxvYWRpbmcgPyAnTG9hZGluZ-KApicgOiBgJHtwcm9kdWN0cy5kYXRhPy5sZW5ndGh9IHByb2R1Y3RzYH08L3A-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// products.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { query } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/tanstack-query'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Products</span>(<span class="hljs-params">{ page }</span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> products = <span class="hljs-title function_">query</span>(<span class="hljs-function">(<span class="hljs-params">{ signal }</span>) =&gt;</span> api.<span class="hljs-title function_">products</span>({ page }, { signal }), { <span class="hljs-attr">key</span>: [<span class="hljs-string">'products'</span>, page] })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{products.loading ? 'Loading…' : \`\${products.data?.length} products\`}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p><code>query()</code> has load's shape (<code>loading</code>, <code>data</code>, <code>error</code>, <code>reload</code>, <code>mutate</code>), and <code>pending()</code> counts
it. Its data lives in the QueryClient, so it is shared with whatever already reads and writes that
client: a React island, <code>queryClient.invalidateQueries(…)</code>, TanStack's devtools and persisters.
TanStack's rules apply where the two differ: a query refetches when its key changes, not when what
<code>fn</code> reads changes. In <code>.qx</code> its <code>loading</code>, <code>data</code> and <code>error</code> read as a load's do; in <code>.ts</code> and
<code>.tsx</code> they are called (<code>products.data()</code>).</p>
<p><strong>Which to use.</strong> <code>load</code> by default: it is in the first-party 15 kB (14.89 kB by <code>pnpm size</code>), keyed by structural equality, server
rendered and resumed, with <code>pending()</code>, <code>mutate</code>, <code>stale</code>, <code>dedupe</code>. Use <code>@qatjs/tanstack-query</code> when
the app already has a QueryClient that other code shares: a migration from React Query, a React
island beside Qat pages, or TanStack's persisters and devtools. It costs @tanstack/query-core's
client and observer (8.8 kB gzip) plus 1.1 kB.</p>
<h2 id="against-tanstack-query">Against TanStack Query</h2>
<p>TanStack Query 5.104 (<code>@tanstack/query-core</code>), its features as its docs list them, against <code>load</code>
and its three entries. &quot;Gap closed&quot; marks what was added after the first comparison.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Feature</th>
<th>Qat</th>
<th>TanStack Query 5.104</th>
</tr>
</thead>
<tbody>
<tr>
<td>a shared cache by key, structural</td>
<td>yes (<code>key</code>)</td>
<td>yes</td>
</tr>
<tr>
<td>stale-while-revalidate, <code>stale</code></td>
<td>yes</td>
<td>yes (<code>staleTime</code>)</td>
</tr>
<tr>
<td>dedupe</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>refetch on an interval, on focus</td>
<td>yes (<code>refetch</code>, <code>refetchOnFocus</code>)</td>
<td>yes</td>
</tr>
<tr>
<td>invalidate, prefetch</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>retry with backoff</td>
<td>yes: <code>retry</code> (count, delay); <strong>gap closed:</strong> <code>@qatjs/load/retry</code> adds jitter, <code>when</code>, abort mid-wait, writes only when idempotent</td>
<td>yes (count, delay function; mutations not retried by default)</td>
</tr>
<tr>
<td>optimistic update of a load's data</td>
<td>yes (<code>mutate</code>, rolled back)</td>
<td>yes (<code>onMutate</code>, the app rolls back)</td>
</tr>
<tr>
<td>optimistic update of a store, exact undo</td>
<td><strong>gap closed:</strong> <code>@qatjs/load/optimistic</code> (the writes' inverse, a conflict undone)</td>
<td>no: the app keeps the previous value</td>
</tr>
<tr>
<td>infinite / cursor queries</td>
<td><strong>gap closed:</strong> <code>@qatjs/load/pages</code> (bidirectional, one deep store, a virtual window drives it)</td>
<td>yes (<code>InfiniteQueryObserver</code>, pages as an array of arrays)</td>
</tr>
<tr>
<td>a loading flag per subtree</td>
<td>yes (<code>pending()</code>)</td>
<td>different: <code>useIsFetching</code> counts the whole client</td>
</tr>
<tr>
<td>server render and resume</td>
<td>yes (the first page too)</td>
<td>yes (dehydrate / hydrate, by hand)</td>
</tr>
<tr>
<td>abort on unmount</td>
<td>yes</td>
<td>yes (when the function reads the signal)</td>
</tr>
<tr>
<td>garbage collection of unused entries</td>
<td>different: the cache is per root (per request on the server)</td>
<td>yes (<code>gcTime</code>)</td>
</tr>
<tr>
<td>persisters (localStorage, IndexedDB)</td>
<td>different: <code>store({ persist })</code> for state; a load's cache is not persisted</td>
<td>yes (plugins)</td>
</tr>
<tr>
<td>devtools</td>
<td>yes (<code>__qat.explain()</code> lists the cache; @qatjs/devtools)</td>
<td>yes (a panel)</td>
</tr>
<tr>
<td>offline mutation queue</td>
<td>different: <code>@qatjs/form/offline</code> queues form submissions</td>
<td>yes (paused mutations)</td>
</tr>
<tr>
<td>use TanStack's own cache</td>
<td><strong>gap closed:</strong> <code>@qatjs/tanstack-query</code></td>
<td>—</td>
</tr>
</tbody>
</table></div>
`,toc:[{level:2,id:`reloading-reload`,text:`Reloading: reload()`},{level:2,id:`shared-data-key`,text:`Shared data: key`},{level:2,id:`optimistic-updates-mutate`,text:`Optimistic updates: mutate`},{level:2,id:`one-spinner-per-page-pending`,text:`One spinner per page: pending()`},{level:2,id:`from-plain-code`,text:`From plain code`},{level:2,id:`the-cache-is-per-root`,text:`The cache is per root`},{level:2,id:`a-list-a-page-at-a-time-qatjsloadpages`,text:`A list a page at a time: @qatjs/load/pages`},{level:2,id:`a-store-changed-at-once-undone-if-refused-qatjsloadoptimistic`,text:`A store changed at once, undone if refused: @qatjs/load/optimistic`},{level:2,id:`retries-qatjsloadretry`,text:`Retries: @qatjs/load/retry`},{level:2,id:`an-app-with-a-tanstack-queryclient-qatjstanstack-query`,text:`An app with a TanStack QueryClient: @qatjs/tanstack-query`},{level:2,id:`against-tanstack-query`,text:`Against TanStack Query`}]};export{e as default};
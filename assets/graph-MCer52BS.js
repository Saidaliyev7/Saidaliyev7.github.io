var e={slug:`graph`,title:`The program graph`,description:`The compiler already knows what each component declares, what reads each signal and what each handler writes. The program graph is that knowledge for the…`,html:`<h1 id="the-program-graph">The program graph</h1>
<p>The compiler already knows what each component declares, what reads each signal and what each
handler writes. The program graph is that knowledge for the whole app, in one versioned file,
so that a tool reads the graph instead of reading the source.</p>
<ul>
<li><code>qatjs compress</code> writes <code>dist/graph.json</code>, and a slice per route under <code>dist/graph/</code>.</li>
<li><code>qatjs dev</code> keeps <code>.qat/graph.json</code>, updated on every transform (a file's part is replaced, the
rest stays).</li>
<li><code>qatjs graph</code> prints a part of it; <code>@qatjs/graph</code> reads it.</li>
</ul>
<h2 id="what-is-in-it">What is in it</h2>
<p><strong>Nodes</strong> — the modules, components and their props, signals (<code>state</code>, <code>derived</code>, store fields,
module <code>signal</code>/<code>computed</code>), <code>load</code>s, <code>form</code>s, effects, watches and mounts, template blocks
(<code>{if}</code>, <code>{for}</code>, <code>{switch}</code>, <code>{try}</code>), bound DOM nodes, event handlers, declared events,
<code>provide</code>/<code>inject</code>, routes, chunks and federation exposes. Each has its source span
(<code>[line, col, endLine, endCol]</code> in the <code>.qx</code> or <code>.tsx</code> file) and <code>in</code>, what declares it.</p>
<p><strong>Edges</strong> — <code>[from, kind, to]</code>:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>kind</th>
<th>from → to</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>reads</code></td>
<td>a DOM node, block, derived value, load, effect, watch or child prop → the signal it depends on</td>
</tr>
<tr>
<td><code>writes</code></td>
<td>a handler, effect, mount or store action → the state it assigns</td>
</tr>
<tr>
<td><code>calls</code></td>
<td>a handler → the load it reloads, the form it submits, the action or event it calls</td>
</tr>
<tr>
<td><code>renders</code></td>
<td>a component or route → a component (a route: its layouts and page)</td>
</tr>
<tr>
<td><code>catches</code></td>
<td>a route → its <code>catch:</code> pages (they render on an error, loaded then)</td>
</tr>
<tr>
<td><code>imports</code></td>
<td>a module → a module (a route → a remote's expose)</td>
</tr>
<tr>
<td><code>emits</code></td>
<td>a child's event → the parent's handler for it</td>
</tr>
<tr>
<td><code>provides</code></td>
<td>a <code>provide</code> → each <code>inject</code> of the same key</td>
</tr>
<tr>
<td><code>chunk</code></td>
<td>a route → the chunks of what it renders (graph.json; a chunk <code>imports</code> the chunks it loads, and the entry's chunks are <code>entry: true</code>: together, the route's initial set)</td>
</tr>
</tbody>
</table></div>
<p>A route node carries its <code>path</code>, and <code>budget</code> when <code>page(p, { budget })</code> sets one (bytes, gzip).
<code>qatjs budget</code> reads both (<a href="/compress#build-and-field-side-by-side-qatjs-budget">compress.md</a>).</p>
<p>Edges across files are resolved: a store field read in five components has five readers, and an
event emitted three components down reaches the handler at the top.</p>
<p><strong>Handlers</strong> carry their <em>write set</em> (<code>writes</code>) and <em>call set</em> (<code>calls</code>). Bodies are opaque beyond
that: a local function the handler calls is followed, nothing else.</p>
<p><strong>Value domains</strong> (<code>domain</code>) — per signal, from its declaration: <code>['false', 'true']</code>, union
members (<code>state&lt;'grid' | 'list'&gt;</code>), <code>['null', 'non-null']</code>, a <code>load</code>'s
<code>idle | pending | ready | error</code>, a <code>form</code>'s <code>pristine | dirty | submitting | submitted | invalid</code>;
anything else is <code>'opaque'</code>. Nothing at runtime depends on it.</p>
<p>A type argument made only of primitives (the one that makes <code>state&lt;T&gt;</code> a plain signal,
<a href="/reactivity">reactivity.md</a>) gives its members as written, with a primitive kind for each
keyword: <code>state&lt;number | null&gt;</code> is <code>['number', 'null']</code>, <code>state&lt;string&gt;</code> is <code>['string']</code>,
<code>state&lt;1 | 2 | bigint&gt;</code> is <code>['1', '2', 'bigint']</code>. A kind (<code>number</code>, <code>string</code>, <code>bigint</code>,
<code>symbol</code>) stands for every value of it, and a literal it covers is left out (<code>'a' | string</code> is
<code>['string']</code>); <code>undefined</code> and <code>void</code> are <code>null</code>. A type with an object member stays
<code>['null', 'non-null']</code> or <code>'opaque'</code>.</p>
<h2 id="ids">Ids</h2>
<p>An id is the file's path from the app (always with <code>/</code>) and the declaration:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="9 lines">9 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">src/pages/cart.qx                      the module</span>
<span class="l">src/pages/cart.qx#Cart                 a component</span>
<span class="l">src/pages/cart.qx#Cart.count           its state</span>
<span class="l">src/stores/cart.js#cart.items          a store field</span>
<span class="l">src/pages/cart.qx#Cart.emit:remove     a declared event</span>
<span class="l">src/pages/cart.qx#Cart.on:click&lt;button&gt;    a handler; the second of its name is …#2</span>
<span class="l">src/pages/cart.qx#Cart.{if}            a block; Cart.&lt;p&gt; a bound DOM node; Cart.effect, Cart.provide:Theme</span>
<span class="l">src/routes.js#/cart                    a route</span>
<span class="l">chunk:cart                             a chunk (its name, not its hashed file)</span></code></pre></div>
<p>Ids are names, never positions: an edit elsewhere renames nothing, so a diff between two builds
shows what changed. Moving a file changes the path part of its ids and nothing else. In <code>qatjs dev</code>,
<code>__qat.explain(element)</code> gives the same ids (<code>id</code>, each signal's <code>id</code>, <code>ownerIds</code>), so what is on
screen and the graph join by id.</p>
<h2 id="the-route-slices">The route slices</h2>
<p>For code that runs in production (devtools through <code>report()</code>, a version switch), <code>compress</code>
writes the graph in small files under <code>dist/graph/</code>. <code>graph.json</code> itself is a dev and CI file;
nothing loads it in the browser.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>file</th>
<th>holds</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>graph/index.json</code></td>
<td>a node per route (its id, <code>path</code> and the <code>file</code> of its slice), then a node per chunk (<code>chunk:&lt;name&gt;</code> and the <code>file</code> of its part): the map from chunk name to hashed part, as the import map is for the JavaScript chunks. The one name without a hash, as <code>index.html</code> is for the JavaScript</td>
</tr>
<tr>
<td><code>graph/routes/&lt;route&gt;-&lt;hash&gt;.json</code></td>
<td>a route's slice: the route and its initial chunk set, the chunks by name only. Small, since it holds no chunk's contents: 198 B gzip at most on examples/shop, 404 B on a route of the generated 300-component scale app (<code>qatjs compress</code>, 2026-11-07); nothing caps it</td>
</tr>
<tr>
<td><code>graph/chunks/&lt;chunk&gt;-&lt;hash&gt;.json</code></td>
<td>a chunk's part: the ids and kinds of what its modules declare and the edges they make (<code>modules</code>: which modules). Shared by every route that loads the chunk, as the JavaScript chunks are</td>
</tr>
</tbody>
</table></div>
<p><strong>Named by content, kept as the JavaScript is.</strong> A part's and a slice's name ends in 8 characters
of its sha256 (base64url). An edit renames the parts whose modules changed and rewrites the
index, which maps the chunks to them. A slice changes only when its route's chunk set does: a
structural edit to a component every route shows (a new <code>state</code> in the header) writes its part,
<code>graph.json</code> and the index, not a thousand slices. Everything else keeps its name and its bytes,
so a cache keeps it. A build removes what the last build wrote under <code>dist/graph/</code> and this one
no longer names, as it prunes <code>assets/</code>. <code>proof.json</code> lists every file.</p>
<p><strong>Served as <code>manifest.json</code> is.</strong> <code>graph/index.json</code> is the one file a deploy changes under a
name it keeps, so it is revalidated on every use: <code>qatjs preview</code> and the node adapter send it
<code>cache-control: no-cache</code> (as they send <code>manifest.json</code> and the pages), the service worker of
<code>--pwa</code> does not precache it, and a CDN in front of the app gives it the short TTL (or the purge on
deploy) it gives <code>manifest.json</code>. The parts and slices are hashed: <code>immutable</code>, cached for a year,
as <code>assets/</code> is.</p>
<p><strong>Load lazily.</strong> A runtime consumer fetches only what it needs, when it needs it:</p>
<ul>
<li><strong>The devtools</strong>, when opened: <code>graph/index.json</code>, then the current route's slice, then the
parts the index maps that slice's chunks to. Another route's slice loads when it is shown. A
part already loaded under the same name is the same bytes, so it is not fetched again.</li>
<li><strong>A version transition</strong> (a deployed build replacing the running one): the new build's
<code>graph/index.json</code>. A chunk whose part <code>file</code> is the same in the old and the new index did not
change; the route's slice is fetched again only when its <code>file</code> differs (its chunk set changed).
Only the parts whose names differ are fetched and compared.</li>
</ul>
<p>The slices are schema <code>graph</code> v2. A v1 build (before D207) has no chunk nodes in its index, and
its slices' chunk nodes carry their parts' <code>file</code>: a reader takes the index's file, else the
slice's. <code>readManifest()</code> reads v1 as v2 (the same data).</p>
<h2 id="qatjs-graph"><code>qatjs graph</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs graph                              <span class="hljs-comment"># counts by kind</span></span>
<span class="l">qatjs graph --component Cart             <span class="hljs-comment"># the component, what it declares, every edge in or out</span></span>
<span class="l">qatjs graph --signal cart.items          <span class="hljs-comment"># who reads it, who writes it</span></span>
<span class="l">qatjs graph --route /checkout --mermaid  <span class="hljs-comment"># as a Mermaid graph, for docs and pull requests</span></span>
<span class="l">qatjs graph --signal cart.items --json   <span class="hljs-comment"># the nodes and edges</span></span></code></pre></div>
<p>It reads <code>dist/graph.json</code>, else <code>.qat/graph.json</code>, else makes the graph from the source (the
same compile; nothing is written). <code>--from &lt;file&gt;</code> reads another.</p>
<h2 id="qatjsgraph"><code>@qatjs/graph</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="10 lines">10 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-keyword">import</span> { readFileSync } <span class="hljs-keyword">from</span> <span class="hljs-string">'node:fs'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { diff, merge, readGraph } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/graph'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> g = <span class="hljs-title function_">readGraph</span>(<span class="hljs-title function_">readFileSync</span>(<span class="hljs-string">'dist/graph.json'</span>, <span class="hljs-string">'utf8'</span>))</span>
<span class="l">g.<span class="hljs-title function_">readers</span>(<span class="hljs-string">'src/stores/cart.js#cart.items'</span>) <span class="hljs-comment">// what reads it (or, for a store, any of its fields)</span></span>
<span class="l">g.<span class="hljs-title function_">writers</span>(<span class="hljs-string">'src/stores/cart.js#cart.items'</span>) <span class="hljs-comment">// the handlers, effects and actions that assign it</span></span>
<span class="l">g.<span class="hljs-title function_">reach</span>(<span class="hljs-string">'src/routes.js#/checkout'</span>)         <span class="hljs-comment">// everything the route renders, reads and calls</span></span>
<span class="l">g.<span class="hljs-title function_">find</span>(<span class="hljs-string">'cart.items'</span>)                       <span class="hljs-comment">// the nodes a short name may mean</span></span>
<span class="l"><span class="hljs-title function_">diff</span>(before, after)                        <span class="hljs-comment">// nodes added, removed and changed (by field), edges added and removed</span></span>
<span class="l"><span class="hljs-title function_">merge</span>(shell, remote)                       <span class="hljs-comment">// a federation: a remote's ids get its name, its exposes meet the shell's</span></span></code></pre></div>
<p><code>readGraph(json, { validate: true })</code> checks the file against its schema (<code>graph</code> in
<code>@qatjs/schemas</code>) first.</p>
`,toc:[{level:2,id:`what-is-in-it`,text:`What is in it`},{level:2,id:`ids`,text:`Ids`},{level:2,id:`the-route-slices`,text:`The route slices`},{level:2,id:`qatjs-graph`,text:`qatjs graph`},{level:2,id:`qatjsgraph`,text:`@qatjs/graph`}]};export{e as default};
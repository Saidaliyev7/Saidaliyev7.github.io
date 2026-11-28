var e={slug:`collaboration`,title:`Collaboration`,description:`State that several people share and that merges after time offline; loads the server keeps current; and changes you try before you make them. Everything…`,html:`<h1 id="collaboration">Collaboration</h1>
<p>State that several people share and that merges after time offline; loads the server keeps
current; and changes you try before you make them. Everything here is opt-in,
and nothing in it sends data anywhere but your own server.</p>
<h2 id="shared-documents-qatjscoresync">Shared documents: <code>@qatjs/core/sync</code></h2>
<p><code>shared(initial, { room })</code> is a deep store that everyone in <code>room</code> shares. You read and write it
as you would a deep <code>state</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/todos.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { shared } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/sync'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> todos = <span class="hljs-title function_">shared</span>([], { <span class="hljs-attr">room</span>: <span class="hljs-string">'todos'</span> })</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="25 lines, 1 reactive name">25 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gc3JjL2FwcC5xeAppbXBvcnQgeyByb29tIH0gZnJvbSAnQHFhdGpzL2NvcmUvc3luYycKaW1wb3J0IHsgdG9kb3MgfSBmcm9tICcuL3RvZG9zLmpzJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQXBwKCkgewogIGxldCB0ZXh0ID0gc3RhdGUoJycpCiAgY29uc3QgciA9IHJvb20odG9kb3MpCiAgcmV0dXJuICgKICAgIDxtYWluPgogICAgICA8cCBjbGFzcz0ic3RhdHVzIj57ci5zdGF0dXMoKX17ci5wZW5kaW5nKCkgPyBgIMK3ICR7ci5wZW5kaW5nKCl9IHRvIHNlbmRgIDogJyd9PC9wPgogICAgICA8Zm9ybSBvbjpzdWJtaXR8cHJldmVudD17KCkgPT4gdG9kb3MucHVzaCh7IHRleHQsIGRvbmU6IGZhbHNlIH0pfT4KICAgICAgICA8aW5wdXQgYXJpYS1sYWJlbD0iTmV3IHRvZG8iIGJpbmQ6dmFsdWU9e3RleHR9IC8-CiAgICAgIDwvZm9ybT4KICAgICAgPHVsPgogICAgICAgIHtmb3IgKGNvbnN0IHQgb2YgdG9kb3MpfQogICAgICAgICAgPGxpIGtleT17dH0-PGlucHV0IHR5cGU9ImNoZWNrYm94IiBjaGVja2VkPXt0LmRvbmV9IG9uOmNoYW5nZT17KGUpID0-ICh0LmRvbmUgPSBlLmN1cnJlbnRUYXJnZXQuY2hlY2tlZCl9IC8-IHt0LnRleHR9PC9saT4KICAgICAgICB7L2Zvcn0KICAgICAgPC91bD4KICAgIDwvbWFpbj4KICApCn0KCjxzdHlsZT4KLnN0YXR1cyB7IGNvbG9yOiAjNTU1OyB9Cjwvc3R5bGU-Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// src/app.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { room } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/sync'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { todos } <span class="hljs-keyword">from</span> <span class="hljs-string">'./todos.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">App</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="text">text</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> r = <span class="hljs-title function_">room</span>(todos)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"status"</span>&gt;</span>{r.status()}{r.pending() ? \` · \${r.pending()} to send\` : ''}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">on:submit</span>|<span class="hljs-attr">prevent</span>=<span class="hljs-string">{()</span> =&gt;</span> todos.push({ <span class="q-id q-state" data-id="text">text</span>, done: false })}&gt;</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"New todo"</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{text}</span> /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {for (const t of todos)}</span></span>
<span class="l"><span class="language-xml">          <span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{t}</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">"checkbox"</span> <span class="hljs-attr">checked</span>=<span class="hljs-string">{t.done}</span> <span class="hljs-attr">on:change</span>=<span class="hljs-string">{(e)</span> =&gt;</span> (t.done = e.currentTarget.checked)} /&gt; {t.text}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {/for}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span>
<span class="l"></span>
<span class="l">&lt;style&gt;</span>
<span class="l">.<span class="hljs-property">status</span> { <span class="hljs-attr">color</span>: #<span class="hljs-number">555</span>; }</span>
<span class="l">&lt;/style&gt;</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>text</code> state</span></div></div>
<p>Each write is an operation. Your app's relay passes it to everyone in the room. Writes made offline
queue up (<code>r.pending()</code>); on reconnect they are sent, and what others wrote meanwhile comes in.
Every client ends with the same document.</p>
<p>It covers lists and maps. For rich text, which several people edit at once, use the Yjs adapter,
<code>@qatjs/sync-yjs</code>: it carries a Yjs document through the same relay, its texts and maps as signals.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/notes.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { yjs } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/sync-yjs'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> notes = <span class="hljs-title function_">yjs</span>(<span class="hljs-string">'notes-7'</span>)</span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> body = notes.<span class="hljs-title function_">text</span>(<span class="hljs-string">'body'</span>) <span class="hljs-comment">// body.y.insert(0, 'Hi'); body.value() is the text</span></span></code></pre></div>
<p>How concurrent writes merge:</p>
<ul>
<li><strong>An object</strong> is a map of last-writer-wins registers. If two people write one key at once, the
later write wins. <code>delete</code> is a write too. Keys keep the order they arrived in, which can differ
between clients; when order matters, use an array.</li>
<li><strong>An array</strong> is a sequence. An insert lands right after the element it was made after;
concurrent inserts at the same place come newest first. A removed element leaves a tombstone, so
an insert made after it keeps its place. <code>a[i] = v</code> replaces that element, and a concurrent
removal wins over it.</li>
<li><strong>A value you write is copied in.</strong> Its objects and arrays become parts of the document, so
editing your original afterwards changes nothing.</li>
</ul>
<p>The CRDT is Qat's own. Yjs 13.6.33 is 28.1 kB gzip, minified and bundled whole; Loro and
Automerge ship their CRDT as WASM, over 1 MB. <code>@qatjs/core/sync</code> is 2.85 kB gzip with its CRDT
(918 B of that; <code>pnpm size</code>).</p>
<p>A document made in a component leaves with it: its connection closes when the component is
disposed. One made in a module lives as long as the page. A list takes a write at an index or to
its <code>length</code>; any other property (<code>list.total = 1</code>) is a <code>TypeError</code>.</p>
<h3 id="options">Options</h3>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Option</th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>room</code></td>
<td>the room's name: everyone who opens it shares one document</td>
</tr>
<tr>
<td><code>version</code></td>
<td>the document's version (default 1); see below</td>
</tr>
<tr>
<td><code>migrate</code></td>
<td><code>{ 2: (doc) =&gt; … }</code>: run by one client of that version, its writes sent as one migration</td>
</tr>
<tr>
<td><code>persist: 'local'</code></td>
<td>keep the document and its queued writes in localStorage, so a reload offline keeps them. The room open in two tabs shares that record: each tab holds the other's unsent writes too, and they see each other offline. A storage that is full or refused is not written to; the document goes on</td>
</tr>
<tr>
<td><code>url</code></td>
<td>the relay, if not this origin's <code>/__qat/sync</code></td>
</tr>
</tbody>
</table></div>
<h3 id="versions">Versions</h3>
<p>A room has a version. The first client of a newer version raises it, and one client of that
version runs its <code>migrate</code> steps: the relay asks the first one to join, and the next one if that
client leaves before it has migrated. The steps' writes travel as one migration, and the relay
keeps the first migration of a version. Two clients that migrated at once (one of them offline,
say, while the relay restarted) do not both count: the later one is refused, and its client undoes
it. A step runs once per room, so it does not need to check whether it ran already. Clients of an
older version, and any that join later, are <code>outdated</code>: they stop merging, so an old shape never
mixes with a new one.</p>
<p>A restarted relay keeps what it saved, which can be less than it had. Each client then sends back
the whole log it holds, so what the relay lost comes back from the clients that have it.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="8 lines">8 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/board.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { shared } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/sync'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> board = <span class="hljs-title function_">shared</span>({ <span class="hljs-attr">title</span>: <span class="hljs-string">''</span>, <span class="hljs-attr">cards</span>: [] }, {</span>
<span class="l">  <span class="hljs-attr">room</span>: <span class="hljs-string">'board'</span>,</span>
<span class="l">  <span class="hljs-attr">version</span>: <span class="hljs-number">2</span>,</span>
<span class="l">  <span class="hljs-attr">migrate</span>: { <span class="hljs-number">2</span>: <span class="hljs-function">(<span class="hljs-params">doc</span>) =&gt;</span> (doc.<span class="hljs-property">archived</span> = []) },</span>
<span class="l">})</span></code></pre></div>
<h3 id="who-else-is-here">Who else is here</h3>
<p><code>room(doc)</code> tells you where the room stands and who else is in it:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>status()</code></td>
<td><code>'connecting'</code>, <code>'open'</code>, <code>'offline'</code> (writes queue up), <code>'outdated'</code>, <code>'denied'</code></td>
</tr>
<tr>
<td><code>pending()</code></td>
<td>your writes the relay has not confirmed yet</td>
</tr>
<tr>
<td><code>present(state)</code></td>
<td>send your presence to the others (a name, a cursor); <code>null</code> to leave</td>
</tr>
<tr>
<td><code>others()</code></td>
<td>the others' presence, by client</td>
</tr>
<tr>
<td><code>me</code></td>
<td>this client's id in the room</td>
</tr>
</tbody>
</table></div>
<p>Presence is opt-in: nothing is sent until you call <code>present()</code>. It is never stored.</p>
<h3 id="server-rendering">Server rendering</h3>
<p>On a server-rendered route, <code>shared()</code> renders the relay's latest state, and the page carries it so
the browser starts from the same state. Such a page is sent as <code>Cache-Control: private, no-store</code>,
so it never lands in a shared cache. A static route cannot use <code>@qatjs/core/sync</code> (<code>QX-SYNC-STATIC</code>): its
page is built once, and a shared document changes after that.</p>
<h2 id="the-relay">The relay</h2>
<p><code>qatjs dev</code> and <code>qatjs preview</code> serve a relay at <code>/__qat/sync</code>, with rooms kept in
<code>node_modules/.qat/sync</code>. In production, <code>@qatjs/sync-server</code> is the reference relay. Attach it to
your own server:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="8 lines">8 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// server.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { createServer } <span class="hljs-keyword">from</span> <span class="hljs-string">'node:http'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { attach, file, relay } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/sync-server'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> rooms = <span class="hljs-title function_">relay</span>({ <span class="hljs-attr">store</span>: <span class="hljs-title function_">file</span>(<span class="hljs-string">'./rooms'</span>), <span class="hljs-attr">cap</span>: <span class="hljs-number">5e6</span>, <span class="hljs-attr">version</span>: <span class="hljs-number">2</span> })</span>
<span class="l"><span class="hljs-keyword">const</span> server = <span class="hljs-title function_">createServer</span>(<span class="hljs-function">(<span class="hljs-params">req, res</span>) =&gt;</span> res.<span class="hljs-title function_">writeHead</span>(<span class="hljs-number">404</span>).<span class="hljs-title function_">end</span>())</span>
<span class="l"><span class="hljs-title function_">attach</span>(server, rooms, { <span class="hljs-attr">onJoin</span>: <span class="hljs-function">(<span class="hljs-params">req, room</span>) =&gt;</span> req.<span class="hljs-property">headers</span>.<span class="hljs-property">cookie</span>?.<span class="hljs-title function_">includes</span>(<span class="hljs-string">'session='</span>) ?? <span class="hljs-literal">false</span> })</span>
<span class="l">server.<span class="hljs-title function_">listen</span>(<span class="hljs-number">3000</span>)</span></code></pre></div>
<ul>
<li><strong><code>onJoin(req, room)</code></strong> decides who may join. It reads the request's own auth (its cookies, its
headers); a refused join closes the socket, and the client's status becomes <code>'denied'</code>. It is
required: without it, <code>attach</code> lets nobody join. (<code>qatjs dev</code> and <code>qatjs preview</code>, on your machine,
let everyone in.)</li>
<li><strong><code>version</code></strong> is the highest store version your deploy has. A client that claims a higher one,
in its join or in a migration, is closed (4008). Without it, any member could raise a room past
every real client and close it for all of them: set it in production. The cookie check above
shows the shape; check the room against the user too (a member is trusted with the content, not
with every room).</li>
<li><strong><code>cap</code></strong> limits a room's size, in bytes of operations (default 5 MB). A write past it closes
that client's socket (4013, &quot;the room is full&quot;): its status becomes <code>'denied'</code> for the whole
room, and its queued writes stay <code>pending</code>, kept on the device. Rooms do not shrink, so size
<code>cap</code> for a room's whole life: near it, every write that does not fit closes its writer.</li>
<li><strong>Stores:</strong> <code>memory()</code>, <code>file(dir)</code>, or <code>postgres(client)</code> (any client with <code>query(text, values)</code>, such as <code>pg</code>'s).</li>
<li><strong>It never reads content.</strong> It keeps an operation or not by its id, and counts bytes. Each
client drops an operation whose id holds no valid clock, and a key <code>__proto__</code>.</li>
<li><strong>The inspector:</strong> <code>qatjs-sync-server --room board --store file:./rooms</code> prints a room's version,
size and clients, never its content.</li>
<li><strong>Server rendering:</strong> <code>withSync(handler, rooms)</code> wraps your server's handler. It seeds a page
that read a room, and keeps that page out of shared caches.</li>
</ul>
<p>The devtools' <strong>Sync</strong> tab lists the page's rooms: status, version, operations, pending writes,
and who else is here.</p>
<h2 id="live-loads-the-server-keeps-them-current">Live loads: the server keeps them current</h2>
<p><code>load(fn, { live: true, key })</code> is a load the server keeps current. It loads like any other. While
it is in use, the page's one session with your server subscribes to its <code>key</code>, and the key names
what the server pushes. When that changes on the server, the new value becomes the load's data, as
<code>mutate</code> would set it, so only the nodes bound to it change.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="9 lines, 1 reactive name">9 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gc3JjL3BhZ2VzL3Byb2R1Y3QucXgKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gUHJvZHVjdCh7IGlkIH0pIHsKICBsZXQgc3RvY2sgPSBsb2FkKCh7IHNpZ25hbCB9KSA9PiBmZXRjaCgnL19fcWF0L2xpdmU_az0nICsgZW5jb2RlVVJJQ29tcG9uZW50KEpTT04uc3RyaW5naWZ5KFsnc3RvY2snLCBpZF0pKSwgeyBzaWduYWwgfSkudGhlbigocikgPT4gci5qc29uKCkpLCB7IGxpdmU6IHRydWUsIGtleTogWydzdG9jaycsIGlkXSB9KQogIHJldHVybiA8cCBjbGFzcz0ic3RvY2siPntzdG9jay5kYXRhfSBpbiBzdG9jazwvcD4KfQoKPHN0eWxlPgouc3RvY2sgeyBjb2xvcjogIzJhNjsgfQo8L3N0eWxlPgo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// src/pages/product.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Product</span>(<span class="hljs-params">{ id }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="stock">stock</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">(<span class="hljs-params">{ signal }</span>) =&gt;</span> <span class="hljs-title function_">fetch</span>(<span class="hljs-string">'/__qat/live?k='</span> + <span class="hljs-built_in">encodeURIComponent</span>(<span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>([<span class="hljs-string">'stock'</span>, id])), { signal }).<span class="hljs-title function_">then</span>(<span class="hljs-function">(<span class="hljs-params">r</span>) =&gt;</span> r.<span class="hljs-title function_">json</span>()), { <span class="hljs-attr">live</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">key</span>: [<span class="hljs-string">'stock'</span>, id] })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"stock"</span>&gt;</span>{<span class="q-id q-load" data-id="stock">stock</span>.data} in <span class="q-id q-load" data-id="stock">stock</span><span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">}</span>
<span class="l"></span>
<span class="l">&lt;style&gt;</span>
<span class="l">.<span class="hljs-property"><span class="q-id q-load" data-id="stock">stock</span></span> { <span class="hljs-attr">color</span>: #2a6; }</span>
<span class="l">&lt;/style&gt;</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>stock</code> load</span></div></div>
<p>A live load needs a key (<code>QX-LIVE-KEY</code>), unless an api operation keys it, as
<code>load(() =&gt; api.stock.get({ id }), { live: true })</code> does.</p>
<p>On the server, a hub from <code>@qatjs/server/live</code> resolves each key with the session's own request, so
the auth is the request's. Put it in <code>server/live.js</code>: <code>qatjs dev</code> and <code>qatjs preview</code> serve it at
<code>/__qat/live</code>. The example's <code>node:sqlite</code> needs Node 22.13 or later (on 22.12, Qat's minimum, it
is behind <code>--experimental-sqlite</code>). <code>sqlite()</code> takes any connection with the same <code>prepare</code> and
<code>exec</code>, so better-sqlite3's works too.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="9 lines">9 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// server/live.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">DatabaseSync</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'node:sqlite'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { live, sqlite } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/server/live'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> db = <span class="hljs-keyword">new</span> <span class="hljs-title class_">DatabaseSync</span>(<span class="hljs-string">'stock.db'</span>)</span>
<span class="l"><span class="hljs-keyword">const</span> count = db.<span class="hljs-title function_">prepare</span>(<span class="hljs-string">'select n from stock where id = ?'</span>)</span>
<span class="l"><span class="hljs-keyword">const</span> hub = <span class="hljs-title function_">live</span>({ <span class="hljs-attr">resolve</span>: { <span class="hljs-attr">stock</span>: <span class="hljs-function">(<span class="hljs-params">[id]</span>) =&gt;</span> count.<span class="hljs-title function_">get</span>(<span class="hljs-title class_">String</span>(id))?.<span class="hljs-property">n</span> ?? <span class="hljs-number">0</span> } })</span>
<span class="l"><span class="hljs-title function_">sqlite</span>(hub, db)</span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> hub</span></code></pre></div>
<ul>
<li><strong>A change:</strong> <code>hub.changed('stock', '5')</code> resolves again every subscribed key that starts with
those parts (<code>hub.changed()</code>: every key), in each session, and pushes the ones whose value
differs.</li>
<li><strong>Coalescing:</strong> changes within 50 ms (<code>every</code>) go out as one push per session.</li>
<li><strong>A key that fails to resolve</strong> (its database locked by another writer, a service down) is not
dropped: it is resolved again after 100 ms, doubling to 1 s, until it resolves, and its error is
logged once. No change is lost, but changes made while it fails coalesce: the page gets the value
as it is once the key resolves, not each value in between. After a lock is released, the push
comes within 1.05 s (the retry's 1 s cap and the 50 ms window); a write the lock's holder made
moves <code>data_version</code> and reaches the page within the adapter's 200 ms and the window.</li>
<li><strong>Cap:</strong> a session holds at most 50 keys (<code>cap</code>); the rest are left out.</li>
<li><strong>One read:</strong> <code>GET /__qat/live?k=&lt;key&gt;</code> returns a key's value once. A live load can read its
first value there, and so can the server render, in process, through <code>withLive(handler, hub)</code>.</li>
<li><strong>Disconnects:</strong> with no session, <code>stale</code> (from <code>@qatjs/core/live</code>) is true and the loads keep what they
had. When the session comes back, every live load fetches again, as any load does.</li>
<li><strong>Transport:</strong> Server-Sent Events by default. <code>import '@qatjs/core/live/ws'</code> uses a WebSocket to the same
path instead; <code>@qatjs/sync-server</code>'s <code>attach(server, relay, { live: hub })</code> serves it beside the
relay.</li>
</ul>
<p>Adapters turn your database's changes into <code>changed()</code>:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Adapter</th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>postgres(hub, client, { channel })</code></td>
<td><code>LISTEN qat_live</code>; <code>NOTIFY qat_live, '[&quot;stock&quot;,&quot;5&quot;]'</code> is <code>hub.changed('stock', '5')</code></td>
</tr>
<tr>
<td><code>poll(hub, { every })</code></td>
<td>poll and diff: every key resolved again every <code>every</code> ms (1000), pushed when it changed</td>
</tr>
<tr>
<td><code>sqlite(hub, db, { every })</code></td>
<td>a write by another connection or process moves <code>PRAGMA data_version</code>; checked every 200 ms. After a write through the same connection, call <code>hub.changed()</code> yourself. A check that meets a locked database is made again at the next tick</td>
</tr>
</tbody>
</table></div>
<p>Where it runs:</p>
<ul>
<li><strong>Node:</strong> in process (<code>withLive</code>), as <code>qatjs preview</code> runs it.</li>
<li><strong>workerd (Cloudflare):</strong> one request cannot write to a stream that another request opened. Keep
the hub in a Durable Object, which all its requests share, and pass <code>/__qat/live</code> to it.
<code>examples/workerd/test/live.test.ts</code> runs it this way.</li>
<li><strong>Vercel Edge:</strong> not run here. Its isolates share no memory and hold a stream for a limited time.
Run the hub on a Node server, or feed it from a shared bus (Postgres <code>NOTIFY</code>). When a stream
closes, the page's EventSource reconnects and its live loads fetch again.</li>
</ul>
<p><code>examples/shop</code> shows a product's stock count, live. <code>examples/admin</code> shows each order's status
pushed from the backend, so a change made in another session appears in the open list.</p>
<h2 id="scenarios-try-a-change-before-making-it">Scenarios: try a change before making it</h2>
<p>A scenario is a branch of the page's state. You make the change in the branch, look at the page as
the change would leave it, and then commit it or discard it.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="31 lines, 3 reactive names">31 lines, 3 reactive names</span><a class="try" href="/play#src=Ly8gc3JjL3BhZ2VzL29yZGVycy5xeAppbXBvcnQgeyBDb21wYXJlLCBzY2VuYXJpbywgc2NvcGVkIH0gZnJvbSAnQHFhdGpzL2NvcmUvc2NlbmFyaW8nCmltcG9ydCB7IHNldFN0YXR1cyB9IGZyb20gJy4uL2FwaS5qcycKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE9yZGVycyh7IGRhdGEgfSkgewogIGxldCBvcmRlcnMgPSBzdGF0ZShkYXRhKQogIGxldCB0cmlhbCA9IHN0YXRlKG51bGwpCiAgbGV0IHNlZW4gPSBkZXJpdmVkKHRyaWFsID8gdHJpYWwub2Yob3JkZXJzLCAnb3JkZXJzJykgOiBvcmRlcnMpCiAgY29uc3QgdHJ5TW92ZSA9IChpZHMpID0-IHsKICAgIGNvbnN0IHMgPSBzY2VuYXJpbyh7IG5hbWU6ICdNb3ZlIHRvIGNvdXJpZXInIH0pCiAgICBmb3IgKGNvbnN0IG8gb2Ygb3JkZXJzKSBpZiAoaWRzLmluY2x1ZGVzKG8uaWQpKSBzLm11dGF0ZShvLCAoZCkgPT4gKGQuc3RhdHVzID0gJ09uIHRoZSB3YXknKSwgKCkgPT4gc2V0U3RhdHVzKG8uaWQsICdPbiB0aGUgd2F5JykpCiAgICB0cmlhbCA9IHMKICB9CiAgY29uc3Qgb25UaGVXYXkgPSAobGlzdCkgPT4gbGlzdC5maWx0ZXIoKG8pID0-IG8uc3RhdHVzID09PSAnT24gdGhlIHdheScpLmxlbmd0aAogIHJldHVybiAoCiAgICA8bWFpbj4KICAgICAgPGJ1dHRvbiBvbjpjbGljaz17KCkgPT4gdHJ5TW92ZShbJzEwNDc5J10pfT5Ucnk8L2J1dHRvbj4KICAgICAge2lmICh0cmlhbCl9CiAgICAgICAgPENvbXBhcmUgc2NvcGU9e3RyaWFsfT57KHNpZGUpID0-IDxwIGNsYXNzPSJrcGkiPntzaWRlfToge29uVGhlV2F5KHNjb3BlZChvcmRlcnMpKX0gb24gdGhlIHdheTwvcD59PC9Db21wYXJlPgogICAgICAgIDxidXR0b24gb246Y2xpY2s9eygpID0-IHRyaWFsLmNvbW1pdCgpfT5Db21taXQ8L2J1dHRvbj4KICAgICAgey9pZn0KICAgICAgPHVsPgogICAgICAgIHtmb3IgKGNvbnN0IG8gb2Ygc2Vlbil9PGxpIGtleT17by5pZH0-e28uaWR9OiB7by5zdGF0dXN9PC9saT57L2Zvcn0KICAgICAgPC91bD4KICAgIDwvbWFpbj4KICApCn0KCjxzdHlsZT4KLmtwaSB7IGZvbnQtd2VpZ2h0OiA2MDA7IH0KPC9zdHlsZT4K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// src/pages/orders.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Compare</span>, scenario, scoped } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/scenario'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { setStatus } <span class="hljs-keyword">from</span> <span class="hljs-string">'../api.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Orders</span>(<span class="hljs-params">{ data }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="orders">orders</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(data)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="trial">trial</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-literal">null</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-derived" data-id="seen">seen</span> = <span class="hljs-title function_"><span class="q-call q-derived">derived</span></span>(<span class="q-id q-state" data-id="trial">trial</span> ? <span class="q-id q-state" data-id="trial">trial</span>.<span class="hljs-title function_">of</span>(<span class="q-id q-state" data-id="orders">orders</span>, <span class="hljs-string">'orders'</span>) : <span class="q-id q-state" data-id="orders">orders</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">tryMove</span> = (<span class="hljs-params">ids</span>) =&gt; {</span>
<span class="l">    <span class="hljs-keyword">const</span> s = <span class="hljs-title function_">scenario</span>({ <span class="hljs-attr">name</span>: <span class="hljs-string">'Move to courier'</span> })</span>
<span class="l">    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> o <span class="hljs-keyword">of</span> <span class="q-id q-state" data-id="orders">orders</span>) <span class="hljs-keyword">if</span> (ids.<span class="hljs-title function_">includes</span>(o.<span class="hljs-property">id</span>)) s.<span class="hljs-title function_">mutate</span>(o, <span class="hljs-function">(<span class="hljs-params">d</span>) =&gt;</span> (d.<span class="hljs-property">status</span> = <span class="hljs-string">'On the way'</span>), <span class="hljs-function">() =&gt;</span> <span class="hljs-title function_">setStatus</span>(o.<span class="hljs-property">id</span>, <span class="hljs-string">'On the way'</span>))</span>
<span class="l">    <span class="q-id q-state" data-id="trial">trial</span> = s</span>
<span class="l">  }</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">onTheWay</span> = (<span class="hljs-params">list</span>) =&gt; list.<span class="hljs-title function_">filter</span>(<span class="hljs-function">(<span class="hljs-params">o</span>) =&gt;</span> o.<span class="hljs-property">status</span> === <span class="hljs-string">'On the way'</span>).<span class="hljs-property">length</span></span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> tryMove(['10479'])}&gt;Try<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (<span class="q-id q-state" data-id="trial">trial</span>)}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">Compare</span> <span class="hljs-attr">scope</span>=<span class="hljs-string">{trial}</span>&gt;</span>{(side) =&gt; <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"kpi"</span>&gt;</span>{side}: {onTheWay(scoped(<span class="q-id q-state" data-id="orders">orders</span>))} on the way<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>}<span class="hljs-tag">&lt;/<span class="hljs-name">Compare</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> <span class="q-id q-state" data-id="trial">trial</span>.commit()}&gt;Commit<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {for (const o of <span class="q-id q-derived" data-id="seen">seen</span>)}<span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{o.id}</span>&gt;</span>{o.id}: {o.status}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>{/for}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span>
<span class="l"></span>
<span class="l">&lt;style&gt;</span>
<span class="l">.<span class="hljs-property">kpi</span> { font-<span class="hljs-attr">weight</span>: <span class="hljs-number">600</span>; }</span>
<span class="l">&lt;/style&gt;</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>orders</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>trial</code> state</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>seen</code> derived</span></div></div>
<ul>
<li><strong><code>s.of(x, name)</code></strong> is <code>x</code> as the branch sees it. A read falls through to the real value until the
branch writes one; an object is copied by key, an array whole. Something derived over the branch
runs on the branch. <code>name</code> is what the diff calls the value.</li>
<li><strong><code>s.mutate(target, apply, commit)</code></strong> is a change the backend must accept. <code>apply</code> runs on the
branch now; <code>commit</code>, the request, waits for <code>s.commit()</code>.</li>
<li><strong><code>&lt;App scope={s} /&gt;</code></strong> renders a component under the scenario. There, <code>scoped(x)</code> is the branch's
view of <code>x</code>, and loads use a cache of the scenario's own, so nothing reaches the page's cache.
<strong><code>&lt;Compare scope={s}&gt;</code></strong> renders its children twice: the page as it is, and as the scenario
would make it.</li>
<li><strong><code>s.diff()</code></strong> lists each changed field: <code>orders[10479].status</code>, before and after. An element is
named by its <code>id</code>, else by its index.</li>
<li><strong><code>s.commit()</code></strong> is ordered, not atomic:
<ul>
<li>first it checks for conflicts. If a field the branch wrote has changed meanwhile, say through a
live push from another session, it returns <code>QX-SCENARIO-CONFLICT</code> with those fields and commits
nothing. A field of a shared document (<code>@qatjs/core/sync</code>) is merged instead;</li>
<li>then it runs each step in order, a mutate through its own request, which the server checks
again;</li>
<li>the first step that fails stops the commit. That step is put back, the report says which one
it was, and the branch stays open with the steps left.</li>
<li><code>commit({ transaction })</code> is reserved.</li>
</ul>
</li>
<li><strong><code>s.discard()</code></strong> drops the branch.</li>
<li><strong>QX-SCENARIO-UNTRACKED</strong> (a warning; an error with <code>qatjs check --strict</code>): <code>s.run(fn)</code> or a
mutate's <code>apply</code> calls something that acts on the world (a request, storage, a socket), followed
through the file's own functions. That call runs at once, for real. Put it in the mutate's
<code>commit</code>.</li>
<li><strong>QX-SCENARIO-STATIC:</strong> a static route cannot use a scenario.</li>
</ul>
<p><code>examples/admin</code> has &quot;Try: move to courier&quot;: pick orders, see the table, the side sheet and the
count on the way under the scenario, then commit or discard. If another session moves one of those
orders meanwhile, the commit stops with the conflict.</p>
<h2 id="try-it">Try it</h2>
<p><code>examples/sync</code> is a shared todo list: run <code>qatjs dev</code> and open it in two windows. Its Playwright
tests use two browser contexts, one of which goes offline and merges on reconnect.</p>
`,toc:[{level:2,id:`shared-documents-qatjscoresync`,text:`Shared documents: @qatjs/core/sync`},{level:3,id:`options`,text:`Options`},{level:3,id:`versions`,text:`Versions`},{level:3,id:`who-else-is-here`,text:`Who else is here`},{level:3,id:`server-rendering`,text:`Server rendering`},{level:2,id:`the-relay`,text:`The relay`},{level:2,id:`live-loads-the-server-keeps-them-current`,text:`Live loads: the server keeps them current`},{level:2,id:`scenarios-try-a-change-before-making-it`,text:`Scenarios: try a change before making it`},{level:2,id:`try-it`,text:`Try it`}]};export{e as default};
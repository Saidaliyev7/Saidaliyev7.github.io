var e={slug:`virtual`,title:`Virtualization`,description:`A list of 100,000 rows in the page, with nodes only for the rows in view: virtual() from @qatjs/ui/virtual (1.2 kB, opt-in; qatjs add virtual, or it comes…`,html:`<h1 id="virtualization">Virtualization</h1>
<p>A list of 100,000 rows in the page, with nodes only for the rows in view: <code>virtual()</code> from
<code>@qatjs/ui/virtual</code> (1.2 kB, opt-in; <code>qatjs add virtual</code>, or it comes with Table and DataGrid).</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="20 lines, 1 reactive name">20 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gb3JkZXJzLnF4CmltcG9ydCB7IHZpcnR1YWwgfSBmcm9tICdAcWF0anMvdWkvdmlydHVhbCcKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE9yZGVycyh7IG9yZGVycyB9KSB7CiAgbGV0IHBpY2tlZCA9IHN0YXRlKC0xKQogIGNvbnN0IHYgPSB2aXJ0dWFsKG9yZGVycywgeyBzaXplOiAzMiwgb3ZlcnNjYW46IDQgfSkKICBsZXQgc2Nyb2xsZXIKICBtb3VudCgoKSA9PiB2LmF0dGFjaChzY3JvbGxlcikpCiAgcmV0dXJuICgKICAgIDxkaXYgcmVmPXtzY3JvbGxlcn0gY2xhc3M9Imxpc3QiIHJvbGU9ImdyaWQiIGFyaWEtcm93Y291bnQ9e29yZGVycy5sZW5ndGh9PgogICAgICA8ZGl2IHN0eWxlOmhlaWdodD17di50b3RhbCArICdweCd9IHN0eWxlOnBvc2l0aW9uPSJyZWxhdGl2ZSI-CiAgICAgICAge2ZvciAoY29uc3QgW2ksIG9yZGVyXSBvZiBlbnRyaWVzKHYpKX0KICAgICAgICAgIDxkaXYgY2xhc3M9InJvdyIgcm9sZT0icm93IiBhcmlhLXJvd2luZGV4PXtpICsgMX0gY2xhc3M6b249e3BpY2tlZCA9PT0gb3JkZXIuaWR9IG9uOmNsaWNrPXsoKSA9PiAocGlja2VkID0gb3JkZXIuaWQpfT4KICAgICAgICAgICAge29yZGVyLm5hbWV9IMK3IHtvcmRlci50b3RhbH0KICAgICAgICAgIDwvZGl2PgogICAgICAgIHsvZm9yfQogICAgICA8L2Rpdj4KICAgIDwvZGl2PgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// orders.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { virtual } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/ui/virtual'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Orders</span>(<span class="hljs-params">{ orders }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="picked">picked</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(-<span class="hljs-number">1</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> v = <span class="hljs-title function_">virtual</span>(orders, { <span class="hljs-attr">size</span>: <span class="hljs-number">32</span>, <span class="hljs-attr">overscan</span>: <span class="hljs-number">4</span> })</span>
<span class="l">  <span class="hljs-keyword">let</span> scroller</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> v.<span class="hljs-title function_">attach</span>(scroller))</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{scroller}</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"list"</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"grid"</span> <span class="hljs-attr">aria-rowcount</span>=<span class="hljs-string">{orders.length}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">style:height</span>=<span class="hljs-string">{v.total</span> + '<span class="hljs-attr">px</span>'} <span class="hljs-attr">style:position</span>=<span class="hljs-string">"relative"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {for (const [i, order] of entries(v))}</span></span>
<span class="l"><span class="language-xml">          <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"row"</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"row"</span> <span class="hljs-attr">aria-rowindex</span>=<span class="hljs-string">{i</span> + <span class="hljs-attr">1</span>} <span class="hljs-attr">class:on</span>=<span class="hljs-string">{picked</span> === <span class="hljs-string">order.id}</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="picked">picked</span> = order.id)}&gt;</span></span>
<span class="l"><span class="language-xml">            {order.name} · {order.total}</span></span>
<span class="l"><span class="language-xml">          <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {/for}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>picked</code> state</span></div></div>
<h2 id="how-it-draws">How it draws</h2>
<ul>
<li><strong>A pool of row nodes, recycled.</strong> <code>{for}</code> over a virtual is the compiler's own construct. Each
slot of the pool is a row: its item and its index are accessors. As the list scrolls, the slot that
leaves the view is given the item that enters, and only the bindings whose values changed are
written. Scrolling by a row writes one row; no node is made, and nothing is reconciled.</li>
<li><strong>A row is one element.</strong> The pool places and recycles each row by its node, so the <code>{for}</code>'s body
is one element (or a component). An <code>{if}</code> goes inside it; a block or text as the row is
<code>QX-VIRTUAL-ROW</code>, with the fix.</li>
<li><strong>Selection is a selector.</strong> <code>class:on={picked === order.id}</code> in the row is 10a's selector: picking
a row writes the two rows whose answer changed.</li>
<li><strong>Fixed sizes are exact:</strong> <code>size: 32</code>. <strong>Measured sizes:</strong> <code>size: 48, measure: true</code> takes 48 as
the estimate. A ResizeObserver measures each drawn row; a Fenwick tree keeps the differences
(O(log n) to update and to find).</li>
<li><strong>Scroll anchoring.</strong> A row above the view that grows or shrinks moves the scroll offset with it,
so the view never jumps.</li>
<li><strong>Horizontal:</strong> <code>axis: 'x'</code>. <strong>A grid</strong> is a virtual of rows and one of columns on the same
scroller: a <code>{for}</code> over each.</li>
<li><strong>Keyboard.</strong> <code>v.scrollTo(i)</code> brings row <code>i</code> into the window at the nearest edge; its row is then
drawn, to focus (DataGrid does it for every arrow key).</li>
<li><strong>Assistive tech.</strong> Each row says where it is in the whole: <code>aria-rowindex={i + 1}</code> in a grid,
<code>aria-posinset={i + 1}</code> and <code>aria-setsize</code> in a list. The container carries <code>aria-rowcount</code>.</li>
<li><strong>Server rendering.</strong> The first window is in the HTML: real rows, at their offsets, with the
total size, so the first paint and a crawler see rows, not an empty box. The first window is
<code>view</code> px tall (default 600): the rows that fill it, plus <code>overscan</code>. Resume claims those nodes; the rest virtualizes in the browser.</li>
<li><strong><code>keep</code>.</strong> A kept page that comes back has its scroll offset and its measured sizes, without
measuring again.</li>
<li><strong>Filtering 100k rows.</strong> Give it a <code>derived</code> in delta mode
(<a href="/reactivity#large-collections">large collections</a>):
<code>virtual(derived(rows.filter(…), { incremental: true }), …)</code>. A row that changes costs that
row, not a scan.</li>
</ul>
<p>Table (with <code>height</code>), DataGrid and VirtualList are built on it.</p>
<h2 id="against-tanstack-virtual">Against TanStack Virtual</h2>
<p>100,000 rows, the same page shell (<code>benchmarks/virtual/</code>): a 600 px scroller of 32 px rows, a
filter, a one-row change. Qat's <code>virtual()</code> against React 19.2 with <code>@tanstack/react-virtual</code>
3.14.21 (memoized rows, a <code>useMemo</code> filter), in Chrome with the CPU slowed 4×.
<code>node benchmarks/virtual/bench.mjs</code> prints this table.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th></th>
<th>Qat</th>
<th>TanStack</th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td>first render (script)</td>
<td>39.6 ms</td>
<td>90.3 ms</td>
<td>better</td>
</tr>
<tr>
<td>scroll: frames per second</td>
<td>60.5</td>
<td>60.7</td>
<td>equal (the display's rate)</td>
</tr>
<tr>
<td>scroll: script per frame</td>
<td>0.27 ms</td>
<td>0.87 ms</td>
<td>better</td>
</tr>
<tr>
<td>scroll: script, style and layout per frame</td>
<td>0.54 ms</td>
<td>1.12 ms</td>
<td>better</td>
</tr>
<tr>
<td>scroll: bytes allocated per frame</td>
<td>412</td>
<td>1,235</td>
<td>better</td>
</tr>
<tr>
<td>one-row change (the same immutable update)</td>
<td>8.8 ms</td>
<td>9.5 ms</td>
<td>equal</td>
</tr>
<tr>
<td>one-row change, delta mode (a deep store)</td>
<td>0.86 ms</td>
<td>—</td>
<td>better</td>
</tr>
<tr>
<td>filter keystroke</td>
<td>12.5 ms</td>
<td>19.1 ms</td>
<td>better</td>
</tr>
<tr>
<td>keyboard jump to row 50,000</td>
<td>0.01 ms</td>
<td>2.6 ms</td>
<td>better</td>
</tr>
<tr>
<td>memory after scrolling</td>
<td>9.0 MB</td>
<td>10.4 MB</td>
<td>better</td>
</tr>
<tr>
<td>SSR first window: rows in the HTML</td>
<td>23</td>
<td>23</td>
<td>equal</td>
</tr>
<tr>
<td>SSR first window: HTML (gzip)</td>
<td>1.2 KB</td>
<td>0.7 KB</td>
<td>larger</td>
</tr>
<tr>
<td>SSR first window: time to first byte</td>
<td>9.8 ms</td>
<td>22.8 ms</td>
<td>better</td>
</tr>
</tbody>
</table></div>
<p>These numbers come from one run on a busy machine. The official run, on an idle machine, is
pending (DECISIONS D293). Qat's server HTML is the larger because of two things a React page does
not have:</p>
<ul>
<li>the boot script that keeps clicks made before resume;</li>
<li>under strict CSP, a per-page stylesheet in place of <code>style</code> attributes
(<a href="/server">server rendering</a>).</li>
</ul>
<p>A keystroke in a filter whose callback reads the query reruns the callback for every row, as the
chain is written. Delta mode helps the one-row change, not that.</p>
`,toc:[{level:2,id:`how-it-draws`,text:`How it draws`},{level:2,id:`against-tanstack-virtual`,text:`Against TanStack Virtual`}]};export{e as default};
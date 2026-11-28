var e={slug:`datagrid`,title:`DataGrid options`,description:`qat/ui's DataGrid (qatjs add grid) is a headless core: rows on virtual(), sorting by one column, selection, resizing, the WAI-APG grid keys. Everything else…`,html:`<h1 id="datagrid-options">DataGrid options</h1>
<p>qat/ui's DataGrid (<code>qatjs add grid</code>) is a headless core: rows on <a href="/virtual"><code>virtual()</code></a>, sorting
by one column, selection, resizing, the WAI-APG grid keys. Everything else is an option, a module of
its own, put in <code>use</code> and paid for only when used:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="24 lines">24 lines</span><a class="try" href="/play#src=Ly8gb3JkZXJzLnF4CmltcG9ydCBEYXRhR3JpZCBmcm9tICcuL3VpL2dyaWQvZ3JpZC5xeCcKaW1wb3J0IHsgcmVvcmRlciB9IGZyb20gJy4vdWkvZ3JpZC9yZW9yZGVyLnRzJwppbXBvcnQgeyBwaW4gfSBmcm9tICcuL3VpL2dyaWQvcGluLnRzJwppbXBvcnQgeyBncm91cCB9IGZyb20gJy4vdWkvZ3JpZC9ncm91cC50cycKaW1wb3J0IHsgY3N2IH0gZnJvbSAnLi91aS9ncmlkL2Nzdi50cycKaW1wb3J0IHsgY3VycmVuY3kgfSBmcm9tICcuL3VpL2dyaWQvZm9ybWF0LnRzJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gT3JkZXJzKHsgb3JkZXJzIH0pIHsKICByZXR1cm4gKAogICAgPERhdGFHcmlkCiAgICAgIGxhYmVsPSJPcmRlcnMiCiAgICAgIHJvd3M9e29yZGVyc30KICAgICAgcm93S2V5PXsobykgPT4gby5pZH0KICAgICAgY29sdW1ucz17WwogICAgICAgIHsga2V5OiAnaWQnLCBsYWJlbDogJ09yZGVyJywgd2lkdGg6IDExMCB9LAogICAgICAgIHsga2V5OiAnbmFtZScsIGxhYmVsOiAnQ3VzdG9tZXInLCBzb3J0YWJsZTogdHJ1ZSB9LAogICAgICAgIHsga2V5OiAnc3RhdHVzJywgbGFiZWw6ICdTdGF0dXMnIH0sCiAgICAgICAgeyBrZXk6ICd0b3RhbCcsIGxhYmVsOiAnVG90YWwnLCBhbGlnbjogJ2VuZCcsIGZvcm1hdDogY3VycmVuY3koJ0FaTicpIH0sCiAgICAgIF19CiAgICAgIHVzZT17W3Jlb3JkZXIoKSwgcGluKHsgbGVmdDogWydpZCddIH0pLCBncm91cCh7IGJ5OiAnc3RhdHVzJywgYWdncmVnYXRlOiB7IHRvdGFsOiAnc3VtJyB9IH0pLCBjc3YoKV19CiAgICAvPgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// orders.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">DataGrid</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/grid/grid.qx'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { reorder } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/grid/reorder.ts'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { pin } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/grid/pin.ts'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { group } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/grid/group.ts'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { csv } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/grid/csv.ts'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { currency } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/grid/format.ts'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Orders</span>(<span class="hljs-params">{ orders }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">DataGrid</span></span></span></span>
<span class="l"><span class="language-xml"><span class="hljs-tag">      <span class="hljs-attr">label</span>=<span class="hljs-string">"Orders"</span></span></span></span>
<span class="l"><span class="language-xml"><span class="hljs-tag">      <span class="hljs-attr">rows</span>=<span class="hljs-string">{orders}</span></span></span></span>
<span class="l"><span class="language-xml"><span class="hljs-tag">      <span class="hljs-attr">rowKey</span>=<span class="hljs-string">{(o)</span> =&gt;</span> o.id}</span></span>
<span class="l"><span class="language-xml">      columns={[</span></span>
<span class="l"><span class="language-xml">        { key: 'id', label: 'Order', width: 110 },</span></span>
<span class="l"><span class="language-xml">        { key: 'name', label: 'Customer', sortable: true },</span></span>
<span class="l"><span class="language-xml">        { key: 'status', label: 'Status' },</span></span>
<span class="l"><span class="language-xml">        { key: 'total', label: 'Total', align: 'end', format: currency('AZN') },</span></span>
<span class="l"><span class="language-xml">      ]}</span></span>
<span class="l"><span class="language-xml">      use={[reorder(), pin({ left: ['id'] }), group({ by: 'status', aggregate: { total: 'sum' } }), csv()]}</span></span>
<span class="l"><span class="language-xml">    /&gt;</span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Option</th>
<th>What it adds</th>
<th>Size (gzip)</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>reorder()</code></td>
<td>a header's grip, dragged (9b's <code>on:drag</code>); Alt+Shift+←/→ on a header cell</td>
<td>633 B</td>
</tr>
<tr>
<td><code>pin({ left, right })</code></td>
<td>columns stuck to an edge while the grid scrolls sideways, a shadow at the edge</td>
<td>314 B</td>
</tr>
<tr>
<td><code>visibility({ hidden })</code></td>
<td>a Columns menu, a checkbox per column; <code>hidden</code> may be a persisted store field</td>
<td>324 B</td>
</tr>
<tr>
<td><code>group({ by, aggregate })</code></td>
<td>a row per group (open or closed) with <code>sum</code>, <code>count</code>, <code>avg</code>, <code>min</code>, <code>max</code> under their columns</td>
<td>834 B</td>
</tr>
<tr>
<td><code>facets({ columns })</code></td>
<td>a filter menu in those headers: each value with its count</td>
<td>801 B</td>
</tr>
<tr>
<td><code>multiSort()</code></td>
<td>Shift+click adds a column to the sort; badges show the priority</td>
<td>667 B</td>
</tr>
<tr>
<td><code>density()</code></td>
<td>a Compact rows toggle (44 px rows or 36)</td>
<td>336 B</td>
</tr>
<tr>
<td><code>format.ts</code></td>
<td>a column's <code>format</code>: <code>number</code>, <code>currency</code>, <code>percent</code>, <code>date</code>, in the page's locale</td>
<td>303 B</td>
</tr>
<tr>
<td><code>csv({ filename })</code></td>
<td>an Export CSV button: the view as shown, made in the browser</td>
<td>602 B</td>
</tr>
</tbody>
</table></div>
<p>The core is 3.0 kB of its 5 kB. An option's size counts neither <code>qat</code> nor the Menu it mounts.</p>
<p><strong>Large tables.</strong> <code>group</code> and <code>facets</code> run on 10b's delta mode
(<a href="/reactivity#large-collections">large collections</a>). Over a deep store (<code>state([...])</code>), a row
that changes moves one count, one sum, one group: a grouped 100k table does not regroup itself. The
rows drawn are the window's; a change rewrites only the cells whose values changed.</p>
<p><strong>Persisting what the user chose:</strong> give an option a signal the app keeps. For example a
<code>store({ persist: 'local' })</code> field: <code>visibility({ hidden: prefs.hidden })</code> in a <code>.ts</code> or <code>.js</code>
module, where <code>prefs.hidden</code> is the field's signal. In <code>.qx</code>, <code>prefs.hidden</code> reads the value, so
take the signal out first: <code>const { hidden } = prefs</code>, then <code>visibility({ hidden })</code>.</p>
<p><strong>CSV.</strong> The export writes the columns as shown and the rows as filtered and sorted, each value as
its column formats it. A group's own rows are left out. A value a spreadsheet would run as a
formula (<code>=</code>, <code>+</code>, <code>-</code>, <code>@</code>) is written as text, except a plain number (<code>-12.50</code>, a refund), which
stays a number the spreadsheet sums. Nothing is sent anywhere.</p>
<h2 id="against-tanstack-table">Against TanStack Table</h2>
<p>TanStack Table 9.3.1 (<code>@tanstack/table-core</code>, its stock features as its package lists them) is
headless: it computes, and the app draws. DataGrid draws, with the keys and the ARIA, so &quot;yes&quot; here
means drawn and working.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Feature</th>
<th>Qat DataGrid</th>
<th>TanStack Table 9.3.1</th>
</tr>
</thead>
<tbody>
<tr>
<td>sorting</td>
<td>yes</td>
<td>yes</td>
</tr>
<tr>
<td>multi-sort, with priority</td>
<td>yes (<code>multiSort</code>, badges)</td>
<td>yes (no badges: the app draws them)</td>
</tr>
<tr>
<td>column ordering</td>
<td>yes (<code>reorder</code>: drag and keyboard)</td>
<td>yes (state only: the app draws the drag)</td>
</tr>
<tr>
<td>column pinning</td>
<td>yes (<code>pin</code>, sticky, edge shadow)</td>
<td>yes (state only)</td>
</tr>
<tr>
<td>column visibility</td>
<td>yes (<code>visibility</code>, a menu, persistable)</td>
<td>yes (state only)</td>
</tr>
<tr>
<td>column sizing and resizing</td>
<td>yes (core: drag a header's edge, Shift+←/→)</td>
<td>yes</td>
</tr>
<tr>
<td>grouping</td>
<td>yes (<code>group</code>, rows of their own, open and closed)</td>
<td>yes</td>
</tr>
<tr>
<td>aggregation</td>
<td>yes: sum, count, avg, min, max</td>
<td>yes, also median, extent, unique, first, last</td>
</tr>
<tr>
<td>faceting (values with counts)</td>
<td>yes (<code>facets</code>, in delta mode)</td>
<td>yes (row models: the app draws them)</td>
</tr>
<tr>
<td>column filtering</td>
<td>yes (<code>facets</code>: by value)</td>
<td>yes (any filter function)</td>
</tr>
<tr>
<td>global filtering</td>
<td>no: the app filters <code>rows</code> before the grid (a <code>derived</code>), which is one line and keeps the filter its own</td>
<td>yes</td>
</tr>
<tr>
<td>row selection</td>
<td>yes (core)</td>
<td>yes</td>
</tr>
<tr>
<td>row expanding (sub-rows)</td>
<td>different: a group's rows open and close; nested sub-rows are not built</td>
<td>yes</td>
</tr>
<tr>
<td>row pinning</td>
<td>no: not asked of qat/ui yet; a pinned row is a row above the grid</td>
<td>yes</td>
</tr>
<tr>
<td>pagination</td>
<td>different: the grid virtualizes (100k rows in the page); paging is the data's (<code>@qatjs/load/pages</code>)</td>
<td>yes</td>
</tr>
<tr>
<td>cell selection</td>
<td>no: the grid's cell is the keyboard's focus (one active cell), not a range; a range is a later item</td>
<td>yes</td>
</tr>
<tr>
<td>cell spanning</td>
<td>no: the rows are a recycled pool of one shape; a group's row is the one that differs</td>
<td>yes</td>
</tr>
<tr>
<td>virtualization</td>
<td>yes (core: <code>virtual()</code>)</td>
<td>separate (TanStack Virtual)</td>
</tr>
<tr>
<td>density</td>
<td>yes (<code>density</code>)</td>
<td>different: the app's CSS</td>
</tr>
<tr>
<td>formatting in a locale</td>
<td>yes (<code>format.ts</code>, follows the locale)</td>
<td>different: the app's cell renderer</td>
</tr>
<tr>
<td>CSV export</td>
<td>yes (<code>csv</code>)</td>
<td>no</td>
</tr>
<tr>
<td>keyboard (WAI-APG grid) and ARIA</td>
<td>yes (core)</td>
<td>different: the app's</td>
</tr>
</tbody>
</table></div>
`,toc:[{level:2,id:`against-tanstack-table`,text:`Against TanStack Table`}]};export{e as default};
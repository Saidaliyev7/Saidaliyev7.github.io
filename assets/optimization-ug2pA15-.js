var e={slug:`optimization`,title:`Optimization`,description:`What Qat does to your code so that the page ships less and runs less. It falls in three parts: what it does on its own, what it does from a profile you…`,html:`<h1 id="optimization">Optimization</h1>
<p>What Qat does to your code so that the page ships less and runs less. It falls in three parts: what
it does on its own, what it does from a profile you record, and what you ask for. Each optimization
keeps what the page does: the compiler's test suite explores each one's corpus with it and without
it, and the two models must be equal. And none of them sends anything anywhere
(<a href="#nothing-is-sent-anywhere">the rule</a>).</p>
<h2 id="automatic-nothing-to-write">Automatic: nothing to write</h2>
<p><strong>The compiler, on every component</strong> (<code>qatjs dev</code> keeps the ones that would hide a value from the
debugger off; a build has them all):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>What it sees</th>
<th>What it emits</th>
</tr>
</thead>
<tbody>
<tr>
<td>a <code>const</code> taken once and shown as text</td>
<td>inserted once: no effect (<code>QX-SNAPSHOT</code>'s case)</td>
</tr>
<tr>
<td><code>class:sel={sel === r.id}</code> (or <code>style:</code>, <code>{if}</code>) in a <code>{for}</code> row</td>
<td>one <code>selector</code> for the list: a selection costs two rows, not all</td>
</tr>
<tr>
<td>several bindings of one element on the same signals</td>
<td>one effect for them</td>
</tr>
<tr>
<td>a <code>{for}</code> row whose bindings are cheap reads (signals, props, getter calls without arguments, comparisons)</td>
<td>one effect for the row, each value written only when it changed: one computation per row, not one per binding</td>
</tr>
<tr>
<td>a <code>state</code> nothing writes</td>
<td>a constant; a literal folds into the template (<a href="/compress"><code>qatjs check --unused</code></a> lists them)</td>
</tr>
<tr>
<td>a prop every call site passes a value that never changes</td>
<td>the component compiled with that prop constant (from every call site in the app)</td>
</tr>
<tr>
<td>a <code>derived</code> read in exactly one place</td>
<td>its body, inlined there: one node, not two</td>
</tr>
</tbody>
</table></div>
<p><strong><code>qatjs compress</code>, over the whole app:</strong></p>
<ul>
<li><strong>What nothing has opened yet is not in the first load.</strong> A component shown only behind a
closed <code>{if}</code> (a dialog, a calendar's picker) is loaded on its first render: a render one tick
later, the same page (<a href="/compress#on-first-render">On first render</a>). This is <code>lazy({ on })</code>,
done for you.</li>
<li><strong>The seed holds what the page cannot read back.</strong> Route data that the page shows only as an
element's <code>innerHTML</code>/<code>textContent</code> is left out of the resume seed and read back from the
server's HTML (a docs page's HTML: −20 %).</li>
<li><strong><code>mode: 'auto'</code></strong> picks each route's render mode from the render-mode checks, never one they
fail. A route behind a guard gets <code>'client'</code>; a route a check fails for (a browser API in what it
renders) gets <code>'client'</code>; every other route gets <code>'server'</code> (<code>'static'</code> on a static host)
(<a href="/server#mode-auto-the-build-chooses">server rendering</a>).</li>
<li><strong>Exact route sets, the core trimmed to the units the app uses, content-addressed chunks</strong>
(<a href="/compress">compress</a>).</li>
</ul>
<p>Every decision <code>qatjs compress</code> takes is in <code>dist/report.json</code> under <code>decisions</code>, with its reason;
<code>--analyze</code> prints them.</p>
<h2 id="from-a-profile-counted-on-your-machine">From a profile: counted on your machine</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs dev --count               <span class="hljs-comment"># counters of your own sessions → qat.profile.json (git-ignored)</span></span>
<span class="l">qatjs compress --profile qat.profile.json</span>
<span class="l">qatjs check --suggest           <span class="hljs-comment"># what the profile and the graph say could be cheaper</span></span></code></pre></div>
<p>A profile is counters only: route visits and <code>from → to</code> transitions by pattern, each component's
rendered and ever-seen counts. It holds no ids, URLs or values. (Its <code>signals</code> table is not
filled by <code>--count</code>.) <code>qatjs init</code> lists the file in <code>.gitignore</code>; an app made before that adds it. <code>--profile</code> adds the
profile's proposals to the report's <code>decisions</code>:</p>
<ul>
<li>a prefetch where most navigations go;</li>
<li>a component rarely on screen, to load when visible (&quot;below the fold&quot;);</li>
<li>routes visited back and forth, to merge.</li>
</ul>
<p>They are proposed, not applied, each with the reason it is not applied yet
(<a href="/compress#a-build-profile---profile">A build profile</a>). <code>--suggest</code> lists
states nothing writes (from the code), components rarely seen (from the profile), and each collection chain left as written, with why.</p>
<h2 id="opt-in-you-write-it">Opt-in: you write it</h2>
<ul>
<li><strong><code>static(() =&gt; expr)</code></strong> runs at build, in Node, with the file's imports. Its result is a literal
in place of the call, and the branches it chooses are folded
(<a href="/compress#build-time-values-static">Build-time values</a>).</li>
<li><strong><code>derived(chain, { incremental: true })</code></strong> runs a collection chain over a large deep store in
delta mode: one element changed, only that element's part of the chain runs again. On a
10,000-row report that is about 0.02 ms for a price change, against milliseconds for the chain
(<a href="/reactivity#large-collections">Large collections</a>). A <code>state(static(…))</code> of 500 elements
or more is known large without asking.</li>
<li><strong><code>store({ cold: true })</code></strong> lets a large store's unread fields go to IndexedDB and frees them;
a read brings them back (<a href="/state#large-stores-cold">Large stores</a>). Kept pages (<code>keep</code>) do not
go cold yet.</li>
</ul>
<h2 id="nothing-is-sent-anywhere">Nothing is sent anywhere</h2>
<p><strong>Qat never sends data to Qat.</strong> Any endpoint is the project's own; production collection is
opt-in, identifier-free, counters only. <code>qatjs dev --count</code> posts its counters to its own dev server,
which writes <code>qat.profile.json</code> in your project, and nowhere else. A test holds every code path of
this layer to that: no network call outside the app's own endpoints
(<code>packages/toolchain/test/no-network.test.ts</code>). The same rule is on <a href="/vitals">vitals</a> and
<a href="/compress">compress</a>.</p>
`,toc:[{level:2,id:`automatic-nothing-to-write`,text:`Automatic: nothing to write`},{level:2,id:`from-a-profile-counted-on-your-machine`,text:`From a profile: counted on your machine`},{level:2,id:`opt-in-you-write-it`,text:`Opt-in: you write it`},{level:2,id:`nothing-is-sent-anywhere`,text:`Nothing is sent anywhere`}]};export{e as default};
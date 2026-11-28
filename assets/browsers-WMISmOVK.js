var e={slug:`browsers`,title:`Browser support`,description:`A Qat app runs in browsers from 2023 on. Everything Qat uses beyond that is detected, and works without it.`,html:`<h1 id="browser-support">Browser support</h1>
<p>A Qat app runs in browsers from 2023 on. Everything Qat uses beyond that is detected, and works
without it.</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Feature</th>
<th>Qat uses it for</th>
<th>Supported from</th>
<th>Without it</th>
</tr>
</thead>
<tbody>
<tr>
<td>ES modules, dynamic <code>import()</code></td>
<td>every build</td>
<td>Chrome 63, Firefox 67, Safari 11.1</td>
<td>— (the floor)</td>
</tr>
<tr>
<td>Import maps</td>
<td><code>qatjs dev</code>; a federation shell; the <code>integrity</code> map</td>
<td>Chrome 89, Firefox 108, Safari 16.4</td>
<td>a plain build works; <code>qatjs dev</code> and federation need them</td>
</tr>
<tr>
<td>Import map <code>integrity</code></td>
<td>SRI for lazily loaded chunks</td>
<td>Chrome 127</td>
<td>ignored: the page's own scripts are still checked</td>
</tr>
<tr>
<td>Several import maps</td>
<td>a federation shell beside the integrity map</td>
<td>Chrome 133</td>
<td>the shell builds one map at boot, without the integrity section</td>
</tr>
<tr>
<td>Constructed stylesheets (<code>adoptedStyleSheets</code>)</td>
<td>component CSS in <code>qatjs dev</code> and unextracted builds</td>
<td>Chrome 73, Firefox 101, Safari 16.4</td>
<td>—</td>
</tr>
<tr>
<td>Scoped CSS</td>
<td>each <code>.qx</code> <code>&lt;style&gt;</code></td>
<td>everywhere: an attribute selector (<code>.x[q-a1b2]</code>)</td>
<td>—</td>
</tr>
<tr>
<td><code>@scope</code></td>
<td>only <code>&lt;style scope=&quot;native&quot;&gt;</code> (opt-in)</td>
<td>Chrome 118, Safari 17.4, Firefox 146</td>
<td>the default attribute scoping</td>
</tr>
<tr>
<td>View Transitions (same document)</td>
<td>route changes</td>
<td>Chrome 111, Safari 18, Firefox 144</td>
<td>the page changes without the animation</td>
</tr>
<tr>
<td><code>requestIdleCallback</code>, <code>scheduler.postTask</code></td>
<td><code>idle()</code>, <code>defer()</code></td>
<td>Chrome 47 / 94, Firefox 55 / 142</td>
<td><code>setTimeout</code> (Safari)</td>
</tr>
<tr>
<td>Declarative Shadow DOM</td>
<td>server rendering of <code>define(…, { shadow: true })</code> (<code>@qatjs/server/element</code>, <code>@qatjs/resume/element</code>)</td>
<td>Chrome 111, Firefox 123, Safari 16.4</td>
<td><code>attachShadow</code> on the client</td>
</tr>
<tr>
<td>Custom elements</td>
<td><code>define()</code>, framework remotes (bridges)</td>
<td>Chrome 67, Firefox 63, Safari 10.1</td>
<td>—</td>
</tr>
<tr>
<td><code>Proxy</code></td>
<td>deep <code>state({…})</code></td>
<td>everywhere</td>
<td>—</td>
</tr>
</tbody>
</table></div>
<ul>
<li><strong>The output</strong> is the syntax you write (ES2022): <code>qatjs compress</code> does not transpile JavaScript.
It prefixes and lowers CSS for your <code>browserslist</code>, with Lightning CSS.</li>
<li><strong>Tested</strong> in Chrome, by every Playwright suite. The other columns come from each feature's
support, and the &quot;without it&quot; paths are unit-tested (no <code>requestIdleCallback</code>, no View
Transitions).</li>
</ul>
`,toc:[]};export{e as default};
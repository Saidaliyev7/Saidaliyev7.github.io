var e={slug:`styling`,title:`Styling`,description:`A .qx file may have one <style>: its rules apply to the file's own elements only (an attribute is added to them and to the rules' last selectors),…`,html:`<h1 id="styling">Styling</h1>
<h2 id="scoped-styles">Scoped styles</h2>
<p>A <code>.qx</code> file may have one <code>&lt;style&gt;</code>: its rules apply to the file's own elements only (an attribute
is added to them and to the rules' last selectors), <code>:global(…)</code> escapes the scoping, keyframes are
renamed, and CSS nesting works.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines">10 lines</span><a class="try" href="/play#src=Ly8gYmFkZ2UucXgKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQmFkZ2UoeyB0ZXh0LCB0b25lIH0pIHsKICByZXR1cm4gPHNwYW4gY2xhc3M9ImJhZGdlIiBjbGFzczp0b25lPXt0b25lfT57dGV4dH08L3NwYW4-Cn0KCjxzdHlsZT4KLmJhZGdlIHsgcGFkZGluZzogMCA0cHg7IGJvcmRlci1yYWRpdXM6IDRweDsgfQoudG9uZS1pbmZvIHsgYmFja2dyb3VuZDogdmFyKC0taW5mbyk7IH0KLnRvbmUtd2FybiB7IGJhY2tncm91bmQ6IHZhcigtLXdhcm4pOyB9Cjwvc3R5bGU-Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// badge.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Badge</span>(<span class="hljs-params">{ text, tone }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">span</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"badge"</span> <span class="hljs-attr">class:tone</span>=<span class="hljs-string">{tone}</span>&gt;</span>{text}<span class="hljs-tag">&lt;/<span class="hljs-name">span</span>&gt;</span></span></span>
<span class="l">}</span>
<span class="l"></span>
<span class="l">&lt;style&gt;</span>
<span class="l">.<span class="hljs-property">badge</span> { <span class="hljs-attr">padding</span>: <span class="hljs-number">0</span> 4px; border-<span class="hljs-attr">radius</span>: 4px; }</span>
<span class="l">.<span class="hljs-property">tone</span>-info { <span class="hljs-attr">background</span>: <span class="hljs-title function_">var</span>(--info); }</span>
<span class="l">.<span class="hljs-property">tone</span>-warn { <span class="hljs-attr">background</span>: <span class="hljs-title function_">var</span>(--warn); }</span>
<span class="l">&lt;/style&gt;</span></code></pre></div>
<p>In <code>.tsx</code>, a sibling stylesheet imported with <code>import './badge.css' with { scope: 'component' }</code> is
scoped the same way; a plain <code>import './x.css'</code> is global.</p>
<h2 id="directives">Directives</h2>
<ul>
<li><code>class=&quot;a b&quot;</code> and <code>class={expr}</code>; <code>class:name={on}</code> toggles one class.</li>
<li><strong>Variants</strong>: <code>class:size={value}</code> with a string sets <code>size-&lt;value&gt;</code> (replacing the previous one);
any other truthy value (<code>true</code>, a number) sets the bare <code>size</code> (<code>class:size={2}</code> is <code>size</code>, not
<code>size-2</code>: pass <code>String(n)</code>); <code>null</code>, <code>undefined</code>, <code>false</code>, <code>0</code> and <code>''</code> set none.</li>
<li><code>style:color={c}</code> sets one property; <code>style={{ color, marginTop: '4px' }}</code> and <code>style=&quot;…&quot;</code> work
too. A value is set as it is, with no unit added: <code>marginTop: 4</code> sets nothing (the browser
refuses a length without a unit), so write <code>'4px'</code>. Unitless properties (<code>opacity</code>, <code>zIndex</code>,
<code>lineHeight</code>, <code>flexGrow</code>) take numbers.
All of them set styles through the CSSOM, never as an inline <code>style</code> attribute, so a strict
Content-Security-Policy (<code>style-src</code> without <code>'unsafe-inline'</code>) allows them.</li>
</ul>
<h2 id="checked-at-compile-time">Checked at compile time</h2>
<p><code>qatjs check</code> (and the editor) checks styles against what actually exists — the file's <code>&lt;style&gt;</code>,
the project's global stylesheets, and Tailwind's utilities when the project uses Tailwind. A
stylesheet is global when anything on the page loads it (CSS is not scoped): those <code>index.html</code>
links, and every plain CSS import anywhere in the import graph of its module scripts — a
component's own <code>import './card.css'</code> included — with the <code>@import</code>s inside them, relative or from
a package (<code>@import '@qatjs/ui/theme/tokens.css'</code>):</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>diagnostic</th>
<th>when</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>QX-CLASS-UNKNOWN</code> (error)</td>
<td>a static class (<code>class=&quot;…&quot;</code>, <code>class:name</code>) no stylesheet defines — with the nearest existing name as a fix-it. Every static class needs a rule somewhere: a class used only as a hook (a test's selector, <code>class=&quot;remove&quot;</code>) is reported too. Lint key <code>class-unknown</code> (<code>&quot;warn&quot;</code> or <code>&quot;off&quot;</code>), or give the hook a <code>data-</code> attribute instead</td>
</tr>
<tr>
<td><code>QX-CSS-UNUSED</code> (warning)</td>
<td>a <code>&lt;style&gt;</code> rule no element of the file can match; production builds drop it (mark it <code>/* keep */</code>, or use <code>:global()</code>)</td>
</tr>
<tr>
<td><code>QX-TOKEN-UNKNOWN</code> (warning)</td>
<td>a <code>var(--token)</code> declared nowhere in the file or the project's CSS (Tailwind's theme included) — in a <code>&lt;style&gt;</code>, and in the project's own <code>.css</code> files (a <code>var(--x, fallback)</code> needs no declaration). Lint key <code>token-unknown</code></td>
</tr>
<tr>
<td><code>QX-VARIANT-UNSTYLED</code> (warning)</td>
<td><code>class:size={value}</code> where <code>value</code> has a string-union type written in the file (<code>state&lt;'s' | 'l'&gt;</code>) and a member has no <code>.size-&lt;member&gt;</code> rule. A prop's type is not followed yet: <code>class:tone={tone}</code> with <code>tone: 'info' | 'warn'</code> is not checked</td>
</tr>
<tr>
<td><code>QX-UI-FOCUS-REMOVED</code> (error)</td>
<td>a rule of the project's <code>.css</code> files takes the focus outline away (<code>outline: none</code>, <code>0</code>, <code>transparent</code>) and nothing puts a ring back: neither the rule (<code>box-shadow</code>, a new <code>outline</code>) nor the selector's <code>:focus</code>/<code>:focus-visible</code>/<code>:focus-within</code> rule. Where the ring is drawn elsewhere, say so in the rule: <code>/* qat-ignore QX-UI-FOCUS-REMOVED — why */</code>. Lint key <code>ui-focus-removed</code></td>
</tr>
</tbody>
</table></div>
<p>Dynamic <code>class={…}</code> expressions are not checked, except that the string literals they can produce
count as used for <code>QX-CSS-UNUSED</code>.</p>
<p>In the editor, class names complete inside <code>class=&quot;…&quot;</code> and <code>class:</code>, tokens after <code>var(--</code> in
<code>&lt;style&gt;</code>, and hovering a class shows the rules that define it.</p>
`,toc:[{level:2,id:`scoped-styles`,text:`Scoped styles`},{level:2,id:`directives`,text:`Directives`},{level:2,id:`checked-at-compile-time`,text:`Checked at compile time`}]};export{e as default};
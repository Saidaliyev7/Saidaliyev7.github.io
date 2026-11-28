var e={slug:`security`,title:`Security`,description:`What Qat guarantees about markup, URLs and the build, and where each guarantee is tested.`,html:`<h1 id="security">Security</h1>
<p>What Qat guarantees about markup, URLs and the build, and where each guarantee is tested.</p>
<h2 id="data-is-data">Data is data</h2>
<p>Every binding puts a value in the page as a value:</p>
<ul>
<li><code>{x}</code> is a text node, in an element, a block (<code>{if}</code>, <code>{for}</code>, <code>{switch}</code>, <code>{try}</code>) or a list row.</li>
<li>Attributes and properties (<code>title={x}</code>, <code>class={x}</code>, <code>class:on={x}</code>, <code>data-*</code>, <code>aria-*</code>, <code>value</code>,
<code>bind:value</code>, <code>textContent</code>) are set as attribute values or properties.</li>
<li><code>style={…}</code> and <code>style:prop={…}</code> go through the CSSOM.</li>
</ul>
<p>So markup in data never becomes elements or handlers. <code>packages/compiler/test/corpus/security.test.ts</code>
runs a payload with a <code>&lt;script&gt;</code>, an <code>&lt;img onerror&gt;</code> and an attribute break-out through every one
of them.</p>
<h2 id="one-way-to-insert-html-innerhtml">One way to insert HTML: <code>innerHTML={…}</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="3 lines">3 lines</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQXJ0aWNsZSh7IGh0bWwgfSkgewogIHJldHVybiA8ZGl2IGNsYXNzPSJhcnRpY2xlLWJvZHkiIGlubmVySFRNTD17aHRtbH0gLz4KfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Article</span>(<span class="hljs-params">{ html }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"article-body"</span> <span class="hljs-attr">innerHTML</span>=<span class="hljs-string">{html}</span> /&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p><code>innerHTML</code> inserts markup as it is, unescaped. It is the one way to put markup into an element,
and with a value from data it is a <code>QX-HTML</code> warning, so every such place shows up in
<code>qatjs check</code>. An iframe's <code>srcdoc={…}</code> makes a whole document from markup (its scripts run, on the
page's origin unless the iframe has <code>sandbox</code>): from data, it is the same warning. Give it only
markup you trust, or have sanitized (DOMPurify, or your server's sanitizer). <code>qatjs migrate</code>
converts React's <code>dangerouslySetInnerHTML={{ __html: x }}</code> to it.</p>
<p>(The main spec named this <code>raw(html)</code>. <code>raw</code> already means the value behind deep state, from
<code>@qatjs/core/deep</code>, and one word has one meaning: D135.)</p>
<h2 id="urls-from-data-cannot-be-script">URLs from data cannot be script</h2>
<p>A <code>javascript:</code> or <code>vbscript:</code> URL that reaches <code>href</code>, <code>src</code>, <code>action</code>, <code>formaction</code>, <code>poster</code>,
<code>cite</code>, <code>xlink:href</code> or an <code>&lt;object&gt;</code>'s <code>data</code> from data becomes <code>about:blank#blocked</code>. That
includes mixed case, leading spaces and control characters, and tabs or newlines inside the
scheme. Other URLs pass unchanged
(<code>/path</code>, <code>https:</code>, <code>mailto:</code>, <code>tel:</code>, <code>#hash</code>, <code>data:</code> images). A static URL in your own markup
is yours.</p>
<p>The check is compiled into the module that binds the URL. The runtime carries none, so a
hand-written <code>attr(a, 'href', …)</code> through the runtime API is not checked.</p>
<h2 id="the-build">The build</h2>
<ul>
<li>No <code>eval</code>, no <code>new Function</code>, no inline event handlers. Styles go through the CSSOM, never an
inline <code>style</code> attribute. So a strict Content-Security-Policy allows a Qat app as it is.</li>
<li><code>qatjs compress</code> writes that policy, <code>dist/csp.json</code>: hashes of the inline scripts and styles,
<code>object-src 'none'</code>, no <code>unsafe-*</code>, and a nonce variant. It also adds SRI <code>integrity</code> to every
script and stylesheet, and lists every bundled package in <code>dist/audit.json</code>. See
<a href="/compress#security-sri-a-csp-the-audit">compress.md</a>.</li>
<li>The shop's browser suite runs the build under its own policy, with no violation, and checks
that a tampered chunk does not run.</li>
<li>Only <code>PUBLIC_</code> variables reach the browser. A private one in client code is a compile error
(<a href="/dev#env">dev.md</a>).</li>
</ul>
`,toc:[{level:2,id:`data-is-data`,text:`Data is data`},{level:2,id:`one-way-to-insert-html-innerhtml`,text:`One way to insert HTML: innerHTML={…}`},{level:2,id:`urls-from-data-cannot-be-script`,text:`URLs from data cannot be script`},{level:2,id:`the-build`,text:`The build`}]};export{e as default};
var e={slug:`head`,title:`<Head>`,description:`The elements move into document.head and stay reactive.`,html:`<h1 id="head"><code>&lt;Head&gt;</code></h1>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="15 lines">15 lines</span><a class="try" href="/play#src=Ly8gcHJvZHVjdC5xeAppbXBvcnQgeyBIZWFkIH0gZnJvbSAnQHFhdGpzL2hlYWQnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9kdWN0KHsgZGF0YSB9KSB7CiAgcmV0dXJuICgKICAgIDxhcnRpY2xlPgogICAgICA8SGVhZD4KICAgICAgICA8dGl0bGU-e2RhdGEubmFtZX0gwrcgU2hvcDwvdGl0bGU-CiAgICAgICAgPG1ldGEgbmFtZT0iZGVzY3JpcHRpb24iIGNvbnRlbnQ9e2RhdGEuYmx1cmJ9IC8-CiAgICAgICAgPGxpbmsgcmVsPSJjYW5vbmljYWwiIGhyZWY9e2BodHRwczovL3Nob3AuZXhhbXBsZS9wLyR7ZGF0YS5pZH1gfSAvPgogICAgICA8L0hlYWQ-CiAgICAgIDxoMT57ZGF0YS5uYW1lfTwvaDE-CiAgICA8L2FydGljbGU-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// product.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Head</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/head'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Product</span>(<span class="hljs-params">{ data }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">article</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">Head</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">title</span>&gt;</span>{data.name} · Shop<span class="hljs-tag">&lt;/<span class="hljs-name">title</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">meta</span> <span class="hljs-attr">name</span>=<span class="hljs-string">"description"</span> <span class="hljs-attr">content</span>=<span class="hljs-string">{data.blurb}</span> /&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">"canonical"</span> <span class="hljs-attr">href</span>=<span class="hljs-string">{</span>\`<span class="hljs-attr">https:</span>//<span class="hljs-attr">shop.example</span>/<span class="hljs-attr">p</span>/\${<span class="hljs-attr">data.id</span>}\`} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">Head</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>{data.name}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<ul>
<li>The elements move into <code>document.head</code> and stay reactive.</li>
<li><strong>Deduplicated</strong>: one <code>title</code>; <code>meta</code> by <code>name</code> or <code>property</code>; <code>link</code> by <code>rel</code> + <code>href</code>. For each,
the most recently mounted <code>&lt;Head&gt;</code> wins — a page's over its layout's — and unmounting restores the
previous one, or the page's own from <code>index.html</code>. Two links with one <code>rel</code> and different <code>href</code>s
are two links: a <code>&lt;link rel=&quot;canonical&quot;&gt;</code> in <code>index.html</code> stays beside a page's own. Set the
canonical in <code>&lt;Head&gt;</code> alone, the layout's as the default.</li>
<li>A <code>&lt;Head&gt;</code> inside a hidden <code>keep</code> page drops out until the page is shown again.</li>
<li>On a server-rendered route the winners are written into <code>&lt;head&gt;</code>, and the browser's <code>&lt;Head&gt;</code>
takes them over when the page resumes (<a href="/server">server rendering</a>).</li>
<li><code>{if}</code> and <code>{switch}</code> inside <code>&lt;Head&gt;</code> choose their elements once, when the <code>&lt;Head&gt;</code> is set up,
on the server and in the browser. The elements' attributes stay reactive; for a choice that
changes later, put the <code>&lt;Head&gt;</code> itself inside the <code>{if}</code>:</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="16 lines">16 lines</span><a class="try" href="/play#src=Ly8gZG9jLnF4CmltcG9ydCB7IEhlYWQgfSBmcm9tICdAcWF0anMvaGVhZCcKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERvYyh7IGRhdGEgfSkgewogIHJldHVybiAoCiAgICA8SGVhZD4KICAgICAgPHRpdGxlPntkYXRhLnRpdGxlfTwvdGl0bGU-CiAgICAgIHtpZiAoZGF0YS5zbHVnID09PSAnUkVBRE1FJyl9CiAgICAgICAgPGxpbmsgcmVsPSJjYW5vbmljYWwiIGhyZWY9Ii9kb2NzIiAvPgogICAgICB7ZWxzZX0KICAgICAgICA8bGluayByZWw9ImNhbm9uaWNhbCIgaHJlZj17YC8ke2RhdGEuc2x1Z31gfSAvPgogICAgICB7L2lmfQogICAgPC9IZWFkPgogICAgPGFydGljbGUgaW5uZXJIVE1MPXtkYXRhLmh0bWx9IC8-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// doc.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Head</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/head'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Doc</span>(<span class="hljs-params">{ data }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Head</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">title</span>&gt;</span>{data.title}<span class="hljs-tag">&lt;/<span class="hljs-name">title</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (data.slug === 'README')}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">"canonical"</span> <span class="hljs-attr">href</span>=<span class="hljs-string">"/docs"</span> /&gt;</span></span></span>
<span class="l"><span class="language-xml">      {else}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">link</span> <span class="hljs-attr">rel</span>=<span class="hljs-string">"canonical"</span> <span class="hljs-attr">href</span>=<span class="hljs-string">{</span>\`/\${<span class="hljs-attr">data.slug</span>}\`} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/if}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">Head</span>&gt;</span></span></span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">article</span> <span class="hljs-attr">innerHTML</span>=<span class="hljs-string">{data.html}</span> /&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
`,toc:[]};export{e as default};
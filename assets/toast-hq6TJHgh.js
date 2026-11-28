var e={slug:`toast`,name:`Toast`,add:`qatjs add toast`,keys:[[`Tab`,`to the toast’s action`]],components:[{name:`Toaster`,tag:`ui-toaster`,description:`where the toasts show: the last three, the newest at the bottom`,props:[{name:`label`,type:`string`,attribute:!0}],events:[]}],source:`<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>Example.qx</span><span class="code-status" data-status="31 lines, 1 reactive name">31 lines, 1 reactive name</span><a class="try" href="/play#src=aW1wb3J0IEJ1dHRvbiBmcm9tICcuL3VpL2J1dHRvbi9idXR0b24ucXgnCmltcG9ydCB7IFRvYXN0ZXIsIHRvYXN0IH0gZnJvbSAnLi91aS90b2FzdC90b2FzdC5xeCcKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEV4YW1wbGUoKSB7CiAgbGV0IHVuZG9uZSA9IHN0YXRlKDApCiAgcmV0dXJuICgKICAgIDxkaXYgY2xhc3M9ImV4YW1wbGUtcm93Ij4KICAgICAgPEJ1dHRvbgogICAgICAgCiAgICAgICAgb246Y2xpY2s9eygpID0-CiAgICAgICAgICB0b2FzdCh7CiAgICAgICAgICAgIHRpdGxlOiAnT3JkZXIgc2F2ZWQnLAogICAgICAgICAgICBib2R5OiAnVGhlIGN1c3RvbWVyIGdvdCBhbiBTTVMuJywKICAgICAgICAgICAga2luZDogJ3N1Y2Nlc3MnLAogICAgICAgICAgICBhY3Rpb246IHsgbGFiZWw6ICdVbmRvJywgcnVuOiAoKSA9PiB1bmRvbmUrKyB9LAogICAgICAgICAgfSkKICAgICAgICB9CiAgICAgID4KICAgICAgICBTaG93IGEgdG9hc3QKICAgICAgPC9CdXR0b24-CiAgICAgIDxCdXR0b24KICAgICAgIAogICAgICAgIG9uOmNsaWNrPXsoKSA9PiB0b2FzdCh7IHRpdGxlOiAnQ291bGRu4oCZdCByZWZ1bmQnLCBib2R5OiAnVGhlIHByb3ZpZGVyIHRpbWVkIG91dC4nLCBraW5kOiAnZXJyb3InIH0pfQogICAgICA-CiAgICAgICAgU2hvdyBhbiBlcnJvcgogICAgICA8L0J1dHRvbj4KICAgIDwvZGl2PgogICAgPHA-VW5kb25lIHt1bmRvbmV9IHRpbWVzPC9wPgogICAgPFRvYXN0ZXIgLz4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Button</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/button/button.qx'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">Toaster</span>, toast } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/toast/toast.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Example</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="undone">undone</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-number">0</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"example-row"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">Button</span></span></span></span>
<span class="l"><span class="language-xml"><span class="hljs-tag">       </span></span></span>
<span class="l"><span class="language-xml"><span class="hljs-tag">        <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span></span></span>
<span class="l"><span class="language-xml">          toast({</span></span>
<span class="l"><span class="language-xml">            title: 'Order saved',</span></span>
<span class="l"><span class="language-xml">            body: 'The customer got an SMS.',</span></span>
<span class="l"><span class="language-xml">            kind: 'success',</span></span>
<span class="l"><span class="language-xml">            action: { label: 'Undo', run: () =&gt; <span class="q-id q-state" data-id="undone">undone</span>++ },</span></span>
<span class="l"><span class="language-xml">          })</span></span>
<span class="l"><span class="language-xml">        }</span></span>
<span class="l"><span class="language-xml">      &gt;</span></span>
<span class="l"><span class="language-xml">        Show a toast</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">Button</span></span></span></span>
<span class="l"><span class="language-xml"><span class="hljs-tag">       </span></span></span>
<span class="l"><span class="language-xml"><span class="hljs-tag">        <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> toast({ title: 'Couldn’t refund', body: 'The provider timed out.', kind: 'error' })}</span></span>
<span class="l"><span class="language-xml">      &gt;</span></span>
<span class="l"><span class="language-xml">        Show an error</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">Button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Undone {<span class="q-id q-state" data-id="undone">undone</span>} times<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Toaster</span> /&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>undone</code> state</span></div></div>
`,addCode:`<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">npx qatjs add toast</span></code></pre></div>
`};export{e as default};
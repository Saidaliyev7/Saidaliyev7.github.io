var e={slug:`components`,title:`Components: children, slots, compound components`,description:`A component receives what is written between its tags as children, a function it renders where it wants. Elements with slot="name" go to slots.name instead…`,html:`<h1 id="components-children-slots-compound-components">Components: children, slots, compound components</h1>
<h2 id="children-and-slots-placement">Children and slots: placement</h2>
<p>A component receives what is written between its tags as <code>children</code>, a function it renders where
it wants. Elements with <code>slot=&quot;name&quot;</code> go to <code>slots.name</code> instead (<code>slots</code> is one prop, an object
of them; one that was not given is <code>undefined</code>, so <code>slots?.footer ?? …</code> is its fallback):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines">10 lines</span><a class="try" href="/play#src=Ly8gY2FyZC5xeApleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBDYXJkKHsgY2hpbGRyZW4sIHNsb3RzIH0pIHsKICByZXR1cm4gKAogICAgPGFydGljbGUgY2xhc3M9ImNhcmQiPgogICAgICA8aGVhZGVyPntzbG90cz8uaGVhZGVyfTwvaGVhZGVyPgogICAgICB7Y2hpbGRyZW59CiAgICAgIDxmb290ZXI-e3Nsb3RzPy5mb290ZXJ9PC9mb290ZXI-CiAgICA8L2FydGljbGU-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// card.qx</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Card</span>(<span class="hljs-params">{ children, slots }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">article</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"card"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">header</span>&gt;</span>{slots?.header}<span class="hljs-tag">&lt;/<span class="hljs-name">header</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {children}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">footer</span>&gt;</span>{slots?.footer}<span class="hljs-tag">&lt;/<span class="hljs-name">footer</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="12 lines">12 lines</span><a class="try" href="/play#src=Ly8gdXNhZ2UucXgKaW1wb3J0IENhcmQgZnJvbSAnLi9jYXJkLnF4JwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gVXNhZ2UoKSB7CiAgcmV0dXJuICgKICAgIDxDYXJkPgogICAgICA8aDIgc2xvdD0iaGVhZGVyIj5UaXRsZTwvaDI-CiAgICAgIDxwPkJvZHk8L3A-CiAgICAgIDxzbWFsbCBzbG90PSJmb290ZXIiPkZvb3Rlcjwvc21hbGw-CiAgICA8L0NhcmQ-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// usage.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Card</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./card.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Usage</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Card</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">h2</span> <span class="hljs-attr">slot</span>=<span class="hljs-string">"header"</span>&gt;</span>Title<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>Body<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">small</span> <span class="hljs-attr">slot</span>=<span class="hljs-string">"footer"</span>&gt;</span>Footer<span class="hljs-tag">&lt;/<span class="hljs-name">small</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">Card</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<p>Slots are about <strong>placement</strong>: the parent decides where each piece of content goes, and the pieces
know nothing about each other.</p>
<h2 id="compound-components-shared-behavior">Compound components: shared behavior</h2>
<p>When the parts must <strong>behave together</strong> — a selection, keyboard navigation between them, ARIA
relationships (<code>aria-controls</code>, <code>aria-labelledby</code>, roving <code>tabindex</code>) — make them parts of one
component. The parent provides a context; each part injects it; parts that need to be known
(for keyboard order) register while they are mounted:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="30 lines, 3 reactive names">30 lines, 3 reactive names</span><a class="try" href="/play#src=Ly8gdGFicy5xeCAoc2hvcnRlbmVkOiBleGFtcGxlcy9zaG9wL3NyYy9jb21wb25lbnRzL3RhYnMucXggaXMgdGhlIGZ1bGwgb25lKQpjb25zdCBUYWJzQ29udGV4dCA9IFN5bWJvbCgndGFicycpCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBUYWJzKHsgdmFsdWUsIGNoaWxkcmVuIH0pIHsKICBsZXQgZW1pdCA9IGVtaXRzPHsgJ3VwZGF0ZTp2YWx1ZSc6IHN0cmluZyB9PigpCiAgbGV0IG93biA9IHN0YXRlPHN0cmluZyB8IHVuZGVmaW5lZD4odW5kZWZpbmVkKQogIGxldCB0YWJzID0gc2hhbGxvdzxzdHJpbmdbXT4oW10pCiAgbGV0IHNlbGVjdGVkID0gZGVyaXZlZCh2YWx1ZSA_PyBvd24gPz8gdGFic1swXSkKICBwcm92aWRlKFRhYnNDb250ZXh0LCB7CiAgICBzZWxlY3RlZDogKCkgPT4gc2VsZWN0ZWQsCiAgICBzZWxlY3Q6IChpZDogc3RyaW5nKSA9PiAoKG93biA9IGlkKSwgZW1pdCgndXBkYXRlOnZhbHVlJywgaWQpKSwKICAgIC8vIG1vdW50J3MgY2xlYW51cCB1bnJlZ2lzdGVyczogdGhlIG9yZGVyIGlzIHRoZSB0YWJzIGFjdHVhbGx5IG9uIHRoZSBwYWdlCiAgICByZWdpc3RlcjogKGlkOiBzdHJpbmcpID0-ICgodGFicyA9IFsuLi50YWJzLCBpZF0pLCAoKSA9PiAodGFicyA9IHRhYnMuZmlsdGVyKCh0KSA9PiB0ICE9PSBpZCkpKSwKICB9KQogIHJldHVybiA8ZGl2IGNsYXNzPSJ0YWJzIj57Y2hpbGRyZW59PC9kaXY-Cn0KCmZ1bmN0aW9uIFRhYih7IGlkLCBjaGlsZHJlbiB9KSB7CiAgY29uc3QgY3R4ID0gaW5qZWN0KFRhYnNDb250ZXh0KQogIG1vdW50KCgpID0-IGN0eC5yZWdpc3RlcihpZCkpCiAgcmV0dXJuIDxidXR0b24gcm9sZT0idGFiIiBhcmlhLXNlbGVjdGVkPXtTdHJpbmcoY3R4LnNlbGVjdGVkKCkgPT09IGlkKX0gb246Y2xpY2s9eygpID0-IGN0eC5zZWxlY3QoaWQpfT57Y2hpbGRyZW59PC9idXR0b24-Cn0KCmZ1bmN0aW9uIFBhbmVsKHsgaWQsIGNoaWxkcmVuIH0pIHsKICBjb25zdCBjdHggPSBpbmplY3QoVGFic0NvbnRleHQpCiAgcmV0dXJuIDxkaXYgcm9sZT0idGFicGFuZWwiIGhpZGRlbj17Y3R4LnNlbGVjdGVkKCkgIT09IGlkfT57Y2hpbGRyZW59PC9kaXY-Cn0KClRhYnMuVGFiID0gVGFiClRhYnMuUGFuZWwgPSBQYW5lbAo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// tabs.qx (shortened: examples/shop/src/components/tabs.qx is the full one)</span></span>
<span class="l"><span class="hljs-keyword">const</span> <span class="hljs-title class_">TabsContext</span> = <span class="hljs-title class_">Symbol</span>(<span class="hljs-string">'tabs'</span>)</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Tabs</span>(<span class="hljs-params">{ value, children }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> emit = emits&lt;{ <span class="hljs-string">'update:value'</span>: string }&gt;()</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="own">own</span> = <span class="q-call q-state">state</span>&lt;string | <span class="hljs-literal">undefined</span>&gt;(<span class="hljs-literal">undefined</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="tabs">tabs</span> = <span class="q-call q-state">shallow</span>&lt;string[]&gt;([])</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-derived" data-id="selected">selected</span> = <span class="hljs-title function_"><span class="q-call q-derived">derived</span></span>(value ?? <span class="q-id q-state" data-id="own">own</span> ?? <span class="q-id q-state" data-id="tabs">tabs</span>[<span class="hljs-number">0</span>])</span>
<span class="l">  <span class="hljs-title function_">provide</span>(<span class="hljs-title class_">TabsContext</span>, {</span>
<span class="l">    <span class="hljs-attr"><span class="q-id q-derived" data-id="selected">selected</span></span>: <span class="hljs-function">() =&gt;</span> <span class="q-id q-derived" data-id="selected">selected</span>,</span>
<span class="l">    <span class="hljs-attr">select</span>: <span class="hljs-function">(<span class="hljs-params">id: string</span>) =&gt;</span> ((<span class="q-id q-state" data-id="own">own</span> = id), <span class="hljs-title function_">emit</span>(<span class="hljs-string">'update:value'</span>, id)),</span>
<span class="l">    <span class="hljs-comment">// mount's cleanup unregisters: the order is the tabs actually on the page</span></span>
<span class="l">    <span class="hljs-attr">register</span>: <span class="hljs-function">(<span class="hljs-params">id: string</span>) =&gt;</span> ((<span class="q-id q-state" data-id="tabs">tabs</span> = [...tabs, id]), <span class="hljs-function">() =&gt;</span> (<span class="q-id q-state" data-id="tabs">tabs</span> = <span class="q-id q-state" data-id="tabs">tabs</span>.<span class="hljs-title function_">filter</span>(<span class="hljs-function">(<span class="hljs-params">t</span>) =&gt;</span> t !== id))),</span>
<span class="l">  })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"tabs"</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">}</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">function</span> <span class="hljs-title function_">Tab</span>(<span class="hljs-params">{ id, children }</span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> ctx = <span class="hljs-title function_">inject</span>(<span class="hljs-title class_">TabsContext</span>)</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> ctx.<span class="hljs-title function_">register</span>(id))</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"tab"</span> <span class="hljs-attr">aria-<span class="q-id q-derived" data-id="selected">selected</span></span>=<span class="hljs-string">{String(ctx.selected()</span> === <span class="hljs-string">id)}</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> ctx.select(id)}&gt;{children}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">function</span> <span class="hljs-title function_">Panel</span>(<span class="hljs-params">{ id, children }</span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> ctx = <span class="hljs-title function_">inject</span>(<span class="hljs-title class_">TabsContext</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"tabpanel"</span> <span class="hljs-attr">hidden</span>=<span class="hljs-string">{ctx.selected()</span> !== <span class="hljs-string">id}</span>&gt;</span>{children}<span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">}</span>
<span class="l"></span>
<span class="l"><span class="hljs-title class_">Tabs</span>.<span class="hljs-property">Tab</span> = <span class="hljs-title class_">Tab</span></span>
<span class="l"><span class="hljs-title class_">Tabs</span>.<span class="hljs-property">Panel</span> = <span class="hljs-title class_">Panel</span></span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>own</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>tabs</code> state</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>selected</code> derived</span></div></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="14 lines, 1 reactive name">14 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gcHJvZHVjdC5xeAppbXBvcnQgVGFicyBmcm9tICcuL3RhYnMucXgnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBQcm9kdWN0KCkgewogIGxldCB0YWIgPSBzdGF0ZSgnYWJvdXQnKQogIHJldHVybiAoCiAgICA8VGFicyBiaW5kOnZhbHVlPXt0YWJ9PgogICAgICA8VGFicy5UYWIgaWQ9ImFib3V0Ij5BYm91dDwvVGFicy5UYWI-CiAgICAgIDxUYWJzLlRhYiBpZD0icmV2aWV3cyI-UmV2aWV3czwvVGFicy5UYWI-CiAgICAgIDxUYWJzLlBhbmVsIGlkPSJhYm91dCI-4oCmPC9UYWJzLlBhbmVsPgogICAgICA8VGFicy5QYW5lbCBpZD0icmV2aWV3cyI-4oCmPC9UYWJzLlBhbmVsPgogICAgPC9UYWJzPgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// product.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-title class_">Tabs</span> <span class="hljs-keyword">from</span> <span class="hljs-string">'./tabs.qx'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Product</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="tab">tab</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">'about'</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">Tabs</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{tab}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">Tabs.Tab</span> <span class="hljs-attr">id</span>=<span class="hljs-string">"about"</span>&gt;</span>About<span class="hljs-tag">&lt;/<span class="hljs-name">Tabs.Tab</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">Tabs.Tab</span> <span class="hljs-attr">id</span>=<span class="hljs-string">"reviews"</span>&gt;</span>Reviews<span class="hljs-tag">&lt;/<span class="hljs-name">Tabs.Tab</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">Tabs.Panel</span> <span class="hljs-attr">id</span>=<span class="hljs-string">"about"</span>&gt;</span>…<span class="hljs-tag">&lt;/<span class="hljs-name">Tabs.Panel</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">Tabs.Panel</span> <span class="hljs-attr">id</span>=<span class="hljs-string">"reviews"</span>&gt;</span>…<span class="hljs-tag">&lt;/<span class="hljs-name">Tabs.Panel</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">Tabs</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>tab</code> state</span></div></div>
<ul>
<li><code>&lt;Tabs.Tab&gt;</code> is an ordinary component reference (a member expression), in <code>.qx</code> and <code>.tsx</code>.</li>
<li><code>Tabs.Tab = Tab</code> types the part: <code>qatjs check</code> checks <code>&lt;Tabs.Tab&gt;</code>'s props and the editor goes to
its definition.</li>
<li><strong>Controlled or uncontrolled</strong>: with <code>bind:value</code> the parent owns the selection (<code>value</code> is set,
<code>update:value</code> reports changes); without it the component keeps its own.</li>
</ul>
<p>Rule of thumb: <strong>slots when the parent arranges independent content; compound components when the
parts share state and behavior.</strong></p>
<h2 id="components-of-other-frameworks-vue-angular-react">Components of other frameworks: Vue, Angular, React</h2>
<p>A component from a Vue, Angular or React package is used as a tag, like a Qat component. The
compiler sees whose it is: a package whose <code>package.json</code> has <code>vue</code>, <code>@angular/core</code> or <code>react</code> as a
peer or a dependency, or a local file that declares an Angular component (<code>@Component</code>). It wraps the
import with that framework's bridge. The component then renders with the app's own copy of its
framework, inside the Qat tree:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="15 lines, 2 reactive names">15 lines, 2 reactive names</span><a class="try" href="/play#src=aW1wb3J0IHsgVnVlRGF0ZVBpY2tlciB9IGZyb20gJ0B2dWVwaWMvdnVlLWRhdGVwaWNrZXInCmltcG9ydCB7IE9yZGVyc1RhYmxlIH0gZnJvbSAnLi9vcmRlcnMtdGFibGUuY29tcG9uZW50LnRzJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQm9va2luZygpIHsKICBsZXQgZGF5ID0gc3RhdGUobnVsbCkKICBsZXQgcGlja2VkID0gc3RhdGUoJycpCiAgcmV0dXJuICgKICAgIDxtYWluPgogICAgICA8VnVlRGF0ZVBpY2tlciBiaW5kOm1vZGVsVmFsdWU9e2RheX0gcGxhY2Vob2xkZXI9IlBpY2sgYSBkYXkiIGFyaWEtbGFiZWw9IkJvb2tpbmcgZGF5IiBvbjpjbG9zZWQ9eygpID0-IChwaWNrZWQgPSAnJyl9IC8-CiAgICAgIDxPcmRlcnNUYWJsZSByb3dzPXtbXX0gcGlja2VkPXtwaWNrZWR9IG9uOnNlbGVjdD17KG8pID0-IChwaWNrZWQgPSBvLmlkKX0gcm9sZT0icmVnaW9uIiBhcmlhLWxhYmVsPSJPcmRlcnMiPgogICAgICAgIDxwIGNsYXNzPSJub3RlIj5Qcm9qZWN0ZWQgaW50byB0aGUgdGFibGUncyBuZy1jb250ZW50LjwvcD4KICAgICAgPC9PcmRlcnNUYWJsZT4KICAgIDwvbWFpbj4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">VueDatePicker</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@vuepic/vue-datepicker'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">OrdersTable</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./orders-table.component.ts'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Booking</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="day">day</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-literal">null</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="picked">picked</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">VueDatePicker</span> <span class="hljs-attr">bind:modelValue</span>=<span class="hljs-string">{day}</span> <span class="hljs-attr">placeholder</span>=<span class="hljs-string">"Pick a day"</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"Booking day"</span> <span class="hljs-attr">on:closed</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="picked">picked</span> = '')} /&gt;</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">OrdersTable</span> <span class="hljs-attr">rows</span>=<span class="hljs-string">{[]}</span> <span class="hljs-attr"><span class="q-id q-state" data-id="picked">picked</span></span>=<span class="hljs-string">{picked}</span> <span class="hljs-attr">on:select</span>=<span class="hljs-string">{(o)</span> =&gt;</span> (<span class="q-id q-state" data-id="picked">picked</span> = o.id)} role="region" aria-label="Orders"&gt;</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"note"</span>&gt;</span>Projected into the table's ng-content.<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">OrdersTable</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>day</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>picked</code> state</span></div></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>In the tag</th>
<th>Vue (<code>@qatjs/bridge-vue/island</code>)</th>
<th>Angular (<code>@qatjs/bridge-angular/island</code>)</th>
</tr>
</thead>
<tbody>
<tr>
<td>a prop</td>
<td>a Vue prop; what Vue does not declare falls through to its root</td>
<td>an input (<code>input()</code> or <code>@Input</code>); anything else is an attribute of the host</td>
</tr>
<tr>
<td><code>on:x={fn}</code></td>
<td>its emit <code>x</code></td>
<td>its output <code>x</code></td>
</tr>
<tr>
<td><code>bind:x={v}</code></td>
<td><code>v-model</code> (<code>bind:modelValue</code>)</td>
<td>a <code>model()</code> named <code>x</code>; <code>bind:value</code> on a ControlValueAccessor (Material's controls)</td>
</tr>
<tr>
<td>children</td>
<td>the default slot; <code>slot=&quot;name&quot;</code> for a named one</td>
<td>projected into <code>ng-content</code>, by its <code>select</code></td>
</tr>
</tbody>
</table></div>
<ul>
<li><strong>Events.</strong> The handler gets the emitted value. The host element also dispatches it as a
<code>CustomEvent</code> with that value as <code>detail</code>.</li>
<li><strong>Types.</strong> <code>qatjs check</code> types each tag from the component's own types: Vue's <code>$props</code>, an
Angular class's input, model and output fields. An event the component does not emit is an
error, as is a value of the wrong type.</li>
<li><strong>Angular.</strong> It runs zoneless, one application for the page. A local Angular component compiles
for Angular's JIT, as the Angular CLI compiles one for JIT: <code>typescript</code> and
<code>@angular/compiler-cli</code> are the app's dev dependencies.</li>
</ul>
<p><strong>The cost is said.</strong> <code>qatjs compress</code> prints each framework's runtime and the components that bring
it (<code>bridged: Vue 32.15 kB gzip for src/app.qx#VueDatePicker</code>), and writes it to <code>report.json</code>
(<code>bridges</code>). <code>qatjs check --impact</code> shows its change. A route whose only interactive content is
bridged gets <code>QX-BRIDGE-ONLY</code>: it carries a framework for one component, and migrating it may pay.
Every bridged tag is noted <code>QX-BRIDGE-ISLAND</code> (info).</p>
<p><strong>On a server-rendered route</strong> the bridged component is always an island:</p>
<ul>
<li><strong>Vue:</strong> the server writes Vue's own SSR of it, and the island renders again with Vue when the
page resumes.</li>
<li><strong>Angular:</strong> the server writes its host, with the attributes it was given, <code>aria-busy</code>, and
Angular renders it in the browser.</li>
</ul>
<p>Streaming is not supported inside a bridged subtree. In <code>qatjs dev</code>, an edit of a local bridged
component swaps its island; the page does not reload, and Qat's state stays.</p>
<p>What comes along, measured on <code>examples/bridge-vue</code> and <code>examples/bridge-angular</code>:</p>
<ul>
<li><strong>Vue's runtime:</strong> about 32 kB gzip.</li>
<li><strong>Angular's:</strong> about 98 kB, compiled ahead of time. <code>qatjs compress</code> compiles the app's Angular
components with ngtsc and links partially compiled packages (Material) with Angular's linker,
as the Angular CLI does. No template is compiled in the browser, and <code>@angular/compiler</code> is not
in the browser's bundle (it was 275 kB with it); a server build (<code>dist/server/</code>) still carries
its template parser. <code>qatjs dev</code> keeps JIT: it compiles one file at a time.</li>
<li>The components' own code comes on top: a date picker, a Material table.</li>
</ul>
<h2 id="markup-as-the-browser-reads-it">Markup as the browser reads it</h2>
<p>A component's static markup is one HTML template, parsed by the browser. Four things follow:</p>
<ul>
<li>
<p><strong>HTML's nesting rules hold</strong> (<code>QX-HTML-NESTING</code>, an error): a <code>&lt;div&gt;</code> in a <code>&lt;p&gt;</code>, an <code>&lt;a&gt;</code> in an
<code>&lt;a&gt;</code>, a <code>&lt;button&gt;</code> in a <code>&lt;button&gt;</code>, a cell outside a row. The browser would move such an element out as it reads the template, and
the bindings below would not find their nodes. What a component or a block renders there is
inserted as nodes, which nothing moves: <code>&lt;p&gt;&lt;Chart /&gt;&lt;/p&gt;</code> is fine whatever <code>Chart</code> renders,
and so are rows written directly in a <code>&lt;table&gt;</code>: the compiler writes the <code>&lt;tbody&gt;</code> HTML would
put around them.</p>
</li>
<li>
<p><strong>A state attribute's boolean is its word.</strong> <code>aria-expanded={open}</code> writes <code>&quot;true&quot;</code> or <code>&quot;false&quot;</code>
(and nothing for <code>null</code>/<code>undefined</code>), as do the other ARIA attributes that take one
(<code>aria-pressed</code>, <code>aria-selected</code>, <code>aria-hidden</code>, <code>aria-disabled</code>, <code>aria-checked</code>, …) and
<code>draggable</code>, <code>spellcheck</code>, <code>contenteditable</code>. Every other attribute keeps HTML's booleans:
<code>disabled={busy}</code> is present or absent.</p>
</li>
<li>
<p><strong>A <code>&lt;select&gt;</code>'s value is set after its options</strong>, and again when they change: <code>bind:value</code> (or
<code>value={…}</code>) with options from a <code>{for}</code> — a load's data, which arrives later — shows the
state's option.</p>
</li>
<li>
<p><strong>Props spread onto an element</strong>, <code>&lt;button {...rest}&gt;</code>, bind each key as if it were written out
(<a href="/runtime#spread-onto-an-element--qatjscorespread"><code>@qatjs/core/spread</code></a>); an attribute
written after the spread wins.</p>
</li>
<li>
<p><strong>Attributes are markup's names</strong>, not React's (<code>QX-REACT-ATTR</code>, an error with the fix-it):
<code>stroke-width</code>, <code>fill-rule</code>, <code>clip-path</code>, <code>xlink:href</code> on SVG; <code>aria-label</code>, not <code>ariaLabel</code>;
<code>value</code> and <code>checked</code> for what React calls <code>defaultValue</code> and <code>defaultChecked</code>; <code>class</code> and
<code>for</code>. SVG's own camelCase names (<code>viewBox</code>, <code>gradientUnits</code>) and HTML's case-insensitive ones
(<code>tabIndex</code>, <code>readOnly</code>) are as written. <code>qatjs migrate</code> writes the real names.</p>
</li>
</ul>
<p>A component held in a state, a derived or a prop — <code>let View = state(List)</code> and <code>&lt;View /&gt;</code> —
follows it: the tag compiles to <code>&lt;Dynamic component={View} /&gt;</code>.</p>
<h2 id="accessibility-checked-at-compile-time">Accessibility: checked at compile time</h2>
<p>The compiler checks the accessibility of what it can see in the markup, in <code>.qx</code> and in <code>.tsx</code>/
<code>.jsx</code> alike. The checks are conservative: anything it cannot see (a dynamic child <code>{label}</code>, a
component, a custom element, a spread) counts as possibly accessible, so a check fires only on a
certain problem. Each diagnostic comes with a fix-it (<code>qatjs check --json</code>, the editor's quick fix,
<code>eslint --fix</code>).</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>diagnostic</th>
<th>when</th>
<th>fix-it</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>QX-A11Y-ALT</code> (error)</td>
<td>an <code>&lt;img&gt;</code> without <code>alt</code></td>
<td><code>alt=&quot;&quot;</code> (then describe the image, or keep it empty if it is decorative)</td>
</tr>
<tr>
<td><code>QX-A11Y-NAME</code> (warning)</td>
<td>a <code>&lt;button&gt;</code> or <code>&lt;a href&gt;</code> with no accessible name: no text, no dynamic child, no <code>aria-label</code>/<code>aria-labelledby</code>/<code>title</code> (an empty one is none), no <code>&lt;img alt=&quot;…&quot;&gt;</code> inside</td>
<td><code>aria-label=&quot;&quot;</code>, to fill in: until you do, it still warns</td>
</tr>
<tr>
<td><code>QX-A11Y-CLICK</code> (warning)</td>
<td><code>on:click</code> on a non-interactive element (<code>div</code>, <code>span</code>, <code>li</code>, <code>p</code>, <code>section</code>, <code>img</code>, …) without a <code>role</code> and without <code>on:keydown</code>/<code>on:keyup</code>/<code>on:keypress</code></td>
<td><code>role=&quot;button&quot; tabindex=&quot;0&quot;</code> (then handle Enter and Space) — or use a <code>&lt;button&gt;</code></td>
</tr>
<tr>
<td><code>QX-A11Y-LABEL</code> (warning)</td>
<td>an <code>&lt;input&gt;</code> (other than <code>hidden</code>, <code>submit</code>, <code>button</code>, <code>reset</code>, <code>image</code>), <code>&lt;select&gt;</code> or <code>&lt;textarea&gt;</code> with no <code>aria-label</code>/<code>aria-labelledby</code>/<code>title</code> (an empty one is none), not inside a <code>&lt;label&gt;</code> and not named by a <code>&lt;label for=&quot;id&quot;&gt;</code> of the same file</td>
<td><code>aria-label=&quot;&quot;</code>, to fill in: until you do, it still warns</td>
</tr>
<tr>
<td><code>QX-A11Y-TABINDEX</code> (warning)</td>
<td>a static <code>tabindex</code> greater than 0</td>
<td><code>tabindex=&quot;0&quot;</code></td>
</tr>
</tbody>
</table></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="15 lines, 1 reactive name">15 lines, 1 reactive name</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gU2VhcmNoKHsgcmVzdWx0cyB9KSB7CiAgbGV0IHEgPSBzdGF0ZSgnJykKICByZXR1cm4gKAogICAgPGZvcm0gcm9sZT0ic2VhcmNoIj4KICAgICAgPGxhYmVsIGZvcj0icSI-U2VhcmNoPC9sYWJlbD4KICAgICAgPGlucHV0IGlkPSJxIiB0eXBlPSJzZWFyY2giIGJpbmQ6dmFsdWU9e3F9IC8-CiAgICAgIDxidXR0b24gYXJpYS1sYWJlbD0iQ2xlYXIiIG9uOmNsaWNrPXsoKSA9PiAocSA9ICcnKX0-w5c8L2J1dHRvbj4KICAgICAgPHVsPgogICAgICAgIHtmb3IgKGNvbnN0IHIgb2YgcmVzdWx0cyl9CiAgICAgICAgICA8bGkga2V5PXtyLmlkfT48YSBocmVmPXtyLnVybH0-e3IudGl0bGV9PC9hPjwvbGk-CiAgICAgICAgey9mb3J9CiAgICAgIDwvdWw-CiAgICA8L2Zvcm0-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Search</span>(<span class="hljs-params">{ results }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="q">q</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"search"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">label</span> <span class="hljs-attr">for</span>=<span class="hljs-string">"q"</span>&gt;</span>Search<span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">id</span>=<span class="hljs-string">"q"</span> <span class="hljs-attr">type</span>=<span class="hljs-string">"search"</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{q}</span> /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"Clear"</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="q">q</span> = '')}&gt;×<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {for (const r of results)}</span></span>
<span class="l"><span class="language-xml">          <span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{r.id}</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">{r.url}</span>&gt;</span>{r.title}<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {/for}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>q</code> state</span></div></div>
<p><strong>Suppress one</strong> with a <code>qat-ignore</code> comment naming the code (or its lint name), on the line or the
line above — in JSX, inside braces:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines">10 lines</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQ2FyZCh7IG9wZW4gfSkgewogIHJldHVybiAoCiAgICA8c2VjdGlvbj4KICAgICAgey8qIHFhdC1pZ25vcmUgUVgtQTExWS1DTElDSyDigJQgdGhlIHdob2xlIGNhcmQgaXMgYSBiaWcgdGFyZ2V0OyBpdHMgaGVhZGluZyBsaW5rIGlzIHRoZSBrZXlib2FyZCBwYXRoICovfQogICAgICA8ZGl2IGNsYXNzPSJjYXJkIiBvbjpjbGljaz17b3Blbn0-CiAgICAgICAgPGgyPjxhIGhyZWY9Ii9pdGVtIj5JdGVtPC9hPjwvaDI-CiAgICAgIDwvZGl2PgogICAgPC9zZWN0aW9uPgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Card</span>(<span class="hljs-params">{ open }</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/* qat-ignore QX-A11Y-CLICK — the whole card is a big target; its heading link is the keyboard path */}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"card"</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{open}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">h2</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">"/item"</span>&gt;</span>Item<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<p><code>// qat-ignore a11y-click</code> works the same in script code; several codes may follow one
<code>qat-ignore</code>. <strong>Configure them for the project</strong> in <code>package.json</code>, like every lint (<code>off</code>, <code>warn</code>
or <code>error</code>):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span> <span class="hljs-attr">"qat"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"lint"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"a11y-name"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"off"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"a11y-tabindex"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"error"</span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span></span></code></pre></div>
<p>The components of <code>qat/ui</code> compile with none of these diagnostics, and render with zero axe
violations (WCAG 2.1 AA) in every state of <code>examples/ui-gallery</code>.</p>
`,toc:[{level:2,id:`children-and-slots-placement`,text:`Children and slots: placement`},{level:2,id:`compound-components-shared-behavior`,text:`Compound components: shared behavior`},{level:2,id:`components-of-other-frameworks-vue-angular-react`,text:`Components of other frameworks: Vue, Angular, React`},{level:2,id:`markup-as-the-browser-reads-it`,text:`Markup as the browser reads it`},{level:2,id:`accessibility-checked-at-compile-time`,text:`Accessibility: checked at compile time`}]};export{e as default};
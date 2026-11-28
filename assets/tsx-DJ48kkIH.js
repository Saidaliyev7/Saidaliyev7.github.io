var e={slug:`tsx`,title:`Qat without .qx`,description:`.qx is the recommended way to write Qat components. Standard .tsx is the compatibility way: for teams that keep a standard file type, for codebases that…`,html:`<h1 id="qat-without-qx">Qat without <code>.qx</code></h1>
<p><code>.qx</code> is the recommended way to write Qat components. Standard <code>.tsx</code> is the compatibility way: for
teams that keep a standard file type, for codebases that want unmodified <code>tsc</code>, Prettier and ESLint,
and as the first step of <code>qatjs migrate</code>. Both compile to <strong>the same output</strong>: the same runtime calls,
the same chunks, the same size and speed. A project can mix both; components import each other
across the two.</p>
<p>A <code>.tsx</code> file has no macros, no blocks and no <code>&lt;style&gt;</code>:</p>
<ul>
<li>reactivity is the explicit API: <code>const n = state(0)</code> is a signal, read <code>n()</code>, write <code>n.set(v)</code> or
<code>n.set((prev) =&gt; next)</code>. The updater form is the compiler's: an arrow or function written in the
call becomes <code>n.update(…)</code>. A function passed by name (<code>n.set(inc)</code>) is stored as the value, and
so a state that holds a function is set with an updater returning it, <code>cb.set(() =&gt; handler)</code>;</li>
<li>control flow is components from <code>@qatjs/core</code>: <code>&lt;If&gt;</code>, <code>&lt;For&gt;</code>, <code>&lt;Switch&gt;</code>, <code>&lt;Try&gt;</code>;</li>
<li>attributes are the same as in <code>.qx</code> (<code>class:</code>, <code>style:</code>, <code>on:</code>, <code>bind:</code>, <code>ref</code>, spread, <code>slot</code>),
typed by the same <code>JSX</code> namespace, so plain <code>tsc</code> reports a wrong handler or prop type.</li>
</ul>
<p>Everything you import from <code>@qatjs/core</code> for this — <code>state</code>, <code>derived</code>, <code>mount</code>, <code>If</code>, <code>For</code>, … — is a
<em>compile target</em>: the compiler turns it into exactly what the <code>.qx</code> form compiles to and removes the
import. Your <code>tsconfig.json</code> needs <code>&quot;jsx&quot;: &quot;preserve&quot;</code> and <code>&quot;jsxImportSource&quot;: &quot;@qatjs/core&quot;</code>.</p>
<h2 id="side-by-side">Side by side</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th><code>.qx</code></th>
<th><code>.tsx</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>let n = state(0)</code></td>
<td><code>const n = state(0)</code></td>
</tr>
<tr>
<td><code>n</code> (read)</td>
<td><code>n()</code></td>
</tr>
<tr>
<td><code>n = 5</code>, <code>n++</code>, <code>n += 2</code></td>
<td><code>n.set(5)</code>, <code>n.set(n() + 1)</code>, <code>n.set((v) =&gt; v + 2)</code></td>
</tr>
<tr>
<td><code>user.name = 'x'</code> (deep)</td>
<td><code>user().name = 'x'</code></td>
</tr>
<tr>
<td><code>let rows = shallow&lt;Row[]&gt;([])</code></td>
<td><code>const rows = shallow&lt;Row[]&gt;([])</code></td>
</tr>
<tr>
<td><code>let total = derived(price * qty)</code></td>
<td><code>const total = derived(() =&gt; price() * qty())</code></td>
</tr>
<tr>
<td><code>effect(() =&gt; log(n))</code></td>
<td><code>effect(() =&gt; log(n()))</code></td>
</tr>
<tr>
<td><code>watch(n, (now, before) =&gt; …)</code></td>
<td><code>watch(() =&gt; n(), (now, before) =&gt; …)</code></td>
</tr>
<tr>
<td><code>mount(fn)</code>, <code>unmount(fn)</code>, <code>idle(fn)</code></td>
<td>the same, imported from <code>@qatjs/core</code></td>
</tr>
<tr>
<td><code>let r = load(fn)</code>, <code>r.data</code></td>
<td><code>const r = load(fn)</code>, <code>r.data()</code></td>
</tr>
<tr>
<td><code>let emit = emits&lt;E&gt;()</code></td>
<td><code>const emit = emits&lt;E&gt;()</code>; declare the events in props with <code>Events&lt;E&gt;</code></td>
</tr>
<tr>
<td><code>expose({ focus })</code></td>
<td>the same; declare <code>ref?: Ref&lt;Handle&gt;</code> in props</td>
</tr>
<tr>
<td><code>track(ref(n))</code> (pass the signal)</td>
<td><code>track(n)</code> (a signal is already a value)</td>
</tr>
<tr>
<td><code>{if (a)} A {else if (b)} B {else} C {/if}</code></td>
<td><code>&lt;If when={a} fallback={&lt;If when={b} fallback={C}&gt;B&lt;/If&gt;}&gt;A&lt;/If&gt;</code></td>
</tr>
<tr>
<td><code>{for (const r of rows)} &lt;li key={r.id}&gt;{r.label}&lt;/li&gt; {/for}</code></td>
<td><code>&lt;For each={rows} key={(r) =&gt; r.id}&gt;{(r) =&gt; &lt;li&gt;{r().label}&lt;/li&gt;}&lt;/For&gt;</code></td>
</tr>
<tr>
<td><code>{for (const [i, x] of entries(xs))}</code></td>
<td><code>&lt;For each={xs}&gt;{(x, i) =&gt; …}&lt;/For&gt;</code> (<code>i()</code> is the index)</td>
</tr>
<tr>
<td><code>{switch (m)} {case 'a'} A {default} D {/switch}</code></td>
<td><code>&lt;Switch on={m}&gt;&lt;Case value=&quot;a&quot;&gt;A&lt;/Case&gt;&lt;Default&gt;D&lt;/Default&gt;&lt;/Switch&gt;</code></td>
</tr>
<tr>
<td><code>{try} … {catch (err, retry)} … {/try}</code></td>
<td><code>&lt;Try fallback={(err, retry) =&gt; …}&gt;…&lt;/Try&gt;</code> (<code>err()</code> is the error)</td>
</tr>
<tr>
<td><code>on:submit|prevent={fn}</code></td>
<td><code>on:submit={withModifiers(fn, ['prevent'])}</code> (<code>['debounce:300']</code> too; the event layer's other <code>.tsx</code> spellings: <a href="/events#in-tsx">events</a>)</td>
</tr>
<tr>
<td><code>&lt;style&gt;…&lt;/style&gt;</code></td>
<td><code>import './card.css' with { scope: 'component' }</code></td>
</tr>
<tr>
<td><code>return &lt;h1/&gt; &lt;p/&gt;</code></td>
<td><code>return [&lt;h1/&gt;, &lt;p/&gt;]</code></td>
</tr>
</tbody>
</table></div>
<p><code>&lt;If&gt;</code>, <code>&lt;For&gt;</code>, <code>&lt;Switch&gt;</code> and <code>&lt;Try&gt;</code> can also be the whole result of a component
(<code>return &lt;If when={user()} fallback={&lt;Login /&gt;}&gt;&lt;Profile /&gt;&lt;/If&gt;</code>) — the reactive form of React's
early return — or one of several results in an array; anywhere else outside JSX children they are
an error (<code>QX-CONTROL-ROOT</code>).</p>
<p>Two rules follow from &quot;a reactive read is always a call&quot;:</p>
<ul>
<li><strong>A keyed <code>&lt;For&gt;</code> item is an accessor.</strong> With <code>key</code>, a row is matched by its key and its item can be
replaced in place, so read it as <code>item()</code>. Without <code>key</code> the item is the plain value.</li>
<li><strong>No automatic unwrapping.</strong> <code>.qx</code> reads an imported signal or an injected value through <code>u()</code>
for you; in <code>.tsx</code> you call what is a signal and use what is a value.</li>
</ul>
<h2 id="a-component">A component</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>.tsx</span><span class="code-status" data-status="15 lines, 2 reactive names">15 lines, 2 reactive names</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-tsx"><span class="l"><span class="hljs-keyword">import</span> { state, derived, mount, <span class="hljs-title class_">If</span>, <span class="hljs-title class_">For</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">UserCard</span>(<span class="hljs-params">{ user }: { user: { name: <span class="hljs-built_in">string</span>; bio: <span class="hljs-built_in">string</span>; hidden?: <span class="hljs-built_in">boolean</span>; tags: <span class="hljs-built_in">string</span>[] } }</span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="likes">likes</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-number">0</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="q-id q-derived" data-id="label">label</span> = <span class="hljs-title function_"><span class="q-call q-derived">derived</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-string">\`<span class="hljs-subst">\${likes()}</span> likes\`</span>)</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">'mounted'</span>))</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">article</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"card"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">h2</span>&gt;</span>{user.name}<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">If</span> <span class="hljs-attr">when</span>=<span class="hljs-string">{!user.hidden}</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{user.bio}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">If</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">For</span> <span class="hljs-attr">each</span>=<span class="hljs-string">{user.tags}</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{(t)</span> =&gt;</span> t}&gt;{(t) =&gt; <span class="hljs-tag">&lt;<span class="hljs-name">li</span>&gt;</span>{t()}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>}<span class="hljs-tag">&lt;/<span class="hljs-name">For</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> <span class="q-id q-state" data-id="likes">likes</span>.set((n) =&gt; n + 1)}&gt;{<span class="q-id q-derived" data-id="label">label</span>()}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>likes</code> state</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>label</code> derived</span></div></div>
<p>The same component in <code>.qx</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="13 lines, 2 reactive names">13 lines, 2 reactive names</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gVXNlckNhcmQoeyB1c2VyIH0pIHsKICBsZXQgbGlrZXMgPSBzdGF0ZSgwKQogIGxldCBsYWJlbCA9IGRlcml2ZWQoYCR7bGlrZXN9IGxpa2VzYCkKICBtb3VudCgoKSA9PiBjb25zb2xlLmxvZygnbW91bnRlZCcpKQogIHJldHVybiAoCiAgICA8YXJ0aWNsZSBjbGFzcz0iY2FyZCI-CiAgICAgIDxoMj57dXNlci5uYW1lfTwvaDI-CiAgICAgIHtpZiAoIXVzZXIuaGlkZGVuKX08cD57dXNlci5iaW99PC9wPnsvaWZ9CiAgICAgIDx1bD57Zm9yIChjb25zdCB0IG9mIHVzZXIudGFncyl9PGxpIGtleT17dH0-e3R9PC9saT57L2Zvcn08L3VsPgogICAgICA8YnV0dG9uIG9uOmNsaWNrPXsoKSA9PiBsaWtlcysrfT57bGFiZWx9PC9idXR0b24-CiAgICA8L2FydGljbGU-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">UserCard</span>(<span class="hljs-params">{ user }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="likes">likes</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-number">0</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-derived" data-id="label">label</span> = <span class="hljs-title function_"><span class="q-call q-derived">derived</span></span>(<span class="hljs-string">\`<span class="hljs-subst">\${likes}</span> likes\`</span>)</span>
<span class="l">  <span class="hljs-title function_"><span class="q-call q-effect">mount</span></span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">'mounted'</span>))</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">article</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"card"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">h2</span>&gt;</span>{user.name}<span class="hljs-tag">&lt;/<span class="hljs-name">h2</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (!user.hidden)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{user.bio}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span>{for (const t of user.tags)}<span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{t}</span>&gt;</span>{t}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>{/for}<span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> <span class="q-id q-state" data-id="likes">likes</span>++}&gt;{<span class="q-id q-derived" data-id="label">label</span>}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">article</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>likes</code> state</span><span><span class="code-dot q-derived" aria-hidden="true"></span><code>label</code> derived</span></div></div>
<h2 id="events-bind-and-ref-on-a-tsx-component">Events, <code>bind:</code> and <code>ref</code> on a <code>.tsx</code> component</h2>
<p>A <code>.qx</code> component's events and handle are inferred from <code>emits&lt;E&gt;()</code> and <code>expose()</code>. A <code>.tsx</code>
component declares them in its props, with two helper types:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>.tsx</span><span class="code-status" data-status="10 lines, 1 reactive name">10 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-tsx"><span class="l"><span class="hljs-keyword">import</span> { state, emits, expose, <span class="hljs-keyword">type</span> <span class="hljs-title class_">Events</span>, <span class="hljs-keyword">type</span> <span class="hljs-title class_">Ref</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">interface</span> <span class="hljs-title class_">CounterHandle</span> { <span class="hljs-title function_">reset</span>(): <span class="hljs-built_in">void</span> }</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Counter</span>(<span class="hljs-params"><span class="hljs-attr">props</span>: { value?: <span class="hljs-built_in">number</span>; ref?: Ref&lt;CounterHandle&gt; } &amp; <span class="hljs-title class_">Events</span>&lt;{ <span class="hljs-string">'update:value'</span>: <span class="hljs-built_in">number</span> }&gt;</span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> emit = emits&lt;{ <span class="hljs-string">'update:value'</span>: <span class="hljs-built_in">number</span> }&gt;()</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="local">local</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-number">0</span>)</span>
<span class="l">  <span class="hljs-title function_">expose</span>({ <span class="hljs-attr">reset</span>: <span class="hljs-function">() =&gt;</span> <span class="q-id q-state" data-id="local">local</span>.<span class="hljs-title function_">set</span>(<span class="hljs-number">0</span>) })</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">on:click</span>=<span class="hljs-string">{()</span> =&gt;</span> emit('update:value', (props.value ?? 0) + 1)}&gt;{props.value} {<span class="q-id q-state" data-id="local">local</span>()}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>local</code> state</span></div></div>
<p><code>Events&lt;{ 'update:value': number }&gt;</code> gives the component an <code>on:update:value</code> prop and lets a parent
write <code>bind:value={n}</code> (with <code>n</code> a signal in <code>.tsx</code>, a <code>state</code> variable in <code>.qx</code>).</p>
`,toc:[{level:2,id:`side-by-side`,text:`Side by side`},{level:2,id:`a-component`,text:`A component`},{level:2,id:`events-bind-and-ref-on-a-tsx-component`,text:`Events, bind: and ref on a .tsx component`}]};export{e as default};
var e={slug:`events`,title:`Events: modifiers, gestures, events as signals`,description:`One syntax for every handler: on:event|modifiers={handler}, on elements and components, the same in .qx and .tsx. Native events pass through unchanged;…`,html:`<h1 id="events-modifiers-gestures-events-as-signals">Events: modifiers, gestures, events as signals</h1>
<p>One syntax for every handler: <code>on:event|modifiers={handler}</code>, on elements and components, the same
in <code>.qx</code> and <code>.tsx</code>. Native events pass through unchanged; there is no synthetic event system. What
the compiler can work out from literals it compiles inline. The rest comes from <code>@qatjs/core/events</code>, and
only the helpers a file uses are imported. Every helper together costs 397 B over the core, and
the core itself has none of them.</p>
<h2 id="modifiers">Modifiers</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines, 2 reactive names">10 lines, 2 reactive names</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gU2VhcmNoKCkgewogIGxldCBxID0gc3RhdGUoJycpCiAgbGV0IG9wZW4gPSBzdGF0ZShmYWxzZSkKICByZXR1cm4gKAogICAgPGZvcm0gb246c3VibWl0fHByZXZlbnQ9eygpID0-IChvcGVuID0gZmFsc2UpfT4KICAgICAgPGlucHV0IGFyaWEtbGFiZWw9IlNlYXJjaCIgb246aW5wdXR8ZGVib3VuY2U6MzAwPXsoZSkgPT4gKHEgPSBlLmN1cnJlbnRUYXJnZXQudmFsdWUpfSBvbjprZXlkb3dufGtleTpDdHJsK0t8cHJldmVudD17KCkgPT4gKG9wZW4gPSB0cnVlKX0gLz4KICAgICAgPHVsIG9uOnNjcm9sbHx0aHJvdHRsZToxMDB8cGFzc2l2ZT17KGUpID0-IChxID0gU3RyaW5nKGUuY3VycmVudFRhcmdldC5zY3JvbGxUb3ApKX0gLz4KICAgIDwvZm9ybT4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Search</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="q">q</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="open">open</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-literal">false</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">on:submit</span>|<span class="hljs-attr">prevent</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="open">open</span> = false)}&gt;</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"Search"</span> <span class="hljs-attr">on:input</span>|<span class="hljs-attr">debounce:300</span>=<span class="hljs-string">{(e)</span> =&gt;</span> (<span class="q-id q-state" data-id="q">q</span> = e.currentTarget.value)} on:keydown|key:Ctrl+K|prevent={() =&gt; (<span class="q-id q-state" data-id="open">open</span> = true)} /&gt;</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">ul</span> <span class="hljs-attr">on:scroll</span>|<span class="hljs-attr">throttle:100</span>|<span class="hljs-attr">passive</span>=<span class="hljs-string">{(e)</span> =&gt;</span> (<span class="q-id q-state" data-id="q">q</span> = String(e.currentTarget.scrollTop))} /&gt;</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>q</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>open</code> state</span></div></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Modifier</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>|prevent</code> <code>|stop</code> <code>|self</code> <code>|once</code> <code>|capture</code> <code>|passive</code></td>
<td>as before, chained in any order</td>
</tr>
<tr>
<td><code>|debounce:300</code></td>
<td>one call, 300 ms after the last event</td>
</tr>
<tr>
<td><code>|throttle:100</code></td>
<td>at most one call per 100 ms: the first at once, the last one kept</td>
</tr>
<tr>
<td><code>|key:Enter</code>, <code>|key:Ctrl+K</code></td>
<td>that <code>KeyboardEvent.key</code>, with exactly those of Ctrl, Shift, Alt and Meta held (<code>Space</code> is the space bar)</td>
</tr>
<tr>
<td><code>|long:800</code></td>
<td>on <code>on:long</code>: how long the pointer is held (500 ms without it)</td>
</tr>
<tr>
<td><code>|threshold:4</code></td>
<td>on <code>on:drag</code>: the pixels the pointer moves before the drag starts (0 without it: at once). A press that moves less is a click, and no drag event fires. It compiles to a test inline, so <code>@qatjs/core/events</code> does not grow</td>
</tr>
</tbody>
</table></div>
<ul>
<li><strong>Parameters are literals</strong> and the compiler checks them. Milliseconds are positive whole
numbers, and a key must be a <code>KeyboardEvent.key</code> name or a single character.</li>
<li><strong>There are no defaults.</strong> <code>|debounce</code> alone is an error, and its fix-it writes <code>|debounce:300</code>
for you to change.</li>
<li><strong><code>|debounce</code> and <code>|throttle</code> on one handler</strong> is an error.</li>
<li><strong><code>watch(x, fn, { debounce: 300 })</code></strong> counts the same 300 ms the same way.</li>
<li><strong>When a timed handler runs, <code>e.currentTarget</code> is still the element.</strong></li>
<li><strong>Checks run at the event.</strong> <code>|prevent</code> and <code>|stop</code> apply at the event itself, and only the
handler waits.</li>
</ul>
<h3 id="two-warnings-never-a-silent-default">Two warnings, never a silent default</h3>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Code</th>
<th>When</th>
<th>Fix-it</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>QX-EVENT-UNDEBOUNCED</code></td>
<td>an <code>on:input</code>/<code>on:keyup</code> handler that calls <code>fetch</code> or <code>load</code>, reloads a load, or writes a state some <code>load</code> reads</td>
<td>adds <code>|debounce:300</code></td>
</tr>
<tr>
<td><code>QX-EVENT-UNTHROTTLED</code></td>
<td>an <code>on:scroll</code>/<code>on:resize</code>/<code>on:pointermove</code> handler that measures layout (<code>scrollTop</code>, <code>getBoundingClientRect()</code>, …) or writes more than one signal</td>
<td>adds <code>|throttle:100</code></td>
</tr>
</tbody>
</table></div>
<p>The framework never debounces or throttles on its own: the warning tells you, and the number is
yours.</p>
<h2 id="the-handler-e-el-value">The handler: <code>(e, el, value)</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines, 2 reactive names">10 lines, 2 reactive names</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gRm9ybSgpIHsKICBsZXQgcXR5ID0gc3RhdGUoMSkKICBsZXQgbm90ZSA9IHN0YXRlKCcnKQogIHJldHVybiAoCiAgICA8Zm9ybT4KICAgICAgPGlucHV0IHR5cGU9Im51bWJlciIgYXJpYS1sYWJlbD0iUXVhbnRpdHkiIG9uOmlucHV0PXsoZSwgZWwsIHYpID0-IChxdHkgPSB2KX0gLz4KICAgICAgPHRleHRhcmVhIGFyaWEtbGFiZWw9Ik5vdGUiIG9uOmlucHV0fGRlYm91bmNlOjMwMD17KGUsIGVsLCB2KSA9PiAobm90ZSA9IHYpfSAvPgogICAgPC9mb3JtPgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Form</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="qty">qty</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-number">1</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="note">note</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">"number"</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"Quantity"</span> <span class="hljs-attr">on:input</span>=<span class="hljs-string">{(e,</span> <span class="hljs-attr">el</span>, <span class="hljs-attr">v</span>) =&gt;</span> (<span class="q-id q-state" data-id="qty">qty</span> = v)} /&gt;</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">textarea</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"Note"</span> <span class="hljs-attr">on:input</span>|<span class="hljs-attr">debounce:300</span>=<span class="hljs-string">{(e,</span> <span class="hljs-attr">el</span>, <span class="hljs-attr">v</span>) =&gt;</span> (<span class="q-id q-state" data-id="note">note</span> = v)} /&gt;</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>qty</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>note</code> state</span></div></div>
<p>A handler that declares more than the event also gets the element and, for <code>input</code> and <code>change</code>,
the field's value:</p>
<ul>
<li><strong><code>el</code> is the element the attribute is on.</strong> The compiler binds it, so it is never
<code>currentTarget</code>, and it is the same after a <code>|debounce</code> as at the event.</li>
<li><strong><code>value</code> is typed by the field.</strong> A number or range input gives a number; a checkbox or radio
gives <code>checked</code>, a boolean; a file input gives <code>files</code>; a <code>&lt;select multiple&gt;</code> gives the selected
values; everything else gives the string.</li>
<li><strong>A handler that takes only <code>e</code></strong> gets only <code>e</code>, and nothing is added to the output.</li>
<li><strong>A component's event</strong> passes its payload as the handler's argument, as before:
<code>&lt;Picker on:pick={(value) =&gt; …} /&gt;</code>. There is no element there to bind.</li>
</ul>
<h2 id="gestures">Gestures</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="11 lines, 2 reactive names">11 lines, 2 reactive names</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQ2FyZCgpIHsKICBsZXQgb3BlbiA9IHN0YXRlKGZhbHNlKQogIGxldCB4ID0gc3RhdGUoMCkKICByZXR1cm4gKAogICAgPGRpdiBjbGFzcz0iY2FyZCIgb246b3V0c2lkZT17KCkgPT4gKG9wZW4gPSBmYWxzZSl9IG9uOmVzY2FwZT17KCkgPT4gKG9wZW4gPSBmYWxzZSl9PgogICAgICA8aW1nIGFsdD0iIiBzcmM9Ii9hLnBuZyIgb246ZG91YmxldGFwPXsoKSA9PiAob3BlbiA9ICFvcGVuKX0gb246c3dpcGU6bGVmdD17KCkgPT4geC0tfSBvbjpzd2lwZTpyaWdodD17KCkgPT4geCsrfSAvPgogICAgICA8cCBvbjpsb25nPXsoKSA9PiAob3BlbiA9IHRydWUpfT5Ib2xkIGZvciB0aGUgbWVudTwvcD4KICAgICAgPGRpdiBjbGFzcz0iaGFuZGxlIiBvbjpkcmFnPXsoZCkgPT4gZC5waGFzZSA9PT0gJ21vdmUnICYmICh4ID0gZC5keCl9IC8-CiAgICA8L2Rpdj4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Card</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="open">open</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-literal">false</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="x">x</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-number">0</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"card"</span> <span class="hljs-attr">on:outside</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="open">open</span> = false)} on:escape={() =&gt; (<span class="q-id q-state" data-id="open">open</span> = false)}&gt;</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">img</span> <span class="hljs-attr">alt</span>=<span class="hljs-string">""</span> <span class="hljs-attr">src</span>=<span class="hljs-string">"/a.png"</span> <span class="hljs-attr">on:doubletap</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="open">open</span> = !<span class="q-id q-state" data-id="open">open</span>)} on:swipe:left={() =&gt; <span class="q-id q-state" data-id="x">x</span>--} on:swipe:right={() =&gt; <span class="q-id q-state" data-id="x">x</span>++} /&gt;</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">on:long</span>=<span class="hljs-string">{()</span> =&gt;</span> (<span class="q-id q-state" data-id="open">open</span> = true)}&gt;Hold for the menu<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">div</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"handle"</span> <span class="hljs-attr">on:drag</span>=<span class="hljs-string">{(d)</span> =&gt;</span> d.phase === 'move' &amp;&amp; (<span class="q-id q-state" data-id="x">x</span> = d.dx)} /&gt;</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">div</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>open</code> state</span><span><span class="code-dot q-state" aria-hidden="true"></span><code>x</code> state</span></div></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Gesture</th>
<th>Fires</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>on:outside</code></td>
<td>a pointerdown outside the element (dropdowns, dialogs)</td>
</tr>
<tr>
<td><code>on:escape</code>, <code>on:enter</code></td>
<td>keydown of that key, as <code>on:keydown|key:Escape</code></td>
</tr>
<tr>
<td><code>on:long</code></td>
<td>the pointer held 500 ms (<code>on:long|long:800</code> for another time); moving does not end it</td>
</tr>
<tr>
<td><code>on:swipe:left</code> <code>:right</code> <code>:up</code> <code>:down</code></td>
<td>more than 30 px, mostly along that axis</td>
</tr>
<tr>
<td><code>on:doubletap</code></td>
<td>two taps within 300 ms</td>
</tr>
<tr>
<td><code>on:drag</code></td>
<td>one stream <code>{ dx, dy, phase: 'start' | 'move' | 'end', event }</code>, the pointer captured</td>
</tr>
</tbody>
</table></div>
<p><code>on:drag</code> is the pointer gesture; HTML drag and drop (a <code>draggable</code> element dropped elsewhere) is
<code>on:dragstart</code>, <code>on:dragover</code>, <code>on:drop</code>. In development, two mounted handlers of one <code>|key:</code>
combination are a console warning that names both components.</p>
<h2 id="events-as-signals">Events as signals</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="6 lines">6 lines</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gSGVhZGVyKCkgewogIGxldCBzY3JvbGxlZCA9IG9uOnNjcm9sbHx0aHJvdHRsZToxMDAod2luZG93LCAoKSA9PiBzY3JvbGxZID4gMTAwKQogIGxldCBvbmxpbmUgPSBvbjpvbmxpbmUod2luZG93LCAoKSA9PiB0cnVlLCBvbjpvZmZsaW5lKHdpbmRvdywgKCkgPT4gZmFsc2UpKQogIGxldCBwb3MgPSBvbjpwb2ludGVybW92ZSh3aW5kb3csIChlKSA9PiBbZS54LCBlLnldKQogIHJldHVybiA8aGVhZGVyIGNsYXNzOmNvbXBhY3Q9e3Njcm9sbGVkfT57b25saW5lID09PSBmYWxzZSA_ICdvZmZsaW5lJyA6ICcnfSB7cG9zPy5bMF19PC9oZWFkZXI-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Header</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> scrolled = <span class="hljs-attr">on</span>:scroll|<span class="hljs-attr">throttle</span>:<span class="hljs-number">100</span>(<span class="hljs-variable language_">window</span>, <span class="hljs-function">() =&gt;</span> scrollY &gt; <span class="hljs-number">100</span>)</span>
<span class="l">  <span class="hljs-keyword">let</span> online = <span class="hljs-attr">on</span>:<span class="hljs-title function_">online</span>(<span class="hljs-variable language_">window</span>, <span class="hljs-function">() =&gt;</span> <span class="hljs-literal">true</span>, <span class="hljs-attr">on</span>:<span class="hljs-title function_">offline</span>(<span class="hljs-variable language_">window</span>, <span class="hljs-function">() =&gt;</span> <span class="hljs-literal">false</span>))</span>
<span class="l">  <span class="hljs-keyword">let</span> pos = <span class="hljs-attr">on</span>:<span class="hljs-title function_">pointermove</span>(<span class="hljs-variable language_">window</span>, <span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> [e.<span class="hljs-property">x</span>, e.<span class="hljs-property">y</span>])</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">header</span> <span class="hljs-attr">class:compact</span>=<span class="hljs-string">{scrolled}</span>&gt;</span>{online === false ? 'offline' : ''} {pos?.[0]}<span class="hljs-tag">&lt;/<span class="hljs-name">header</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p><code>on:&lt;event&gt;(target, map)</code> is a value that updates on the event: what <code>map</code> returns for the last
one, <code>undefined</code> before the first. It is read like a <code>derived</code> value, and its listener goes with
the component.</p>
<ul>
<li><strong>A third argument</strong> is another event-signal to write: one value, two events.</li>
<li><strong>Modifiers:</strong> <code>|debounce</code>, <code>|throttle</code> and <code>|key</code> apply. It reads the event and does not
handle it, so <code>|prevent</code> is an error.</li>
<li><strong>An object key</strong> with the name <code>on</code> keeps a space after the colon: <code>{ on: x }</code>.</li>
</ul>
<h2 id="forwarding-on">Forwarding: <code>on:*</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="3 lines">3 lines</span><a class="try" href="/play#src=ZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQnV0dG9uKHByb3BzKSB7CiAgcmV0dXJuIDxidXR0b24gY2xhc3M9ImJ0biIgb246Kj17cHJvcHN9Pntwcm9wcy5sYWJlbH08L2J1dHRvbj4KfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Button</span>(<span class="hljs-params">props</span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"btn"</span> <span class="hljs-attr">on:</span>*=<span class="hljs-string">{props}</span>&gt;</span>{props.label}<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<p>Every <code>on:&lt;event&gt;</code> handler the component received goes onto the element. Its types are the
element's events: a handler for the wrong event is a type error.</p>
<h2 id="reacts-names">React's names</h2>
<p><code>onClick</code>, <code>onInput</code>, <code>onKeyDown</code> and the rest are accepted on elements and compile to <code>on:click</code>,
<code>on:input</code>, <code>on:keydown</code> (<code>onDoubleClick</code> is <code>on:dblclick</code>). They take no modifiers: write the
<code>on:</code> form for those. On a component, <code>onClick</code> is an ordinary prop. <code>qatjs migrate</code> leaves them as
they are, except <code>onChange</code> on a text field, which is React's every-keystroke event: <code>on:input</code>.</p>
<h2 id="in-tsx">In <code>.tsx</code></h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th><code>.qx</code></th>
<th><code>.tsx</code></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>on:input|debounce:300={fn}</code></td>
<td><code>on:input={withModifiers(fn, ['debounce:300'])}</code></td>
</tr>
<tr>
<td><code>on:swipe:left={fn}</code></td>
<td><code>on:swipe-left={fn}</code> (a TSX name has one colon)</td>
</tr>
<tr>
<td><code>on:*={props}</code></td>
<td><code>on:_={props}</code></td>
</tr>
<tr>
<td><code>let y = on:scroll(window, map)</code></td>
<td><code>const y = listen(window, 'scroll', map)</code> from <code>@qatjs/core/events</code> (<code>y()</code> reads it)</td>
</tr>
</tbody>
</table></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>.tsx</span><span class="code-status" data-status="8 lines, 1 reactive name">8 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-tsx"><span class="l"><span class="hljs-keyword">import</span> { state, withModifiers } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { listen } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/events'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Search</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="q">q</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> y = <span class="hljs-title function_">listen</span>(<span class="hljs-variable language_">window</span>, <span class="hljs-string">'scroll'</span>, <span class="hljs-function">() =&gt;</span> scrollY)</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"Search"</span> <span class="hljs-attr">data-y</span>=<span class="hljs-string">{y()}</span> <span class="hljs-attr">on:input</span>=<span class="hljs-string">{withModifiers((e)</span> =&gt;</span> <span class="q-id q-state" data-id="q">q</span>.set(e.currentTarget.value), ['debounce:300'])} /&gt;</span></span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>q</code> state</span></div></div>
`,toc:[{level:2,id:`modifiers`,text:`Modifiers`},{level:3,id:`two-warnings-never-a-silent-default`,text:`Two warnings, never a silent default`},{level:2,id:`the-handler-e-el-value`,text:`The handler: (e, el, value)`},{level:2,id:`gestures`,text:`Gestures`},{level:2,id:`events-as-signals`,text:`Events as signals`},{level:2,id:`forwarding-on`,text:`Forwarding: on:*`},{level:2,id:`reacts-names`,text:`React's names`},{level:2,id:`in-tsx`,text:`In .tsx`}]};export{e as default};
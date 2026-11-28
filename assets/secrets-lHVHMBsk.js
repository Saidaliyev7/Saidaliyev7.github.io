var e={slug:`secrets`,title:`Secrets`,description:`A secret is a value that must not leave the user's own view: a session token, a card number, a private note. Mark it with secret(). From then on the…`,html:`<h1 id="secrets">Secrets</h1>
<p>A secret is a value that must not leave the user's own view: a session token, a card number, a
private note. Mark it with <code>secret()</code>. From then on the compiler follows it, and every place it would
leave the view is a compile error with the path it took.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/session.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { secret } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/secret'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> token = <span class="hljs-title function_">secret</span>(<span class="hljs-variable language_">sessionStorage</span>.<span class="hljs-title function_">getItem</span>(<span class="hljs-string">'session'</span>) ?? <span class="hljs-string">'guest'</span>)</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/backend.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { reveal } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/secret'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { token } <span class="hljs-keyword">from</span> <span class="hljs-string">'./session.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-comment">// the one place it goes: the app's own API, revealed there</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="hljs-title function_">headers</span> = (<span class="hljs-params"></span>) =&gt; ({ <span class="hljs-attr">authorization</span>: <span class="hljs-string">'Bearer '</span> + <span class="hljs-title function_">reveal</span>(token) })</span></code></pre></div>
<p><code>reveal(s)</code> is the only way back to the value. <code>qatjs check</code> lists each reveal as <code>QX-SECRET-REVEALED</code>
(info), so every place a secret leaves is written down and can be found.</p>
<h2 id="what-follows-a-secret">What follows a secret</h2>
<p>The compiler tracks where a value came from, not what it is called. A secret's derived values are
secrets too:</p>
<ul>
<li>a property of it, or a destructured field;</li>
<li>a template literal or a concatenation with it;</li>
<li>an array or an object that holds it;</li>
<li>what a function returns when it was given one, in this module or another;</li>
<li>a closure that returns it;</li>
<li>a <code>derived</code>, <code>state</code> or <code>load</code> over it;</li>
<li>a prop that is given one;</li>
<li>an emit's payload;</li>
<li>a <code>provide</code>, and every <code>inject</code> of the same token;</li>
<li>every field of a vault store (<code>persist: 'vault'</code>).</li>
</ul>
<h2 id="where-it-may-go">Where it may go</h2>
<p>In its own view: a secret may be shown in the markup (<code>{token}</code>, <code>title={token}</code>) and passed to a
child component that shows it. It may also be kept in a vault store. Every other sink is an error,
and the message carries the path the secret took, such as
<code>card → build() → payload → fetch()</code>:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Code</th>
<th>The sink</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>QX-SECRET-TO-SERVER</code></td>
<td><code>fetch</code> (under another name, or handed on as a callback, too), <code>navigator.sendBeacon</code>, a WebSocket or EventSource (one a function of the app returns too), an XMLHttpRequest's <code>open()</code> and <code>send()</code>, a load's request, <code>mutate</code>, a <code>qatjs api</code> call, <code>form()</code>, a form's <code>action</code>, a field of a form whose <code>action</code> is another origin's, a scenario's commit queue</td>
</tr>
<tr>
<td><code>QX-SECRET-IN-SEED</code></td>
<td>a load's data (the resume seed, snapshots), <code>report()</code>, <code>snapshot()</code>, <code>repro</code>, a replay trace</td>
</tr>
<tr>
<td><code>QX-SECRET-IN-CACHE</code></td>
<td>a load cached for everyone (<code>cache: 'static'</code> or a duration)</td>
</tr>
<tr>
<td><code>QX-SECRET-IN-URL</code></td>
<td>every attribute the browser fetches or navigates to (<code>href</code>, <code>src</code>, <code>srcset</code>, <code>action</code>, <code>formaction</code>, <code>poster</code>, <code>ping</code>, <code>data</code>, <code>background</code>, <code>xlink:href</code>, a meta refresh's <code>content</code>), a style (<code>style:…</code>, <code>style={…}</code>: a <code>url()</code> is fetched), the same properties set in code (<code>img.src =</code>, <code>new Image().src =</code>, <code>a.href =</code>), <code>navigate()</code>, <code>history.pushState</code>, <code>location</code> (through <code>window</code> or <code>document</code> too), a typed route (<code>to.user({ id })</code>), a <code>query()</code> signal</td>
</tr>
<tr>
<td><code>QX-SECRET-LOGGED</code></td>
<td><code>console.*</code>, <code>throw</code> (which reaches the error adapters), <code>explain</code></td>
</tr>
<tr>
<td><code>QX-SECRET-IN-STORAGE</code></td>
<td><code>localStorage</code>, <code>sessionStorage</code>, IndexedDB, <code>document.cookie</code>, <code>document.title</code> and <code>window.name</code> (the browser keeps them beyond the page), a store persisted anywhere but the vault, a cold store (a secret is never cold)</td>
</tr>
<tr>
<td><code>QX-SECRET-IN-SYNC</code></td>
<td><code>shared()</code>: its initial value, a write, a push</td>
</tr>
<tr>
<td><code>QX-SECRET-IN-SCENARIO</code></td>
<td>a scenario's <code>of()</code>, <code>mutate()</code> target or <code>scoped()</code>: a secret cannot be branched</td>
</tr>
</tbody>
</table></div>
<p><code>qatjs check</code> and <code>qatjs compress</code> both report them. <code>qatjs compress</code> stops before it writes anything.</p>
<h2 id="what-is-verified-and-what-is-not">What is verified, and what is not</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Verified: followed, then checked at each sink</th>
<th>Not verified: <code>QX-SECRET-ESCAPES-UNCHECKED</code> (a warning; an error with <code>--strict-secrets</code>)</th>
</tr>
</thead>
<tbody>
<tr>
<td>the app's own modules (<code>.qx</code>, <code>.tsx</code>, <code>.js</code>, <code>.ts</code>) and the imports between them</td>
<td>a function from a package (<code>node_modules</code>), or an unknown global; a function from a module <code>import()</code> loads, a global's value held in a variable (<code>const f = globalThis.hook</code>), and a function passed in as a parameter</td>
</tr>
<tr>
<td>a function's parameters and what it returns (a parameter that is ever given a secret is one)</td>
<td><code>as any</code> (its type no longer says secret)</td>
</tr>
<tr>
<td>props, emits, <code>provide</code>/<code>inject</code>, store fields, <code>{for}</code> items, <code>for…of</code></td>
<td>a dynamic key on an object the app does not hold (<code>window[k] = s</code>), and a method chosen by name (<code>obj[m](s)</code>)</td>
</tr>
<tr>
<td>JSON, <code>String()</code>, <code>Object.*</code>, <code>Math.*</code>, <code>Array.*</code>, <code>encodeURIComponent</code> and the other pure built-ins</td>
<td><code>eval</code>, <code>new Function</code>, a timer given code as a string</td>
</tr>
<tr>
<td>qat's own entries (<code>qat</code>, <code>qat/*</code>, <code>@qatjs/*</code>)</td>
<td>a bridged component's prop (React, Vue, Angular), or a package's component</td>
</tr>
</tbody>
</table></div>
<p>The analysis does not follow the order in which code runs, and it does not tell one call of a
function from another. A binding that ever holds a secret counts as one everywhere, and so does a
parameter that any call fills with one. That can report a flow that never happens (a false
positive). A flow that misses its sink in the test corpus blocks a release. The corpus is not every
flow there is, though. An outside review found sinks it lacked (an element's <code>src</code> set in
code, <code>XMLHttpRequest</code>, a cross-origin form, a style's <code>url()</code>, <code>xlink:href</code>, <code>document.title</code>).
They are in it now, and no claim of zero misses is made beyond it. It does not follow:</p>
<ul>
<li>an implicit flow: code that branches on a secret's value and sends what it learns
(<code>if (reveal(t).charCodeAt(0) &amp; 1) fetch('/bit')</code>);</li>
<li>a secret written into the fields of an instance of the app's own class
(<code>QX-SECRET-ESCAPES-UNCHECKED</code>);</li>
<li>a secret written onto a global, <code>window.x = t</code> (<code>QX-SECRET-ESCAPES-UNCHECKED</code>).</li>
</ul>
<h2 id="at-run-time">At run time</h2>
<p><code>secret()</code> returns a wrapper, as a second line of defense where the compiler cannot see.</p>
<ul>
<li>What you read from it is the value's own: <code>s.length</code>, <code>s.title</code>, <code>s[0]</code>, and an array's own
methods (<code>s.map(…)</code>, <code>filter</code>, <code>forEach</code>), spread, <code>for…of</code>, <code>Array.from</code> and destructuring
see its elements. What they derive is still a secret to the compiler: sent, stored, logged or
put in a URL, it is the same error as the secret itself.</li>
<li>It prints, serializes and spreads as <code>[secret]</code>: <code>\${s}</code>, <code>JSON.stringify(s)</code> and <code>{ ...s }</code>.</li>
<li>A string's methods see <code>[secret]</code> too, so reveal a string before computing with it.</li>
<li>Compare the revealed value, not the wrapper: a wrapper is always truthy.</li>
<li>In its own view the compiler reveals it for you: what the markup shows is unwrapped there.</li>
</ul>
<p>Devtools, <code>__qat.explain</code> and the panel show <code>🔒 secret</code>, never the value. The editor's hover shows
where it came from (<code>token → header</code>). <code>qatjs mcp</code> returns code and graphs, never a value.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/card.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { reveal, secret } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/secret'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> card = <span class="hljs-title function_">secret</span>({ <span class="hljs-attr">number</span>: <span class="hljs-string">'4111 1111 1111 1111'</span>, <span class="hljs-attr">holder</span>: <span class="hljs-string">'Ada'</span> })</span>
<span class="l"><span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>({ card }) <span class="hljs-comment">// '{"card":"[secret]"}'</span></span>
<span class="l"><span class="hljs-title function_">reveal</span>(card).<span class="hljs-property">number</span> <span class="hljs-comment">// '4111 1111 1111 1111'</span></span></code></pre></div>
<p>Vault stores keep secrets device-encrypted, server-blind: see <a href="/vault">Vault</a>.</p>
`,toc:[{level:2,id:`what-follows-a-secret`,text:`What follows a secret`},{level:2,id:`where-it-may-go`,text:`Where it may go`},{level:2,id:`what-is-verified-and-what-is-not`,text:`What is verified, and what is not`},{level:2,id:`at-run-time`,text:`At run time`}]};export{e as default};
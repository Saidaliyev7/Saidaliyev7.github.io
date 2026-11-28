var e={slug:`federation`,title:`Federation`,description:`Several apps, built and deployed on their own, on one page: a shell boots with its remotes, mounts their routes and uses what they expose. There is no…`,html:`<h1 id="federation">Federation</h1>
<p>Several apps, built and deployed on their own, on one page: a <strong>shell</strong> boots with its <strong>remotes</strong>,
mounts their routes and uses what they expose. There is no federation plugin and no bundler
runtime: each app's <code>qat.json</code> says what it exposes and which shared packages it was built
against, and the shell turns those into one <a href="https://developer.mozilla.org/docs/Web/HTML/Element/script/type/importmap" rel="noopener">import map</a>
before any module runs. Every app on the page imports <code>qat</code> and gets the same runtime.</p>
<h2 id="a-remote">A remote</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// payments/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'payments'</span>,</span>
<span class="l">  <span class="hljs-attr">exposes</span>: { <span class="hljs-string">'./routes'</span>: <span class="hljs-string">'./src/routes.js'</span> },</span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="7 lines">7 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// payments/src/routes.js: a route table on its own (no router() call)</span></span>
<span class="l"><span class="hljs-keyword">import</span> { page } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/checkout.qx'</span>),</span>
<span class="l">  <span class="hljs-string">'/:id'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/receipt.qx'</span>, { <span class="hljs-attr">load</span>: <span class="hljs-function">(<span class="hljs-params">{ params }</span>) =&gt;</span> api.<span class="hljs-title function_">receipt</span>(params.<span class="hljs-property">id</span>) }),</span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs federate payments</span></code></pre></div>
<p>writes <code>payments/dist/</code>: the exposes (each a chunk, with its pages split as usual), the shared
packages built once into <code>assets/shared/</code>, and <code>qat.json</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="9 lines">9 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span></span>
<span class="l">  <span class="hljs-attr">"name"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"payments"</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"framework"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"qat"</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"exposes"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"./routes"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"assets/routes-C5_aODp4.js"</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"shared"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span></span>
<span class="l">    <span class="hljs-attr">"qat"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"version"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"1.4.2"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"imports"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"qat"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"assets/shared/qat-qhG62abv.js"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"@qatjs/core/deep"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"…"</span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span></span>
<span class="l">    <span class="hljs-attr">"@qatjs/router"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"version"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"1.4.2"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"imports"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"@qatjs/router"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"assets/shared/qat-router-CrXpoibc.js"</span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span></span>
<span class="l">  <span class="hljs-punctuation">}</span></span>
<span class="l"><span class="hljs-punctuation">}</span></span></code></pre></div>
<p>Serve <code>dist/</code> with CORS (<code>qatjs preview</code> does): the shell loads these files from its own origin.</p>
<h2 id="a-shell">A shell</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'shop'</span>,</span>
<span class="l">  <span class="hljs-attr">remotes</span>: { <span class="hljs-attr">payments</span>: <span class="hljs-string">'https://pay.example/qat.json'</span>, <span class="hljs-attr">widgets</span>: <span class="hljs-string">'https://widgets.example/qat.json'</span> },</span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="10 lines">10 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell/src/routes.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { layout, page, router } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { remote } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/federate'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/'</span>: <span class="hljs-title function_">layout</span>(<span class="hljs-string">'./layouts/shell.qx'</span>, {</span>
<span class="l">    <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/home.qx'</span>),</span>
<span class="l">    <span class="hljs-string">'/pay/**'</span>: <span class="hljs-title function_">remote</span>(<span class="hljs-string">'payments'</span>, <span class="hljs-string">'./routes'</span>),</span>
<span class="l">  }),</span>
<span class="l">})</span></code></pre></div>
<p><code>qatjs dev</code> and <code>qatjs compress</code> (or <code>qatjs federate</code>) put the boot inline in <code>index.html</code>, in place of
the entry's module script: <code>federate()</code> fetches the remotes' manifests, injects the import map, and
then imports the entry. A remote's table is fetched on the first visit below its prefix, after the
route's guards (<code>guard(() =&gt; isAdmin(), remote('admin', './routes'), { redirect: '/' })</code> fetches
nothing for a visitor the guard turns away); its routes then render in the layout's outlet. Any
exposed module loads with <code>expose('payments', './receipt')</code>.</p>
<p>A remote that is down does not stop the shell: its routes fail where they are used, through the
router's <code>catch</code>.</p>
<h2 id="env">Env</h2>
<p>Each app's <code>import.meta.env</code> is its own: a remote's build inlines its own <code>.env</code> files, and
nothing of the shell's env reaches it. What a remote needs from the deployment, the shell passes
by name:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'shop'</span>,</span>
<span class="l">  <span class="hljs-attr">remotes</span>: { <span class="hljs-attr">payments</span>: <span class="hljs-string">'https://pay.example/qat.json'</span> },</span>
<span class="l">  <span class="hljs-attr">env</span>: [<span class="hljs-string">'PUBLIC_API_URL'</span>],</span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// payments/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'payments'</span>,</span>
<span class="l">  <span class="hljs-attr">exposes</span>: { <span class="hljs-string">'./routes'</span>: <span class="hljs-string">'./src/routes.js'</span> },</span>
<span class="l">  <span class="hljs-attr">env</span>: [<span class="hljs-string">'PUBLIC_API_URL'</span>], <span class="hljs-comment">// what it expects from the shell: recorded in its qat.json</span></span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="7 lines">7 lines</span><a class="try" href="/play#src=Ly8gcGF5bWVudHMvc3JjL3BhZ2VzL2NoZWNrb3V0LnF4CmltcG9ydCB7IFNoZWxsRW52LCB0eXBlIFNoZWxsRW52VmFsdWVzIH0gZnJvbSAnQHFhdGpzL2ZlZGVyYXRlJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQ2hlY2tvdXQoKSB7CiAgY29uc3Qgc2hlbGwgPSBpbmplY3Q8U2hlbGxFbnZWYWx1ZXM-KFNoZWxsRW52KQogIHJldHVybiA8cD5BUEkge3NoZWxsLlBVQkxJQ19BUElfVVJMfSwga2V5IHtpbXBvcnQubWV0YS5lbnYuUFVCTElDX1BBWU1FTlRTX0tFWX08L3A-Cn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// payments/src/pages/checkout.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">ShellEnv</span>, type <span class="hljs-title class_">ShellEnvValues</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/federate'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Checkout</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> shell = inject&lt;<span class="hljs-title class_">ShellEnvValues</span>&gt;(<span class="hljs-title class_">ShellEnv</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>API {shell.PUBLIC_API_URL}, key {import.meta.env.PUBLIC_PAYMENTS_KEY}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l">}</span></code></pre></div>
<ul>
<li><code>env</code> in the shell's <code>qat.federate.js</code> (passed to <code>federate({ env })</code> by the inline boot) lists
the only names its remotes see, as <code>inject(ShellEnv)</code> below a <code>remote()</code> route. A name the shell
marks <code>runtime</code> is passed too: the boot reads it from the page's <code>#qat-env</code>
(<a href="/dev#runtime-variables-one-build-for-every-deployment">runtime variables</a>).</li>
<li>A remote cannot have runtime variables of its own (it has no page; <code>qatjs compress</code> says so).</li>
<li><code>qatjs check</code> on a shell fetches each remote's <code>qat.json</code> and reports a name the remote expects
that the shell does not pass (<code>QX-FEDERATION-ENV</code>, an error); a remote it cannot reach is a
warning.</li>
</ul>
<h2 id="shared-packages-and-versions">Shared packages and versions</h2>
<ul>
<li><code>@qatjs/core</code> and every other <code>@qatjs/*</code> package are <strong>singletons</strong>, always: all apps' versions must share a
major (below 1.0, the minor: semver's caret). The <strong>shell's</strong> copy is loaded once, for everyone:
a remote that claims a newer version does not replace it. A remote built against a newer minor
than the shell's runs on the shell's, so deploy the shell first.</li>
<li><strong>What a remote can and cannot change.</strong> A remote's own modules run in the shell's page: trust a
remote as you trust your own code. But a remote cannot remap the shell's packages, nor scope over
the shell's own files, and the shell's files are checked by <code>integrity</code> (SRI) in the import map
the boot makes. <code>qatjs compress</code> refuses a remote manifest served over plain <code>http://</code>, except
from <code>localhost</code>.</li>
<li>Different majors: <code>federate()</code> throws <code>QatFederationError</code> naming each app and its version, and
the shell does not start (the message is shown on the page):
<code>@qatjs/core must have one major version, found shop @qatjs/core@1.4.0, payments @qatjs/core@2.0.0</code>.</li>
<li>Other packages listed in <code>shared: ['dayjs']</code> are shared per major: the shell's major for every app
on it; an app on another major keeps its own copy, through import-map <code>scopes</code>. A package marked
<code>singleton: true</code> in a manifest conflicts like <code>@qatjs/core</code> does.</li>
<li>A Vue or Angular remote that qat builds shares its framework's runtime the same way, as a
singleton: one Vue (or Angular) for every remote of that framework on the page, and another
major stops the boot, naming each remote (<a href="#vue-and-angular-remotes-qat-builds">below</a>).</li>
</ul>
<h3 id="import-map-keys">Import-map keys</h3>
<p>A federated build imports each shared <code>@qatjs</code> package by a short <strong>key</strong>, and the import map maps
the key. It is derived from the package's name alone, so a shell and its remotes, built apart and
on their own schedules, always agree:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>specifier</th>
<th>key</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>@qatjs/core</code></td>
<td><code>#q</code></td>
</tr>
<tr>
<td><code>@qatjs/core/&lt;entry&gt;</code> (<code>@qatjs/core/deep</code>)</td>
<td><code>#q/&lt;entry&gt;</code> (<code>#q/deep</code>)</td>
</tr>
<tr>
<td><code>@qatjs/&lt;pkg&gt;</code> (<code>@qatjs/router</code>)</td>
<td><code>#&lt;pkg&gt;</code> (<code>#router</code>)</td>
</tr>
<tr>
<td><code>@qatjs/&lt;pkg&gt;/&lt;entry&gt;</code> (<code>@qatjs/load/pages</code>)</td>
<td><code>#&lt;pkg&gt;/&lt;entry&gt;</code> (<code>#load/pages</code>)</td>
</tr>
<tr>
<td>any other shared package (<code>vue</code>, <code>dayjs</code>)</td>
<td>its name</td>
</tr>
</tbody>
</table></div>
<p><code>#</code> begins no package name and no URL, so a key is never some other specifier. A key is shorter
than the name it stands for, and every module of a federated page that imports the runtime carries
it. <code>qatjs dev</code> uses the same keys: it maps both the key and the name to one URL, so each package
is one module, and it serves its modules with keyed imports, as a build writes them.
<code>qat.json</code> lists each key it uses with the name, <code>&quot;keys&quot;: { &quot;#q&quot;: &quot;@qatjs/core&quot;, &quot;#router&quot;: &quot;@qatjs/router&quot; }</code>,
for tools that show names. The boot reads only <code>imports</code>.</p>
<h3 id="core-trimming">Core trimming</h3>
<p><code>qatjs compress</code> keeps only the runtime units an app uses (<a href="/compress#the-core-trimmed-to-the-app">compress</a>).
A shell's core serves every remote, so <code>qatjs federate</code> writes what each party uses into its
<code>qat.json</code> (<code>&quot;uses&quot;: [&quot;branch&quot;, &quot;events.delegated:click&quot;, &quot;list&quot;, &quot;list.key&quot;]</code>), and a shell's
build reads every remote's <code>qat.json</code> at its URL and keeps the union. A remote's own shared copy
is the full core. If a remote's manifest cannot be read at build time, the shell keeps the full
core and says so (<code>--analyze</code>, <code>dist/core.json</code>).</p>
<p>The shell's shared core then lists what it left out (<code>&quot;trimmed&quot;: [&quot;list.index&quot;, &quot;transition&quot;, …]</code>,
<code>&quot;events&quot;: [&quot;click&quot;, &quot;input&quot;]</code>). A remote redeployed later with a unit the shell's core does not
have stops the boot with <code>QatFederationError</code> naming the remote and the unit —
<code>qat federation: remote payments uses transition, which the shell's core leaves out</code> — the boot
calls <code>checkUnits(options.shared, await federate(options))</code> before any module runs. Rebuild the
shell to take it in. When the boot picks another party's copy of the core (a newer version), the
shell's trim does not apply.</p>
<p>The shell's state reaches a remote like any context: the shell <code>provide</code>s, the remote <code>inject</code>s,
and since there is one runtime a shell signal is reactive inside the remote.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell: provide(Symbol.for('shop.user'), user)   remote: const user = inject(Symbol.for('shop.user'))</span></span></code></pre></div>
<h2 id="react-remotes">React remotes</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// widgets/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'widgets'</span>,</span>
<span class="l">  <span class="hljs-attr">framework</span>: <span class="hljs-string">'react'</span>,</span>
<span class="l">  <span class="hljs-attr">exposes</span>: { <span class="hljs-string">'./Rating'</span>: { <span class="hljs-attr">file</span>: <span class="hljs-string">'./src/Rating.jsx'</span>, <span class="hljs-attr">props</span>: [<span class="hljs-string">'value'</span>, <span class="hljs-string">'max'</span>], <span class="hljs-attr">events</span>: [<span class="hljs-string">'rate'</span>] } },</span>
<span class="l">}</span></code></pre></div>
<p><code>qatjs federate widgets</code> builds each expose with the remote's own React, wrapped by
<code>@qatjs/bridge-react/remote</code>; its React is its own (not shared, unlike a Vue or Angular remote qat
builds). In the shell (which depends on <code>@qatjs/bridge-react</code>),
<code>federate()</code> defines each expose as a Custom Element named <code>&lt;remote&gt;-&lt;expose&gt;</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l">&lt;widgets-rating value={stars} max={<span class="hljs-number">5</span>} <span class="hljs-attr">on</span>:rate={<span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> (stars = e.<span class="hljs-property">detail</span>)} /&gt;</span></code></pre></div>
<p>Declared <code>props</code> are properties (any value) and kebab-case attributes; each event is a
<code>CustomEvent</code> whose <code>detail</code> is the callback's first argument (<code>rate</code> is the <code>onRate</code> prop on the
React side). The React remote keeps its own tooling for development; the bridge re-passes props
when the element is defined again.</p>
<h2 id="angular-remotes">Angular remotes</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="7 lines">7 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// ngwidgets/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'ngwidgets'</span>,</span>
<span class="l">  <span class="hljs-attr">framework</span>: <span class="hljs-string">'angular'</span>,</span>
<span class="l">  <span class="hljs-attr">build</span>: <span class="hljs-string">'dist/angular/browser'</span>, <span class="hljs-comment">// what \`ng build\` writes</span></span>
<span class="l">  <span class="hljs-attr">exposes</span>: { <span class="hljs-string">'./Rating'</span>: { <span class="hljs-attr">file</span>: <span class="hljs-string">'main.js'</span>, <span class="hljs-attr">props</span>: [<span class="hljs-string">'value'</span>, <span class="hljs-string">'max'</span>, <span class="hljs-string">'label'</span>], <span class="hljs-attr">events</span>: [<span class="hljs-string">'rate'</span>] } },</span>
<span class="l">}</span></code></pre></div>
<p>The Angular CLI builds the remote (<code>ng build</code>); <code>qatjs federate</code> compiles nothing for it — it finds
each expose's file in the build (<code>main-G2SHYMVU.js</code> for <code>main.js</code>) and writes <code>qat.json</code>. The
expose module exports Angular's own Custom Element behind the same contract as React's:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="9 lines">9 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-comment">// ngwidgets/src/main.ts</span></span>
<span class="l"><span class="hljs-keyword">import</span> { provideZonelessChangeDetection } <span class="hljs-keyword">from</span> <span class="hljs-string">'@angular/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { createApplication } <span class="hljs-keyword">from</span> <span class="hljs-string">'@angular/platform-browser'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { createCustomElement } <span class="hljs-keyword">from</span> <span class="hljs-string">'@angular/elements'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { adapter } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/bridge-angular/remote'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">RatingComponent</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./rating.component'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> app = <span class="hljs-keyword">await</span> <span class="hljs-title function_">createApplication</span>({ <span class="hljs-attr">providers</span>: [<span class="hljs-title function_">provideZonelessChangeDetection</span>()] })</span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">adapter</span>(<span class="hljs-title function_">createCustomElement</span>(<span class="hljs-title class_">RatingComponent</span>, { <span class="hljs-attr">injector</span>: app.<span class="hljs-property">injector</span> }), <span class="hljs-string">'ngwidgets-rating-ng'</span>)</span></code></pre></div>
<p>With <code>@qatjs/bridge-angular</code> in the shell, <code>&lt;ngwidgets-rating value={stars} label={user} on:rate={…} /&gt;</code>
works like the React one: inputs are properties, outputs are <code>CustomEvent</code>s, a shell signal passed
as a prop is re-passed when it changes. The remote carries its own Angular (zoneless: 42.1 kB gzip
for one component with Angular 22.2.3, its <code>main-*.js</code> as <code>ng build</code> writes it for
examples/federation).</p>
<h2 id="vue-and-angular-remotes-qat-builds">Vue and Angular remotes qat builds</h2>
<p>Without a <code>build</code> folder, <code>qatjs federate</code> builds a Vue or Angular remote itself. Each expose
becomes a small module: the component behind its bridge's adapter (<code>@qatjs/bridge-vue/remote</code>,
<code>@qatjs/bridge-angular/mount</code>). The framework's runtime is left out of it: Vue, or <code>@angular/*</code>,
<code>rxjs</code> and <code>tslib</code>. That runtime is built once into <code>assets/shared/</code>, with each package's entries
the exposes import (and what those import), and <code>qat.json</code> declares it shared, a singleton, with its
gzip size:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// vue-widgets/qat.federate.js: a single-file component, compiled with the remote's own Vue</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> { <span class="hljs-attr">name</span>: <span class="hljs-string">'vuewidgets'</span>, <span class="hljs-attr">framework</span>: <span class="hljs-string">'vue'</span>, <span class="hljs-attr">exposes</span>: { <span class="hljs-string">'./Stars'</span>: <span class="hljs-string">'./src/stars.vue'</span> } }</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// ng-orders/qat.federate.js: a standalone component (Angular Material's table here)</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> { <span class="hljs-attr">name</span>: <span class="hljs-string">'ngorders'</span>, <span class="hljs-attr">framework</span>: <span class="hljs-string">'angular'</span>, <span class="hljs-attr">exposes</span>: { <span class="hljs-string">'./Table'</span>: <span class="hljs-string">'./src/orders-table.component.ts'</span> } }</span></code></pre></div>
<ul>
<li>
<p><strong>One runtime per framework.</strong> The boot maps each shared package to the highest version among
the remotes that declare it. Two Vue remotes on one page load one Vue, and the shell loads its
bridge once. The bridge is the remotes' elements alone (<code>@qatjs/bridge-vue</code>, ≈ 0.8 kB): Vue loads
when a Vue remote's element connects, never on a page that shows none. Another major is a
<code>QatFederationError</code>, as for <code>qat</code>:
<code>vue must have one major version, found vuewidgets vue@3.5.44, vuedates vue@4.0.0</code>.
A remote built by its own tooling (the Angular CLI above, a React remote) declares no runtime,
so it carries its own copy.</p>
</li>
<li>
<p><strong>Props and events come from the component</strong> unless <code>qat.federate.js</code> declares them:</p>
<ul>
<li>Vue: <code>defineProps</code>, <code>defineEmits</code>, or the options' <code>props</code> and <code>emits</code>;</li>
<li>Angular: <code>input()</code>, <code>input.required()</code>, <code>model()</code> (with its <code>xChange</code> event), <code>@Input</code> (a
setter too), <code>output()</code>, <code>@Output</code>.
A component from a package has no source to read, so you declare them, as for
<code>@vuepic/vue-datepicker</code> in the example. An Angular <code>Material</code> table, a Vue date picker and an
SFC with scoped styles all work. An expose's CSS is added by its module.</li>
</ul>
</li>
<li>
<p><strong>The cost, in <code>--analyze</code>.</strong> <code>qatjs federate shell</code> reads its remotes' <code>qat.json</code> and logs each
framework's runtime once, with the remotes that share it. <code>--analyze</code> lists it in a table, and
<code>report.json</code> has it under <code>bridges</code>:</p>
<div class="code"><div class="code-bar"><span class="code-status" data-status="3 lines">3 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs"><span class="l">remotes: Vue 52.52 kB gzip, one copy shared by vuedates, vuewidgets for vuedates/Picker, vuewidgets/Stars</span>
<span class="l">remotes: Angular 197.72 kB gzip, one copy shared by ngorders for ngorders/Table</span>
<span class="l">remotes: Angular (own copy each) carried by each remote (ngwidgets: built by its own tooling) for ngwidgets/Rating</span></code></pre></div>
<p>A shared runtime keeps each package's whole entry, since another remote may use exports this
one does not. So Vue shared is 52.5 kB, where one component bundled alone is about 32 kB.
Angular's is compiled ahead of time, without its JIT compiler (366.86 kB with it); that build
needs <code>typescript</code> and <code>@angular/compiler-cli</code> installed in the remote. (The numbers: examples/federation
as <code>node build.js</code> builds it, each package's gzip from its <code>qat.json</code>.)</p>
</li>
<li>
<p><strong>The contract.</strong> <code>qatjs federate</code> writes <code>custom-elements.json</code> beside <code>qat.json</code>, typed from the
component. <code>qatjs check</code> on the shell reads each remote's manifest and writes <code>remotes.d.ts</code>, which
types each element. A prop of the wrong type, an attribute or an event the remote does not
declare is then a type error in the shell:
<code>&lt;vuewidgets-stars value=&quot;3&quot; /&gt;</code> → TS2322 (<code>value</code> is a number).</p>
</li>
<li>
<p><strong>HMR through the host.</strong> Run the remote with <code>qatjs dev</code> and point the shell at it
(<code>--remote vuewidgets=http://localhost:4305</code>). An edit to its component remounts the element
where it is: the shell's state and the props it passes are kept, and the page does not reload.
In dev the runtime comes from the remote's dev server, still one copy.</p>
</li>
<li>
<p><strong>Server rendering is <code>fragment</code> only.</strong> <code>ssr: 'import'</code> is Qat-only (the shell's server imports
a Qat remote's server entry), and <code>qatjs check</code> refuses it for a bridged remote
(<code>QX-FEDERATION-SSR</code>). In a server-rendered page, the server writes a bridged remote's element
with its attributes, and the browser renders the component in it.</p>
</li>
<li>
<p><strong>A static value on a custom element</strong> that is not a string (<code>max={5}</code>, <code>autoApply={true}</code>), or
whose name is camelCase, is set as the element's property, typed. Its attribute is written too
(kebab-case), for the server's HTML and a bridge's observed attributes. HTML would otherwise
lowercase <code>autoApply</code> to an attribute no property reads.</p>
</li>
</ul>
<h2 id="server-rendering">Server rendering</h2>
<p>A shell that <a href="/server">renders on the server</a> can render its remotes' routes there too, and the
browser resumes them like the shell's own: no node is rebuilt, and no load the server ran runs
again. The remote declares a server entry; the shell says, per mount, how its server renders it:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// payments/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> {</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'payments'</span>,</span>
<span class="l">  <span class="hljs-attr">exposes</span>: { <span class="hljs-string">'./routes'</span>: { <span class="hljs-attr">client</span>: <span class="hljs-string">'./src/routes.js'</span>, <span class="hljs-attr">server</span>: <span class="hljs-string">'./src/routes.js'</span> } },</span>
<span class="l">}</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="9 lines">9 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell/src/routes.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">router</span>({</span>
<span class="l">  <span class="hljs-string">'/'</span>: <span class="hljs-title function_">layout</span>(<span class="hljs-string">'./layouts/shell.qx'</span>, {</span>
<span class="l">    <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/home.qx'</span>, { <span class="hljs-attr">mode</span>: <span class="hljs-string">'server'</span> }),</span>
<span class="l">    <span class="hljs-string">'/pay/**'</span>: <span class="hljs-title function_">remote</span>(<span class="hljs-string">'payments'</span>, <span class="hljs-string">'./routes'</span>, { <span class="hljs-attr">ssr</span>: <span class="hljs-string">'import'</span> }),</span>
<span class="l">    <span class="hljs-string">'/account/**'</span>: <span class="hljs-title function_">remote</span>(<span class="hljs-string">'account'</span>, <span class="hljs-string">'./routes'</span>, { <span class="hljs-attr">ssr</span>: <span class="hljs-string">'fragment'</span>, <span class="hljs-attr">timeout</span>: <span class="hljs-number">1000</span> }),</span>
<span class="l">    <span class="hljs-string">'/help/**'</span>: <span class="hljs-title function_">remote</span>(<span class="hljs-string">'help'</span>, <span class="hljs-string">'./routes'</span>),</span>
<span class="l">  }),</span>
<span class="l">})</span></code></pre></div>
<ul>
<li><strong><code>ssr: 'import'</code>: same process.</strong> <code>qatjs federate payments</code> also writes the server entry as one
module (<code>server/routes-&lt;hash&gt;.mjs</code>, in <code>qat.json</code> as <code>exposes['./routes'].server</code>). Its <code>qat</code>
and <code>@qatjs/*</code> imports are bare. The shell's server fetches it once, binds those imports to its
own copies, and renders the remote's routes in its own pass, with its context (<code>provide</code>,
<code>ShellEnv</code>). A package of the shell that a remote's server entry imports is shared with
<code>share()</code> from <code>@qatjs/server/federate</code>; the server build shares the shell's <code>@qatjs/*</code>
dependencies.</li>
<li><strong><code>ssr: 'fragment'</code>: the remote's own server, ESI-style.</strong> The shell's pass writes
<code>&lt;!--qat:remote:account--&gt;</code> where the remote goes and asks the remote's server for that HTML:
<code>GET &lt;remote&gt;/__qat/fragment?expose=./routes&amp;path=/7</code>. <code>qatjs federate</code> writes that server as
<code>dist/server/entry.mjs</code>; <code>node dist/server/entry.mjs</code> or <code>qatjs preview</code> runs it. The answer
(<code>{ $schema, version: 1, html, n, l, d, m, css }</code>) is the outlet's content, rendered with every
load settled, plus the remote's state. If it arrives within <code>timeout</code> (default 1000 ms), it
replaces the marker. Otherwise the marker stays, and the browser renders the remote: the client
path. The fragment is rendered without the shell around it, so only <code>ShellEnv</code> (sent along)
reaches it, not the shell's other context. A value that differs in the browser (the signed-in
user, say) updates just that node on resume.</li>
<li><strong>Without <code>ssr</code></strong>, the remote's routes are <code>'client'</code> routes: the shell's server sends the
shell, and the browser renders them, as before. A remote that is down, or whose server entry
fails to load, is rendered by the browser for that request; the next request tries again.</li>
</ul>
<p><strong>Resume.</strong> A remote with a server entry is built resumable: its route numbers carry its name
(<code>'payments:0'</code>, as HMR keys do), so its modules and route data sit in the page's state next to
the shell's. Its component loads are positions in the one pass. When the browser will count them
differently (a fragment, a remote it renders itself), the server shifts the positions after the
remote, or leaves them to the browser. <code>@qatjs/resume</code> is shared like <code>qat</code>: list it in each
party's dependencies. A shared <code>@qatjs/resume</code> does not stop the core from being trimmed.</p>
<p><code>examples/federation</code> mounts all three below <code>/ssr</code> (<code>e2e/ssr.spec.js</code>): payments imported, account
as a fragment (its <code>/slow</code> page outlasts the timeout and falls back to the browser), and account
again at <code>/ssr/me</code> without <code>ssr</code>. The React widget on <code>/ssr</code> is client-only by nature: the server
writes its element, and React renders inside it.</p>
<h2 id="a-remotes-newer-deploy-in-an-open-page">A remote's newer deploy, in an open page</h2>
<p>A shell that imports <code>@qatjs/federate/live</code> switches each remote's newer deploy into the open page.
Each remote is handled on its own, as <a href="/compress#switching-in-place-qatjscoreversionlive"><code>@qatjs/core/version/live</code></a>
handles the shell's own deploys:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell/src/main.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-string">'@qatjs/federate/live'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> routes <span class="hljs-keyword">from</span> <span class="hljs-string">'./routes.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">render</span>(routes, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">getElementById</span>(<span class="hljs-string">'app'</span>))</span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// payments/src/routes.js: a live build, as an app opts in</span></span>
<span class="l"><span class="hljs-keyword">import</span> <span class="hljs-string">'@qatjs/core/version/live'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { page } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> { <span class="hljs-string">'/'</span>: <span class="hljs-title function_">page</span>(<span class="hljs-string">'./pages/checkout.qx'</span>) }</span></code></pre></div>
<p><code>qatjs federate</code> writes the remote's build id into its <code>qat.json</code>. When the remote defines elements,
it also writes a hash of its <code>custom-elements.json</code> (<code>contract</code>). When the page comes back or
navigates, the shell reads each remote's <code>qat.json</code> again. For a newer build:</p>
<ul>
<li>
<p><strong>A changed remote switches alone.</strong> Its <code>versions.json</code> is checked as the shell's would be: state
signatures, routes, <code>qatjs api</code> operations and markup. At a quiet moment its changed components are
imported and re-created where they are, with their state, and their loads start from the data
they had. The shell and the other remotes are not touched.</p>
</li>
<li>
<p><strong>A contract change blocks only that remote.</strong> The shell was checked against the elements it
booted with, so that remote keeps its build until the next full load. The others still switch.</p>
</li>
<li>
<p><strong>A pinned remote is never switched.</strong> It keeps the build the page booted with:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> { <span class="hljs-attr">name</span>: <span class="hljs-string">'shop'</span>, <span class="hljs-attr">remotes</span>: { <span class="hljs-attr">payments</span>: <span class="hljs-string">'https://pay.example/qat.json'</span> }, <span class="hljs-attr">pin</span>: [<span class="hljs-string">'payments'</span>] }</span></code></pre></div>
</li>
<li>
<p><strong>A React, Vue or Angular remote</strong> is not switched in place: the next full load has it.</p>
</li>
</ul>
<p><code>__qat.explain('remotes')</code> gives each remote's running build, the newest one seen, and its state
(<code>running</code>, <code>waiting</code>, <code>switched</code>, <code>kept</code>, <code>pinned</code>) with the reason.</p>
<h2 id="developing-a-remote">Developing a remote</h2>
<p>In dev every app is its own <code>qatjs dev</code>, and HMR crosses apps: the shell page's dev client listens to
its own server and to every remote whose manifest is in dev form.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="2 lines">2 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs dev payments --port 5174</span>
<span class="l">qatjs dev shell --remote payments=http://localhost:5174</span></code></pre></div>
<ul>
<li>
<p><strong>The dev manifest.</strong> A remote's <code>qatjs dev</code> serves <code>qat.json</code> with its exposes pointing at its
per-file URLs (no bundle), <code>&quot;dev&quot;: true</code>, <code>&quot;hmr&quot;: &quot;ws://localhost:5174/__qat/hmr&quot;</code>, and its own
packages (its import map, minus the shared ones), which <code>federate()</code> scopes to its origin. It
sends CORS headers.</p>
</li>
<li>
<p><strong>Updates</strong> follow the <a href="/dev#hmr">HMR table</a> unchanged, two hops (remote server → shell page,
well under 100 ms): a remote component re-renders in place with its state kept (its HMR keys are
prefixed with the remote's name, so two remotes' <code>button.qx</code> never collide); a remote <code>routes.js</code>
replaces that table in the shell's router with the current page kept; a change to a remote's
<code>qat.federate.js</code> (an expose added, shared versions changed) is a full reload, with the overlay
saying why — the import map cannot change in place.</p>
</li>
<li>
<p><strong>Pointing a remote elsewhere, dev only:</strong> <code>--remote payments=http://localhost:5174</code> (a base URL
gets <code>/qat.json</code>), or in <code>.env.development</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>.env</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ini"><span class="l"><span class="hljs-attr">PUBLIC_QAT_REMOTE_PAYMENTS</span>=http://localhost:<span class="hljs-number">5174</span>/qat.json</span></code></pre></div>
<p>A floating panel (dev builds only) lists each remote and where it comes from.</p>
</li>
</ul>
<h3 id="inside-the-real-shell---shell">Inside the real shell: <code>--shell</code></h3>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs dev payments --shell https://portal.example --token <span class="hljs-string">"<span class="hljs-variable">$PORTAL_OVERRIDE_TOKEN</span>"</span></span></code></pre></div>
<p>opens the deployed shell with <code>payments</code> loaded from your dev server
(<code>?__qat_override=&lt;token&gt;&amp;__qat_remote=payments=http://localhost:5173/qat.json</code>). The shell has to
opt in:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="6 lines">6 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// shell/qat.federate.js</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-title function_">default</span> ({ env }) =&gt; ({</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'portal'</span>,</span>
<span class="l">  <span class="hljs-attr">remotes</span>: { <span class="hljs-attr">payments</span>: <span class="hljs-string">'https://pay.example/qat.json'</span> },</span>
<span class="l">  <span class="hljs-attr">overrides</span>: { <span class="hljs-attr">token</span>: env.<span class="hljs-property">PUBLIC_QAT_OVERRIDE_TOKEN</span> },</span>
<span class="l">})</span></code></pre></div>
<p>The override is accepted only when the token matches; it is then kept for that browser
(localStorage) until <code>?__qat_override=off</code>, and it can only replace remotes the shell already has.
A shell without <code>overrides</code> ignores override attempts entirely. The token is a switch, not a
secret — it ships in the page — so set it in staging builds, not in builds that must never load
code from elsewhere. <code>--token</code> defaults to <code>PUBLIC_QAT_OVERRIDE_TOKEN</code> from the remote's own env;
<code>--no-open</code> prints the URL instead of opening it.</p>
<h3 id="demo">Demo</h3>
<p><code>examples/federation</code>: a shell, two Qat remotes (<code>payments</code>, <code>account</code>) and a React remote
(<code>widgets</code>). <code>pnpm e2e</code> there runs the built apps (<code>playwright.config.js</code>: singleton merge, major
mismatch, React isolation, a shell signal inside a remote) and the dev setup
(<code>playwright.dev.config.js</code>: remote component and route edits, a new expose, <code>--shell</code> with and
without the token).</p>
`,toc:[{level:2,id:`a-remote`,text:`A remote`},{level:2,id:`a-shell`,text:`A shell`},{level:2,id:`env`,text:`Env`},{level:2,id:`shared-packages-and-versions`,text:`Shared packages and versions`},{level:3,id:`import-map-keys`,text:`Import-map keys`},{level:3,id:`core-trimming`,text:`Core trimming`},{level:2,id:`react-remotes`,text:`React remotes`},{level:2,id:`angular-remotes`,text:`Angular remotes`},{level:2,id:`vue-and-angular-remotes-qat-builds`,text:`Vue and Angular remotes qat builds`},{level:2,id:`server-rendering`,text:`Server rendering`},{level:2,id:`a-remotes-newer-deploy-in-an-open-page`,text:`A remote's newer deploy, in an open page`},{level:2,id:`developing-a-remote`,text:`Developing a remote`},{level:3,id:`inside-the-real-shell---shell`,text:`Inside the real shell: --shell`},{level:3,id:`demo`,text:`Demo`}]};export{e as default};
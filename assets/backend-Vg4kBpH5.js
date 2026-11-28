var e={slug:`backend`,title:`Backend contracts`,description:`The backend already describes itself: an OpenAPI document, its auth scopes, its validation rules. Qat reads that description once, at build time, and the…`,html:`<h1 id="backend-contracts">Backend contracts</h1>
<p>The backend already describes itself: an OpenAPI document, its auth scopes, its validation rules.
Qat reads that description once, at build time, and the app is typed and checked against it:</p>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>From the backend</th>
<th>In the app</th>
<th>Checked by</th>
</tr>
</thead>
<tbody>
<tr>
<td>OpenAPI operations</td>
<td><code>api.orders.create(…)</code>, typed params, responses and errors</td>
<td>TypeScript; <code>qatjs check --api-drift</code></td>
</tr>
<tr>
<td>A request body's schema</td>
<td><code>form(api.orders.create)</code>: fields, required, length, pattern</td>
<td><code>QX-FORM-UNKNOWN-FIELD</code>, <code>QX-FORM-SCHEMA-DRIFT</code></td>
</tr>
<tr>
<td>Permissions (policy.json or the OAuth scopes)</td>
<td><code>can('orders.place')</code></td>
<td><code>QX-POLICY-UNKNOWN</code>; <code>qatjs check --policy</code></td>
</tr>
<tr>
<td>Message catalogs (locales/*.json)</td>
<td><code>t('checkout.title')</code></td>
<td><code>QX-I18N-MISSING-KEY</code>, <code>QX-I18N-DEFAULT-DRIFT</code></td>
</tr>
<tr>
<td>Your error tracker</td>
<td><code>onError(sentry(…))</code>, <code>onError(otel(…))</code></td>
<td>the <code>.qx</code> line in every stack</td>
</tr>
</tbody>
</table></div>
<p>Every example on this page is type-checked inside <code>examples/shop</code>, against the client it generates
(<code>packages/toolchain/test/docs-backend.test.ts</code>).</p>
<h2 id="a-typed-client-qatjs-api">A typed client: <code>qatjs api</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs api openapi.json --out src/contract</span></code></pre></div>
<p><code>qatjs api</code> reads an OpenAPI document — a file or a URL, OpenAPI 3.x or Swagger 2.0, JSON or YAML —
and writes <code>src/contract/index.ts</code>: one namespace per tag, one function per operation, <code>fetch</code> only.
It records the source in <code>package.json#qat.api</code>, so <code>qatjs api</code> alone regenerates:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span> <span class="hljs-attr">"qat"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"api"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"source"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"openapi.json"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"out"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"src/contract"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"validate"</span><span class="hljs-punctuation">:</span> <span class="hljs-literal"><span class="hljs-keyword">true</span></span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span></span></code></pre></div>
<p>A document behind auth: the token is used for the request and never written anywhere.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs api https://api.example.com/openapi.json --header <span class="hljs-string">"Authorization: Bearer <span class="hljs-variable">$QAT_API_TOKEN</span>"</span></span></code></pre></div>
<p>In a <code>load</code>, pass the load's <code>signal</code> on: leaving the page aborts the request. The compiler keys the
load by operation and params (<code>['reviews.list', { id }]</code>), so two components asking for the same
reviews share one request.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="12 lines, 1 reactive name">12 lines, 1 reactive name</span><a class="try" href="/play#src=aW1wb3J0IHsgYXBpIH0gZnJvbSAnLi4vY29udHJhY3QvaW5kZXgudHMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBSZXZpZXdzKHsgaWQgfTogeyBpZDogc3RyaW5nIH0pIHsKICBsZXQgcmV2aWV3cyA9IGxvYWQoKHsgc2lnbmFsIH0pID0-IGFwaS5yZXZpZXdzLmxpc3QoeyBpZCB9LCB7IHNpZ25hbCB9KSkKICByZXR1cm4gKAogICAgPHVsIGNsYXNzPSJyZXZpZXdzIj4KICAgICAge2ZvciAoY29uc3QgciBvZiByZXZpZXdzLmRhdGEgPz8gW10pfQogICAgICAgIDxsaSBrZXk9e3IudGV4dH0-e3IudGV4dH08L2xpPgogICAgICB7L2Zvcn0KICAgIDwvdWw-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { api } <span class="hljs-keyword">from</span> <span class="hljs-string">'../contract/index.ts'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Reviews</span>(<span class="hljs-params">{ id }: { id: string }</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-load" data-id="reviews">reviews</span> = <span class="hljs-title function_"><span class="q-call q-load">load</span></span>(<span class="hljs-function">(<span class="hljs-params">{ signal }</span>) =&gt;</span> api.<span class="hljs-property"><span class="q-id q-load" data-id="reviews">reviews</span></span>.<span class="hljs-title function_">list</span>({ id }, { signal }))</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">ul</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"reviews"</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {for (const r of <span class="q-id q-load" data-id="reviews">reviews</span>.data ?? [])}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{r.text}</span>&gt;</span>{r.text}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/for}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-load" aria-hidden="true"></span><code>reviews</code> load</span></div></div>
<p>Where requests go, and with what headers, is set once:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-keyword">import</span> { configure } <span class="hljs-keyword">from</span> <span class="hljs-string">'./contract/index.ts'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> <span class="hljs-title function_">token</span> = (<span class="hljs-params"></span>) =&gt; <span class="hljs-variable language_">sessionStorage</span>.<span class="hljs-title function_">getItem</span>(<span class="hljs-string">'token'</span>) ?? <span class="hljs-string">''</span></span>
<span class="l"><span class="hljs-title function_">configure</span>({ <span class="hljs-attr">base</span>: <span class="hljs-string">'/api'</span>, <span class="hljs-attr">headers</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">authorization</span>: <span class="hljs-string">\`Bearer <span class="hljs-subst">\${token()}</span>\`</span> }) })</span></code></pre></div>
<p>A response outside 2xx throws <code>ApiError</code>, its <code>status</code> and <code>body</code> typed by the responses the
operation declares:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="11 lines">11 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-keyword">import</span> { api, <span class="hljs-title class_">ApiError</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./contract/index.ts'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">place</span>(<span class="hljs-params"><span class="hljs-attr">email</span>: <span class="hljs-built_in">string</span>, <span class="hljs-attr">name</span>: <span class="hljs-built_in">string</span>, <span class="hljs-attr">zip</span>: <span class="hljs-built_in">string</span></span>) {</span>
<span class="l">  <span class="hljs-keyword">try</span> {</span>
<span class="l">    <span class="hljs-keyword">return</span> <span class="hljs-keyword">await</span> api.<span class="hljs-property">orders</span>.<span class="hljs-title function_">create</span>({ <span class="hljs-attr">body</span>: { email, name, zip, <span class="hljs-attr">items</span>: [] } })</span>
<span class="l">  } <span class="hljs-keyword">catch</span> (e) {</span>
<span class="l">    <span class="hljs-comment">// a 422 here is a ValidationProblem: its \`errors\` map, field → messages</span></span>
<span class="l">    <span class="hljs-keyword">if</span> (e <span class="hljs-keyword">instanceof</span> <span class="hljs-title class_">ApiError</span> &amp;&amp; e.<span class="hljs-property">status</span> === <span class="hljs-number">422</span>) <span class="hljs-keyword">return</span> { <span class="hljs-attr">invalid</span>: e.<span class="hljs-property">body</span>.<span class="hljs-property">errors</span> }</span>
<span class="l">    <span class="hljs-keyword">throw</span> e</span>
<span class="l">  }</span>
<span class="l">}</span></code></pre></div>
<p><strong>Drift.</strong> When the backend changes, <code>qatjs check --api-drift</code> compares the source with the client
that was generated from it: one <code>QX-API-DRIFT</code> per changed operation, naming the components that
call it. It is the only check that fetches.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check --api-drift</span></code></pre></div>
<p><strong>Validate.</strong> With <code>&quot;validate&quot;: true</code> (or <code>qatjs api --validate</code>), each response in <code>qatjs dev</code> is
checked against its schema; a mismatch is a <code>QX-API-CONTRACT</code> warning in the console and the
devtools. A build carries none of that code.</p>
<h2 id="forms-from-the-contract">Forms from the contract</h2>
<p><code>form(api.orders.create)</code> takes its fields from the operation's request body: <code>type</code>, <code>required</code>,
<code>minLength</code>/<code>maxLength</code>, <code>min</code>/<code>max</code>, <code>pattern</code>, <code>enum</code>. A field the contract does not have is an error
in <code>qatjs check</code> (<code>QX-FORM-UNKNOWN-FIELD</code>, from the program graph: the dev overlay does not show
it); when the contract changes under a form,
<code>QX-FORM-SCHEMA-DRIFT</code> says which field moved. Messages are yours; a 422 from the backend lands on
its field.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="20 lines">20 lines</span><a class="try" href="/play#src=aW1wb3J0IHsgZm9ybSB9IGZyb20gJ0BxYXRqcy9mb3JtJwppbXBvcnQgeyBhcGkgfSBmcm9tICcuLi9jb250cmFjdC9pbmRleC50cycKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFNpZ251cCgpIHsKICBsZXQgZiA9IGZvcm0oYXBpLm9yZGVycy5jcmVhdGUsIHsKICAgIG1lc3NhZ2VzOiB7IGVtYWlsOiB7IHZhbHVlTWlzc2luZzogJ0VudGVyIHlvdXIgZW1haWwnLCB0eXBlTWlzbWF0Y2g6ICdUaGF0IGlzIG5vdCBhbiBlbWFpbCBhZGRyZXNzJyB9LCB6aXA6ICdBIFpJUCBjb2RlIGlzIDUgZGlnaXRzJyB9LAogIH0pCiAgY29uc3Qgc2VuZCA9IGFzeW5jIChib2R5KSA9PiB7CiAgICBhd2FpdCBhcGkub3JkZXJzLmNyZWF0ZSh7IGJvZHk6IHsgLi4uYm9keSwgaXRlbXM6IFtdIH0gfSkKICB9CiAgcmV0dXJuICgKICAgIDxmb3JtIG5vdmFsaWRhdGUgb246c3VibWl0PXtmLnN1Ym1pdChzZW5kKX0-CiAgICAgIDxpbnB1dCByZWY9e2YuZmllbGQoJ2VtYWlsJyl9IC8-CiAgICAgIDxpbnB1dCByZWY9e2YuZmllbGQoJ25hbWUnKX0gLz4KICAgICAgPGlucHV0IHJlZj17Zi5maWVsZCgnemlwJyl9IC8-CiAgICAgIHtpZiAoZi5lcnJvcnMuemlwKX08cCBjbGFzcz0iZXJyb3IiPntmLmVycm9ycy56aXB9PC9wPnsvaWZ9CiAgICAgIDxidXR0b24gZGlzYWJsZWQ9e2Yuc3VibWl0dGluZ30-U2VuZDwvYnV0dG9uPgogICAgPC9mb3JtPgogICkKfQo">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { form } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/form'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { api } <span class="hljs-keyword">from</span> <span class="hljs-string">'../contract/index.ts'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Signup</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> f = <span class="hljs-title function_">form</span>(api.<span class="hljs-property">orders</span>.<span class="hljs-property">create</span>, {</span>
<span class="l">    <span class="hljs-attr">messages</span>: { <span class="hljs-attr">email</span>: { <span class="hljs-attr">valueMissing</span>: <span class="hljs-string">'Enter your email'</span>, <span class="hljs-attr">typeMismatch</span>: <span class="hljs-string">'That is not an email address'</span> }, <span class="hljs-attr">zip</span>: <span class="hljs-string">'A ZIP code is 5 digits'</span> },</span>
<span class="l">  })</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">send</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params">body</span>) =&gt; {</span>
<span class="l">    <span class="hljs-keyword">await</span> api.<span class="hljs-property">orders</span>.<span class="hljs-title function_">create</span>({ <span class="hljs-attr">body</span>: { ...body, <span class="hljs-attr">items</span>: [] } })</span>
<span class="l">  }</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">novalidate</span> <span class="hljs-attr">on:submit</span>=<span class="hljs-string">{f.submit(send)}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">email</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">name</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">zip</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.errors.zip)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"error"</span>&gt;</span>{f.errors.zip}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">disabled</span>=<span class="hljs-string">{f.submitting}</span>&gt;</span>Send<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<p>A <a href="https://standardschema.dev" rel="noopener">Standard Schema</a> validator — zod, valibot, arktype — refines the
contract, or stands alone:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="16 lines">16 lines</span><a class="try" href="/play#src=aW1wb3J0IHsgeiB9IGZyb20gJ3pvZCcKaW1wb3J0IHsgZm9ybSB9IGZyb20gJ0BxYXRqcy9mb3JtJwoKY29uc3Qgc2NoZW1hID0gei5vYmplY3QoeyBlbWFpbDogei5lbWFpbCgpLCBhZ2U6IHoubnVtYmVyKCkubWluKDE4KSB9KQoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gSm9pbigpIHsKICBsZXQgZiA9IGZvcm0oeyBzY2hlbWEgfSkKICByZXR1cm4gKAogICAgPGZvcm0gbm92YWxpZGF0ZSBvbjpzdWJtaXQ9e2Yuc3VibWl0KCh2KSA9PiBjb25zb2xlLmxvZyh2LmVtYWlsKSl9PgogICAgICA8aW5wdXQgcmVmPXtmLmZpZWxkKCdlbWFpbCcpfSAvPgogICAgICA8aW5wdXQgdHlwZT0ibnVtYmVyIiByZWY9e2YuZmllbGQoJ2FnZScpfSAvPgogICAgICB7aWYgKGYuZXJyb3JzLmFnZSl9PHAgY2xhc3M9ImVycm9yIj57Zi5lcnJvcnMuYWdlfTwvcD57L2lmfQogICAgICA8YnV0dG9uPkpvaW48L2J1dHRvbj4KICAgIDwvZm9ybT4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { z } <span class="hljs-keyword">from</span> <span class="hljs-string">'zod'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { form } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/form'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> schema = z.<span class="hljs-title function_">object</span>({ <span class="hljs-attr">email</span>: z.<span class="hljs-title function_">email</span>(), <span class="hljs-attr">age</span>: z.<span class="hljs-title function_">number</span>().<span class="hljs-title function_">min</span>(<span class="hljs-number">18</span>) })</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Join</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> f = <span class="hljs-title function_">form</span>({ schema })</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">novalidate</span> <span class="hljs-attr">on:submit</span>=<span class="hljs-string">{f.submit((v)</span> =&gt;</span> console.log(v.email))}&gt;</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">email</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">type</span>=<span class="hljs-string">"number"</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">age</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.errors.age)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"error"</span>&gt;</span>{f.errors.age}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>Join<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<h2 id="permissions-qatjspolicy">Permissions: <code>@qatjs/policy</code></h2>
<p><code>policy.json</code> declares what can be asked; who may do it is the app's to answer.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span></span>
<span class="l">  <span class="hljs-attr">"permissions"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"orders.place"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"Place an order"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"reports.view"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"See the sales reports"</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"roles"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"customer"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">"orders.place"</span><span class="hljs-punctuation">]</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"admin"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">[</span><span class="hljs-string">"*"</span><span class="hljs-punctuation">]</span> <span class="hljs-punctuation">}</span></span>
<span class="l"><span class="hljs-punctuation">}</span></span></code></pre></div>
<p>Without a policy.json, the permissions are the OAuth scopes of the OpenAPI security schemes (<code>qat api</code> writes them). <code>qatjs check</code> and <code>qatjs dev</code> write <code>policy.d.ts</code>, so <code>can()</code> takes only declared
names, and a typo is <code>QX-POLICY-UNKNOWN</code> with the nearest name as its fix.</p>
<p>The resolver is any function: a role table, a token's scopes, an answer from the server kept in a
signal. One that reads signals makes everything that asks reactive.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="5 lines, 1 reactive name">5 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-keyword">import</span> { signal } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { providePolicy } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/policy'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="scopes">scopes</span> = <span class="q-call q-state">signal</span>&lt;<span class="hljs-built_in">string</span>[]&gt;([])</span>
<span class="l"><span class="hljs-title function_">providePolicy</span>(<span class="hljs-function">(<span class="hljs-params">p</span>) =&gt;</span> <span class="hljs-title function_"><span class="q-id q-state" data-id="scopes">scopes</span></span>().<span class="hljs-title function_">includes</span>(p))</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>scopes</code> state</span></div></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="10 lines">10 lines</span><a class="try" href="/play#src=aW1wb3J0IHsgY2FuIH0gZnJvbSAnQHFhdGpzL3BvbGljeScKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE9yZGVycygpIHsKICByZXR1cm4gKAogICAgPHNlY3Rpb24-CiAgICAgIHtpZiAoY2FuKCdvcmRlcnMucGxhY2UnKSl9PGEgaHJlZj0iL2NoZWNrb3V0Ij5DaGVja291dDwvYT57L2lmfQogICAgICB7aWYgKGNhbigncmVwb3J0cy52aWV3JykpfTxhIGhyZWY9Ii9yZXBvcnRzIj5SZXBvcnRzPC9hPnsvaWZ9CiAgICA8L3NlY3Rpb24-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { can } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/policy'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Orders</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (can('orders.place'))}<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">"/checkout"</span>&gt;</span>Checkout<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      {if (can('reports.view'))}<span class="hljs-tag">&lt;<span class="hljs-name">a</span> <span class="hljs-attr">href</span>=<span class="hljs-string">"/reports"</span>&gt;</span>Reports<span class="hljs-tag">&lt;/<span class="hljs-name">a</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">section</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<p>Route guards ask the same way: <code>guard(() =&gt; can('reports.view'), page('./pages/reports.qx'), { redirect: '/' })</code>. The audit reads the program graph — per route what it requires and what its
components ask for, which roles reach it, and the declared permissions nothing uses:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs check --policy</span></code></pre></div>
<h2 id="messages-qatjscorei18n">Messages: <code>@qatjs/core/i18n</code></h2>
<p><code>locales/&lt;locale&gt;.json</code> per language, flat or nested; ICU plural and select, compiled at build so
the runtime (757 B) has no parser. <code>t()</code> is typed from the catalogs: its keys, and each message's
params.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="4 lines">4 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span></span>
<span class="l">  <span class="hljs-attr">"cart"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"items"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"{count, plural, =0 {Your cart is empty} one {# item} other {# items}}"</span> <span class="hljs-punctuation">}</span><span class="hljs-punctuation">,</span></span>
<span class="l">  <span class="hljs-attr">"checkout"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"heading"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"Checkout"</span> <span class="hljs-punctuation">}</span></span>
<span class="l"><span class="hljs-punctuation">}</span></span></code></pre></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="13 lines">13 lines</span><a class="try" href="/play#src=aW1wb3J0IHsgdCwgbG9jYWxlLCBzZXRMb2NhbGUgfSBmcm9tICdAcWF0anMvY29yZS9pMThuJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gSGVhZGVyKCkgewogIHJldHVybiAoCiAgICA8aGVhZGVyPgogICAgICA8aDE-e3QoJ2NoZWNrb3V0LmhlYWRpbmcnLCAnQ2hlY2tvdXQnKX08L2gxPgogICAgICA8c2VsZWN0IHZhbHVlPXtsb2NhbGUoKX0gb246Y2hhbmdlPXsoZSkgPT4gc2V0TG9jYWxlKGUuY3VycmVudFRhcmdldC52YWx1ZSl9PgogICAgICAgIDxvcHRpb24gdmFsdWU9ImVuIj5FbmdsaXNoPC9vcHRpb24-CiAgICAgICAgPG9wdGlvbiB2YWx1ZT0iYXoiPkF6yZlyYmF5Y2FuY2E8L29wdGlvbj4KICAgICAgPC9zZWxlY3Q-CiAgICA8L2hlYWRlcj4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-keyword">import</span> { t, locale, setLocale } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core/i18n'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Header</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">header</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">h1</span>&gt;</span>{t('checkout.heading', 'Checkout')}<span class="hljs-tag">&lt;/<span class="hljs-name">h1</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">select</span> <span class="hljs-attr">value</span>=<span class="hljs-string">{locale()}</span> <span class="hljs-attr">on:change</span>=<span class="hljs-string">{(e)</span> =&gt;</span> setLocale(e.currentTarget.value)}&gt;</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">option</span> <span class="hljs-attr">value</span>=<span class="hljs-string">"en"</span>&gt;</span>English<span class="hljs-tag">&lt;/<span class="hljs-name">option</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">option</span> <span class="hljs-attr">value</span>=<span class="hljs-string">"az"</span>&gt;</span>Azərbaycanca<span class="hljs-tag">&lt;/<span class="hljs-name">option</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">select</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">header</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<p>A message's params come after the key, or after the default text:
<code>t('cart.items', { count })</code>, <code>t('cart.items', 'Your cart', { count })</code>. <code>setLocale(l)</code> returns a
promise, settled once that locale's messages are in. The chosen locale is not kept: a reload starts
from <code>&lt;html lang&gt;</code> again, so store the choice yourself (a persisted store) and call <code>setLocale</code> with
it at startup. <code>setLocale</code> also sets <code>&lt;html lang&gt;</code> and its <code>dir</code> (<code>rtl</code> for Arabic, Hebrew,
Persian, Urdu and the other languages written from the right); <code>en_US</code> is read as <code>en-US</code>, and a
name that is no locale rejects with a <code>RangeError</code>.</p>
<p>Besides <code>plural</code>, <code>selectordinal</code> and <code>select</code>, a message formats numbers and dates with the
platform's <code>Intl</code>: <code>{n, number}</code>, <code>{n, number, integer}</code>, <code>{n, number, percent}</code>,
<code>{n, number, ::currency/AZN}</code>, <code>{n, number, ::compact-short}</code>; <code>{d, date}</code> and <code>{d, time}</code> with
<code>short</code>, <code>medium</code> (the default), <code>long</code> or <code>full</code>. A date is a <code>Date</code>, its milliseconds or its ISO
text; one that is not there yet is no text. A message ICU cannot read, a style not in this list,
or a value that is not a text is <code>QX-I18N-SYNTAX</code> in <code>qatjs check</code>, an error at its line of the
catalog; a file of <code>locales/</code> not named as a locale is (<code>az_AZ.json</code>) is <code>QX-I18N-LOCALE-NAME</code>.</p>
<p>A key a locale lacks is <code>QX-I18N-MISSING-KEY</code>, naming the locale; prose in JSX that is not a <code>t()</code>
call is <code>QX-I18N-BARE-TEXT</code> (mark an element <code>i18n-ignore</code> to say it is not prose). It checks text
children only: the text of <code>aria-label</code>, <code>placeholder</code>, <code>title</code> and <code>alt</code> is not checked, so give
those <code>t()</code> too. The second
argument, the default text, is written in the source locale — index.html's <code>&lt;html lang&gt;</code> — and
never reaches the output; <code>qatjs i18n extract</code> writes it into the source catalog and <code>TODO</code> into the
others. A message still <code>TODO</code> is <code>QX-I18N-UNTRANSLATED</code> in <code>qatjs check</code>, a warning at its line
(lint key <code>i18n-untranslated</code>). <code>QX-I18N-DEFAULT-DRIFT</code> says when the default and the catalog diverge (<code>--defaults</code> makes the catalog follow
the code):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>shell</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-sh"><span class="l">qatjs i18n extract</span></code></pre></div>
<p>In the editor, each <code>t('key')</code> shows the source locale's text after it, and the hover shows every
locale's text linked to its line; in <code>qatjs dev --devtools</code>, the <strong>Aa</strong> button names the key of any
text on the page.</p>
<h2 id="errors-to-your-tracker">Errors to your tracker</h2>
<p>What no <code>{try}</code> catches goes to <code>onError</code>. The adapters send it with every frame at its <code>.qx</code> line —
<code>qatjs dev</code> has the source maps inline, a build has them with <code>qatjs compress --sourcemap</code>. With
<code>report: true</code> and @qatjs/devtools in the page, the devtools' <code>report()</code> (snapshot, action log, recent
errors) goes with it. It is off by default: the report is the page's state, and Sentry is a third
party.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="7 lines">7 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-keyword">import</span> { onError } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { sentry } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/report-sentry'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { otel } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/report-otel'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> toSentry = <span class="hljs-title function_">sentry</span>({ <span class="hljs-attr">dsn</span>: <span class="hljs-string">'https://public@o1.ingest.example.io/42'</span>, <span class="hljs-attr">release</span>: <span class="hljs-string">'1.4.0'</span> })</span>
<span class="l"><span class="hljs-keyword">const</span> toOtel = <span class="hljs-title function_">otel</span>({ <span class="hljs-attr">endpoint</span>: <span class="hljs-string">'https://collector.example.com/v1/logs'</span>, <span class="hljs-attr">service</span>: <span class="hljs-string">'shop'</span> })</span>
<span class="l"><span class="hljs-title function_">onError</span>(<span class="hljs-function">(<span class="hljs-params">e</span>) =&gt;</span> (<span class="hljs-title function_">toSentry</span>(e), <span class="hljs-title function_">toOtel</span>(e)))</span></code></pre></div>
<p><code>@qatjs/report-sentry</code> posts to Sentry's envelope endpoint (no SDK; 1.15 kB). <code>@qatjs/report-otel</code>
sends an OTLP/HTTP log record with the semantic conventions' <code>exception.*</code> attributes, or, given the
app's own tracer, an <code>exception</code> span:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-ts" aria-hidden="true"></span>TypeScript</span><span class="code-status" data-status="5 lines">5 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-ts"><span class="l"><span class="hljs-keyword">import</span> { onError } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { otel, <span class="hljs-keyword">type</span> <span class="hljs-title class_">Tracer</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/report-otel'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">declare</span> <span class="hljs-keyword">const</span> <span class="hljs-attr">tracer</span>: <span class="hljs-title class_">Tracer</span> <span class="hljs-comment">// e.g. trace.getTracer('shop') from @opentelemetry/api</span></span>
<span class="l"><span class="hljs-title function_">onError</span>(<span class="hljs-title function_">otel</span>({ tracer }))</span></code></pre></div>
<p>Both resolve stacks with <code>@qatjs/stack</code>, which any other tracker can use the same way:
<code>await resolve(error)</code> gives <code>{ type, message, frames: [{ fn, file: '/src/pages/checkout.qx', line, col, mapped, app }], cause? }</code>.</p>
`,toc:[{level:2,id:`a-typed-client-qatjs-api`,text:`A typed client: qatjs api`},{level:2,id:`forms-from-the-contract`,text:`Forms from the contract`},{level:2,id:`permissions-qatjspolicy`,text:`Permissions: @qatjs/policy`},{level:2,id:`messages-qatjscorei18n`,text:`Messages: @qatjs/core/i18n`},{level:2,id:`errors-to-your-tracker`,text:`Errors to your tracker`}]};export{e as default};
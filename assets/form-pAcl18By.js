var e={slug:`form`,title:`Forms`,description:`form(schema) puts forms on the browser's own constraint validation — the same rules the browser enforces and :invalid styles, with reactive values, errors…`,html:`<h1 id="forms">Forms</h1>
<p><code>form(schema)</code> puts forms on the browser's own constraint validation — the same rules the browser
enforces and <code>:invalid</code> styles, with reactive values, errors and submit state. It is
<code>@qatjs/form</code>, which <code>qatjs init</code> lists in <code>package.json</code> (in an app made another way,
<code>npm i @qatjs/form</code>):</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="21 lines">21 lines</span><a class="try" href="/play#src=Ly8gc2lnbnVwLnF4CmltcG9ydCB7IGZvcm0gfSBmcm9tICdAcWF0anMvZm9ybScKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFNpZ251cCgpIHsKICBsZXQgZiA9IGZvcm0oewogICAgZW1haWw6IHsgdHlwZTogJ2VtYWlsJywgcmVxdWlyZWQ6IHRydWUsIG1lc3NhZ2U6IHsgdmFsdWVNaXNzaW5nOiAnRW50ZXIgeW91ciBlbWFpbCcsIHR5cGVNaXNtYXRjaDogJ1RoYXQgaXMgbm90IGFuIGVtYWlsJyB9IH0sCiAgICBwYXNzd29yZDogeyB0eXBlOiAncGFzc3dvcmQnLCBtaW5MZW5ndGg6IDggfSwKICAgIGFnYWluOiB7IHR5cGU6ICdwYXNzd29yZCcsIHZhbGlkYXRlOiAodiwgYWxsKSA9PiB2ID09PSBhbGwucGFzc3dvcmQgfHwgJ1RoZSBwYXNzd29yZHMgZGlmZmVyJyB9LAogIH0pCiAgY29uc3Qgc2F2ZSA9IGFzeW5jICh2YWx1ZXMpID0-IGNvbnNvbGUubG9nKCdzYXZpbmcnLCB2YWx1ZXMpCiAgcmV0dXJuICgKICAgIDxmb3JtIG5vdmFsaWRhdGUgb246c3VibWl0PXtmLnN1Ym1pdChzYXZlKX0-CiAgICAgIDxpbnB1dCByZWY9e2YuZmllbGQoJ2VtYWlsJyl9IC8-CiAgICAgIHtpZiAoZi5lcnJvcnMuZW1haWwpfTxwIGNsYXNzPSJlcnJvciI-e2YuZXJyb3JzLmVtYWlsfTwvcD57L2lmfQogICAgICA8aW5wdXQgcmVmPXtmLmZpZWxkKCdwYXNzd29yZCcpfSAvPgogICAgICA8aW5wdXQgcmVmPXtmLmZpZWxkKCdhZ2FpbicpfSAvPgogICAgICB7aWYgKGYuZXJyb3JzLmFnYWluKX08cCBjbGFzcz0iZXJyb3IiPntmLmVycm9ycy5hZ2Fpbn08L3A-ey9pZn0KICAgICAgPGJ1dHRvbiBkaXNhYmxlZD17Zi5zdWJtaXR0aW5nfT5TaWduIHVwPC9idXR0b24-CiAgICA8L2Zvcm0-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// signup.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { form } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/form'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Signup</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> f = <span class="hljs-title function_">form</span>({</span>
<span class="l">    <span class="hljs-attr">email</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'email'</span>, <span class="hljs-attr">required</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">message</span>: { <span class="hljs-attr">valueMissing</span>: <span class="hljs-string">'Enter your email'</span>, <span class="hljs-attr">typeMismatch</span>: <span class="hljs-string">'That is not an email'</span> } },</span>
<span class="l">    <span class="hljs-attr">password</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'password'</span>, <span class="hljs-attr">minLength</span>: <span class="hljs-number">8</span> },</span>
<span class="l">    <span class="hljs-attr">again</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'password'</span>, <span class="hljs-attr">validate</span>: <span class="hljs-function">(<span class="hljs-params">v, all</span>) =&gt;</span> v === all.<span class="hljs-property">password</span> || <span class="hljs-string">'The passwords differ'</span> },</span>
<span class="l">  })</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">save</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params">values</span>) =&gt; <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">'saving'</span>, values)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">novalidate</span> <span class="hljs-attr">on:submit</span>=<span class="hljs-string">{f.submit(save)}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">email</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.errors.email)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"error"</span>&gt;</span>{f.errors.email}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">password</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">again</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.errors.again)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"error"</span>&gt;</span>{f.errors.again}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">disabled</span>=<span class="hljs-string">{f.submitting}</span>&gt;</span>Sign up<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<ul>
<li><strong><code>f.field(name)</code> is a <code>ref</code></strong>: it sets the schema's attributes on the element (<code>type</code>, <code>name</code>,
<code>required</code>, <code>min</code>/<code>max</code>/<code>step</code>, <code>minlength</code>/<code>maxlength</code>, <code>pattern</code>), and keeps the element and
<code>f.values[name]</code> in sync both ways (numbers for <code>type: 'number'</code>, booleans for checkboxes).
Radios take the same <code>f.field(name)</code> each, and the field is the checked one's <code>value</code>; a
<code>&lt;select multiple&gt;</code> is the list of what is selected (in the browser: a post without JavaScript
gives its first). A select shows the field's value also when its options come after it.</li>
<li><strong>Errors</strong> are the element's native validity, as a message: the schema's <code>message</code> (one string,
or one per validity flag: <code>valueMissing</code>, <code>typeMismatch</code>, <code>patternMismatch</code>, <code>tooShort</code>,
<code>tooLong</code>, <code>rangeUnderflow</code>, <code>rangeOverflow</code>, <code>stepMismatch</code>, <code>badInput</code>), else the browser's own
localized message. A field's error shows once it was blurred or a submit was attempted. The
element's <code>aria-invalid</code> follows its validity from the start, though: a just-mounted empty
<code>required</code> field already says <code>aria-invalid=&quot;true&quot;</code>, before any error is shown.</li>
<li><strong>Messages in the user's language</strong> (<code>@qatjs/core/i18n</code>): write the message as a getter, which
each check reads again, so the next check speaks the language chosen meanwhile:
<code>message: { get valueMissing() { return t('todos.required') } }</code>. A plain
<code>valueMissing: t('todos.required')</code> is read once, when the form is made. An error already shown
changes at its field's next check (an input, a blur, a submit).</li>
<li><strong><code>validate(value, values)</code></strong> adds a rule (it may compare fields) through <code>setCustomValidity</code>:
return a message or <code>false</code> when invalid. <code>false</code> shows the schema's <code>message</code>, else the word
<code>invalid</code>: return a message instead.</li>
<li><strong><code>f.submit(handler)</code></strong> is an <code>on:submit</code> handler: it prevents the default, shows every error,
focuses the first invalid field, or runs <code>handler(values)</code> (plain values) with <code>f.submitting</code>
true meanwhile. A submit while one is pending (Enter in a field, with the button disabled) is
ignored: one request at a time. Add <code>novalidate</code> to the <code>&lt;form&gt;</code> so the browser's bubbles don't
block it.</li>
<li><code>f.valid</code>, <code>f.touched[name]</code>, <code>f.setError(name, message)</code> (server errors, cleared when the field
is edited), <code>f.reset()</code>.</li>
</ul>
<h2 id="progressive-forms-they-work-without-javascript">Progressive forms: they work without JavaScript</h2>
<p>On a server-rendered route (<code>page(p, { mode: 'server' })</code>, also <code>'static'</code> and <code>'island'</code>; see
<a href="/server">server rendering</a>), the same <code>form(schema)</code> also works with JavaScript disabled, failed
or still loading. You write nothing extra: no endpoint, no second schema, no server handler:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="27 lines">27 lines</span><a class="try" href="/play#src=Ly8gYXBwbHkucXggKHJvdXRlcy5qczogJy9hcHBseSc6IHBhZ2UoJy4vcGFnZXMvYXBwbHkucXgnLCB7IG1vZGU6ICdzZXJ2ZXInIH0pKQppbXBvcnQgeyBmb3JtIH0gZnJvbSAnQHFhdGpzL2Zvcm0nCmltcG9ydCB7IG5hdmlnYXRlIH0gZnJvbSAnQHFhdGpzL3JvdXRlcicKaW1wb3J0IHsgYXBwbGljYXRpb25zIH0gZnJvbSAnLi4vYXBwbGljYXRpb25zLmpzJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gQXBwbHkoKSB7CiAgbGV0IGYgPSBmb3JtKHsKICAgIG5hbWU6IHsgcmVxdWlyZWQ6IHRydWUsIG1pbkxlbmd0aDogMiwgbWVzc2FnZTogeyB2YWx1ZU1pc3Npbmc6ICdFbnRlciB5b3VyIGZ1bGwgbmFtZScgfSB9LAogICAgYWdlOiB7IHR5cGU6ICdudW1iZXInLCBtaW46IDE4LCByZXF1aXJlZDogdHJ1ZSwgbWVzc2FnZTogeyByYW5nZVVuZGVyZmxvdzogJ1lvdSBtdXN0IGJlIDE4IG9yIG92ZXInIH0gfSwKICAgIGNvbnNlbnQ6IHsgdHlwZTogJ2NoZWNrYm94JywgcmVxdWlyZWQ6IHRydWUsIG1lc3NhZ2U6ICdDb25maXJtIHRoYXQgdGhlIGRldGFpbHMgYXJlIGNvcnJlY3QnIH0sCiAgfSkKICBjb25zdCBzYXZlID0gYXN5bmMgKHZhbHVlcykgPT4gewogICAgY29uc3QgaWQgPSBhd2FpdCBhcHBsaWNhdGlvbnMuYWRkKHZhbHVlcykKICAgIG5hdmlnYXRlKGAvYXBwbHkvZG9uZT9pZD0ke2lkfWApCiAgfQogIHJldHVybiAoCiAgICA8Zm9ybSBub3ZhbGlkYXRlIG9uOnN1Ym1pdD17Zi5zdWJtaXQoc2F2ZSl9PgogICAgICA8bGFiZWw-RnVsbCBuYW1lIDxpbnB1dCByZWY9e2YuZmllbGQoJ25hbWUnKX0gLz48L2xhYmVsPgogICAgICB7aWYgKGYuZXJyb3JzLm5hbWUpfTxwIGNsYXNzPSJlcnJvciI-e2YuZXJyb3JzLm5hbWV9PC9wPnsvaWZ9CiAgICAgIDxsYWJlbD5BZ2UgPGlucHV0IHJlZj17Zi5maWVsZCgnYWdlJyl9IC8-PC9sYWJlbD4KICAgICAge2lmIChmLmVycm9ycy5hZ2UpfTxwIGNsYXNzPSJlcnJvciI-e2YuZXJyb3JzLmFnZX08L3A-ey9pZn0KICAgICAgPGxhYmVsPjxpbnB1dCByZWY9e2YuZmllbGQoJ2NvbnNlbnQnKX0gLz4gVGhlIGRldGFpbHMgYXJlIGNvcnJlY3Q8L2xhYmVsPgogICAgICB7aWYgKGYuZXJyb3JzLmNvbnNlbnQpfTxwIGNsYXNzPSJlcnJvciI-e2YuZXJyb3JzLmNvbnNlbnR9PC9wPnsvaWZ9CiAgICAgIDxidXR0b24-QXBwbHk8L2J1dHRvbj4KICAgIDwvZm9ybT4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// apply.qx (routes.js: '/apply': page('./pages/apply.qx', { mode: 'server' }))</span></span>
<span class="l"><span class="hljs-keyword">import</span> { form } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/form'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { navigate } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/router'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { applications } <span class="hljs-keyword">from</span> <span class="hljs-string">'../applications.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Apply</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> f = <span class="hljs-title function_">form</span>({</span>
<span class="l">    <span class="hljs-attr">name</span>: { <span class="hljs-attr">required</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">minLength</span>: <span class="hljs-number">2</span>, <span class="hljs-attr">message</span>: { <span class="hljs-attr">valueMissing</span>: <span class="hljs-string">'Enter your full name'</span> } },</span>
<span class="l">    <span class="hljs-attr">age</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'number'</span>, <span class="hljs-attr">min</span>: <span class="hljs-number">18</span>, <span class="hljs-attr">required</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">message</span>: { <span class="hljs-attr">rangeUnderflow</span>: <span class="hljs-string">'You must be 18 or over'</span> } },</span>
<span class="l">    <span class="hljs-attr">consent</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'checkbox'</span>, <span class="hljs-attr">required</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">message</span>: <span class="hljs-string">'Confirm that the details are correct'</span> },</span>
<span class="l">  })</span>
<span class="l">  <span class="hljs-keyword">const</span> <span class="hljs-title function_">save</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params">values</span>) =&gt; {</span>
<span class="l">    <span class="hljs-keyword">const</span> id = <span class="hljs-keyword">await</span> applications.<span class="hljs-title function_">add</span>(values)</span>
<span class="l">    <span class="hljs-title function_">navigate</span>(<span class="hljs-string">\`/apply/done?id=<span class="hljs-subst">\${id}</span>\`</span>)</span>
<span class="l">  }</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">novalidate</span> <span class="hljs-attr">on:submit</span>=<span class="hljs-string">{f.submit(save)}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">label</span>&gt;</span>Full name <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">name</span>')} /&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.errors.name)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"error"</span>&gt;</span>{f.errors.name}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">label</span>&gt;</span>Age <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">age</span>')} /&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.errors.age)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"error"</span>&gt;</span>{f.errors.age}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">label</span>&gt;</span><span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">consent</span>')} /&gt;</span> The details are correct<span class="hljs-tag">&lt;/<span class="hljs-name">label</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.errors.consent)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"error"</span>&gt;</span>{f.errors.consent}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>Apply<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<ul>
<li><strong>The markup.</strong> The server writes what the browser's own submit needs:
<code>method=&quot;post&quot; action=&quot;/apply?qat-form=0&quot;</code> on the <code>&lt;form&gt;</code> (the number is the form's position on
the page), and <code>name</code>, <code>type</code>, the schema's constraint attributes and the current value on each
field.</li>
<li><strong>Without JavaScript</strong>, the browser posts the form to that URL. The server renders the page with
the posted values and validates them with the same schema: the browser's constraint-validation
rules (<code>required</code>, <code>type</code>, <code>pattern</code>, <code>minLength</code>, <code>min</code>/<code>max</code>/<code>step</code>, …) and your <code>validate</code>
functions.
<ul>
<li><strong>Invalid:</strong> the page comes back (status 422) with <code>f.errors</code> filled, the values as typed,
and <code>aria-invalid</code> on the fields. The messages are your schema's <code>message</code>s. Without one, the
server uses Chrome's English message, while the browser shows its own localized one; give
<code>message</code> for the same words on both sides.</li>
<li><strong>Valid:</strong> <strong>your <code>f.submit(handler)</code> handler runs on the server.</strong> <code>navigate(to)</code> in it is
the redirect (303), and <code>f.setError(name, message)</code> sends the page back with that error.
Without either, the answer is a 303 back to the page (POST/redirect/GET), so a reload never
submits twice. The handler gets the same plain values as in the browser: numbers for
<code>type: 'number'</code>, booleans for checkboxes.</li>
<li><strong>Only the page's own post is taken</strong>; any other is refused with 403. When the browser
sends <code>Sec-Fetch-Site</code>, it decides: <code>same-origin</code> only (a page's own post under
<code>Referrer-Policy: no-referrer</code> says <code>Origin: null</code> and <code>same-origin</code>, and is taken; a
sandboxed frame says <code>null</code> and <code>cross-site</code>). Without it (Safari before 16.4, a client that
is not a browser), the <code>Origin</code>, else the <code>Referer</code>'s origin, must be the app's own. <code>null</code>, or
neither header, is refused.</li>
</ul>
</li>
<li><strong>With JavaScript</strong>, the page resumes and the same nodes become the reactive form: errors as
the user types, focus on the first invalid field, and the handler runs in the browser with no
page load. What the user typed before the page resumed is kept. A submit made before then is
queued and replayed once the form has resumed.</li>
<li><strong>One handler, both sides.</strong> The handler runs wherever the submit happens, so write it to run
in both places: call your API through a module (<code>applications.add</code>), as a route <code>load</code> does,
not <code>window</code> or <code>localStorage</code>. <code>navigate()</code> and <code>f.setError()</code> work in both places.</li>
</ul>
<p><strong>This is the default for public-sector forms</strong> and for any form that must work for everyone:
render its route on the server and the form needs no JavaScript, as progressive enhancement
(the GOV.UK Service Manual's rule for public services) asks. The one exception is <code>@qatjs/form/offline</code>: it sends its
submissions itself, so its route stays <code>'client'</code>.</p>
<p>The validation rules are tested to agree with Chrome's own, row by row, from one table
(<code>packages/server/test/form-validity.cases.js</code>). The server side is <code>@qatjs/server/form</code>: a server
build includes it when the app depends on <code>@qatjs/form</code>, and the browser gets none of it. The form
core grows by 65 B for it (1.20 kB, <code>pnpm size</code>).</p>
<h2 id="offline-forms">Offline forms</h2>
<p><code>@qatjs/form/offline</code> is a <code>form(schema, options)</code> that sends itself. With <code>offline: true</code>, a
submission made without network waits in IndexedDB and is sent, in order, when the network
returns:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="23 lines">23 lines</span><a class="try" href="/play#src=Ly8gY29udGFjdC5xeAppbXBvcnQgeyBmb3JtIH0gZnJvbSAnQHFhdGpzL2Zvcm0vb2ZmbGluZScKCmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIENvbnRhY3QoKSB7CiAgbGV0IGYgPSBmb3JtKAogICAgeyBlbWFpbDogeyB0eXBlOiAnZW1haWwnLCByZXF1aXJlZDogdHJ1ZSB9LCBtZXNzYWdlOiB7IHJlcXVpcmVkOiB0cnVlIH0gfSwKICAgIHsKICAgICAgYWN0aW9uOiAnL2FwaS9tZXNzYWdlcycsCiAgICAgIG9mZmxpbmU6IHRydWUsCiAgICAgIG9uU3VibWl0dGVkOiAocmVwbHksIHZhbHVlcykgPT4gY29uc29sZS5sb2coJ3NlbnQnLCB2YWx1ZXMubWVzc2FnZSwgcmVwbHkpLAogICAgICBvbkZhaWxlZDogKGVycm9yLCB2YWx1ZXMpID0-IGNvbnNvbGUubG9nKGVycm9yLnN0YXR1cywgZXJyb3IubWVzc2FnZSksCiAgICB9LAogICkKICByZXR1cm4gKAogICAgPGZvcm0gbm92YWxpZGF0ZSBvbjpzdWJtaXQ9e2Yuc3VibWl0KCl9PgogICAgICA8aW5wdXQgcmVmPXtmLmZpZWxkKCdlbWFpbCcpfSAvPgogICAgICA8dGV4dGFyZWEgcmVmPXtmLmZpZWxkKCdtZXNzYWdlJyl9IC8-CiAgICAgIDxidXR0b24gZGlzYWJsZWQ9e2Yuc3VibWl0dGluZ30-U2VuZDwvYnV0dG9uPgogICAgICB7aWYgKGYucXVldWVkKX08cCByb2xlPSJzdGF0dXMiPntmLnF1ZXVlZH0gcXVldWVkOiBzZW50IHdoZW4geW91IGFyZSBiYWNrIG9ubGluZTwvcD57L2lmfQogICAgICB7aWYgKGYuZXJyb3IpfTxwIHJvbGU9ImFsZXJ0Ij57Zi5lcnJvcn08L3A-ey9pZn0KICAgIDwvZm9ybT4KICApCn0K">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// contact.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { form } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/form/offline'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Contact</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> f = <span class="hljs-title function_">form</span>(</span>
<span class="l">    { <span class="hljs-attr">email</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'email'</span>, <span class="hljs-attr">required</span>: <span class="hljs-literal">true</span> }, <span class="hljs-attr">message</span>: { <span class="hljs-attr">required</span>: <span class="hljs-literal">true</span> } },</span>
<span class="l">    {</span>
<span class="l">      <span class="hljs-attr">action</span>: <span class="hljs-string">'/api/messages'</span>,</span>
<span class="l">      <span class="hljs-attr">offline</span>: <span class="hljs-literal">true</span>,</span>
<span class="l">      <span class="hljs-attr">onSubmitted</span>: <span class="hljs-function">(<span class="hljs-params">reply, values</span>) =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(<span class="hljs-string">'sent'</span>, values.<span class="hljs-property">message</span>, reply),</span>
<span class="l">      <span class="hljs-attr">onFailed</span>: <span class="hljs-function">(<span class="hljs-params">error, values</span>) =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">log</span>(error.<span class="hljs-property">status</span>, error.<span class="hljs-property">message</span>),</span>
<span class="l">    },</span>
<span class="l">  )</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">novalidate</span> <span class="hljs-attr">on:submit</span>=<span class="hljs-string">{f.submit()}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">input</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">email</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">textarea</span> <span class="hljs-attr">ref</span>=<span class="hljs-string">{f.field(</span>'<span class="hljs-attr">message</span>')} /&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">button</span> <span class="hljs-attr">disabled</span>=<span class="hljs-string">{f.submitting}</span>&gt;</span>Send<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (f.queued)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"status"</span>&gt;</span>{f.queued} queued: sent when you are back online<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">      {if (f.error)}<span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">role</span>=<span class="hljs-string">"alert"</span>&gt;</span>{f.error}<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span>{/if}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<ul>
<li><strong><code>f.submit()</code></strong> validates like the plain form, then sends the values as JSON to <code>action</code>
(<code>method</code> defaults to <code>'POST'</code>; <code>headers</code> are added). <code>f.submit(handler)</code> is still the plain
form's submit.</li>
<li><strong>Results</strong> go to <code>onSubmitted(result, values)</code> for a 2xx response (<code>result</code> is the JSON body,
or its text), and to <code>onFailed({ status, message }, values)</code> for any other. <code>message</code> is the
body's <code>message</code>, else its text. A <strong>409</strong> also sets <code>f.error</code> to that message: the server
says the submission conflicts, so the form shows it. The next submit clears <code>f.error</code>.</li>
<li><strong>Without network:</strong> when <code>navigator.onLine</code> is false, or <code>fetch</code> fails, the submission goes
to the queue and <code>f.queued</code> counts this form's waiting submissions. The count stays right
across a reload, and across tabs.</li>
<li><strong>Replay</strong>, oldest first, under a Web Lock, so only one replayer runs at a time. A page replays
on the <code>online</code> event, and at start when something is waiting. With a
<a href="/compress#offline-and-installable---pwa"><code>qatjs compress --pwa</code></a> build, the service worker
also replays on Background Sync, even with no page open. A replay stops at the first network
failure, which keeps the order. Its results go to the callbacks of every open form with that
<code>name</code>.</li>
<li><code>name</code> (default: <code>\`\${method} \${action}\`</code>) routes the results. <code>queue</code> replaces the
IndexedDB store (<code>idbQueue</code>) with any <code>{ add, all, delete }</code>, for tests.</li>
<li>Without <code>offline: true</code>, a network failure is <code>onFailed({ status: 0, … })</code>.</li>
<li><strong>The queue keeps the whole request</strong>, its <code>headers</code> too, in IndexedDB in the clear, and replays
it later as it was. Do not put a token in <code>headers</code> (an <code>Authorization</code> header would sit on the
device and be sent after it may have expired): let a cookie carry the session, or the server
answer the replay's 401 through <code>onFailed</code>.</li>
</ul>
<p>The entry is separate: an app that does not import it pays nothing. The form core is 1.20 kB;
<code>@qatjs/form/offline</code> adds about 0.94 kB.</p>
`,toc:[{level:2,id:`progressive-forms-they-work-without-javascript`,text:`Progressive forms: they work without JavaScript`},{level:2,id:`offline-forms`,text:`Offline forms`}]};export{e as default};
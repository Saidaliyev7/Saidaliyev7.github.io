var e={slug:`vault`,title:`Vault`,description:`A vault store keeps its state device-encrypted, server-blind: sealed on the user's device, and kept on the app's server only as ciphertext the server cannot…`,html:`<h1 id="vault">Vault</h1>
<p>A vault store keeps its state device-encrypted, server-blind: sealed on the user's device, and kept
on the app's server only as ciphertext the server cannot open. Its key comes from the user's
passkey, and a 12-word recovery code brings it back. <strong>If every passkey is lost and the recovery code
is lost too, the data is lost: nobody can open the vault then, not the app and not its server.</strong>
Show the code once, and ask the user to write it down.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="16 lines, 1 reactive name">16 lines, 1 reactive name</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/notes.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { store } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/store'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-comment">/** <span class="hljs-doctag">@type</span> {<span class="hljs-type">{ id: string, text: string </span>}[]} */</span></span>
<span class="l"><span class="hljs-keyword">const</span> items = []</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">const</span> <span class="q-id q-state" data-id="notes">notes</span> = <span class="hljs-title function_"><span class="q-call q-state">store</span></span>({</span>
<span class="l">  <span class="hljs-attr">name</span>: <span class="hljs-string">'notes'</span>,</span>
<span class="l">  <span class="hljs-attr">state</span>: { items },</span>
<span class="l">  <span class="hljs-attr">actions</span>: {</span>
<span class="l">    <span class="hljs-attr">add</span>: <span class="hljs-function">(<span class="hljs-params">s, <span class="hljs-comment">/** <span class="hljs-doctag">@type</span> {<span class="hljs-type">string</span>} */</span> text</span>) =&gt;</span> s.<span class="hljs-property">items</span>.<span class="hljs-title function_">push</span>({ <span class="hljs-attr">id</span>: crypto.<span class="hljs-title function_">randomUUID</span>(), text }),</span>
<span class="l">    <span class="hljs-attr">remove</span>: <span class="hljs-function">(<span class="hljs-params">s, <span class="hljs-comment">/** <span class="hljs-doctag">@type</span> {<span class="hljs-type">string</span>} */</span> id</span>) =&gt;</span> s.<span class="hljs-property">items</span>.<span class="hljs-title function_">splice</span>(s.<span class="hljs-property">items</span>.<span class="hljs-title function_">findIndex</span>(<span class="hljs-function">(<span class="hljs-params">n</span>) =&gt;</span> n.<span class="hljs-property">id</span> === id), <span class="hljs-number">1</span>),</span>
<span class="l">  },</span>
<span class="l">  <span class="hljs-attr">persist</span>: <span class="hljs-string">'vault'</span>,</span>
<span class="l">  <span class="hljs-attr">sync</span>: <span class="hljs-literal">true</span>,</span>
<span class="l">})</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>notes</code> state</span></div></div>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="19 lines, 1 reactive name">19 lines, 1 reactive name</span><a class="try" href="/play#src=Ly8gc3JjL2FwcC5xeAppbXBvcnQgeyB2YXVsdCB9IGZyb20gJ0BxYXRqcy92YXVsdCcKaW1wb3J0IHsgVmF1bHRVbmxvY2sgfSBmcm9tICcuL3VpL3ZhdWx0L3ZhdWx0LnF4JwppbXBvcnQgeyBub3RlcyB9IGZyb20gJy4vbm90ZXMuanMnCgpleHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBBcHAoKSB7CiAgbGV0IHRleHQgPSBzdGF0ZSgnJykKICByZXR1cm4gKAogICAgPFZhdWx0VW5sb2NrIHZhdWx0PXt2YXVsdH0-CiAgICAgIDxmb3JtIG9uOnN1Ym1pdHxwcmV2ZW50PXsoKSA9PiBub3Rlcy5hZGQodGV4dCl9PgogICAgICAgIDx0ZXh0YXJlYSBhcmlhLWxhYmVsPSJOZXcgbm90ZSIgYmluZDp2YWx1ZT17dGV4dH0-PC90ZXh0YXJlYT4KICAgICAgICA8YnV0dG9uPkFkZCBub3RlPC9idXR0b24-CiAgICAgIDwvZm9ybT4KICAgICAgPHVsPgogICAgICAgIHtmb3IgKGNvbnN0IG4gb2Ygbm90ZXMuaXRlbXMpfTxsaSBrZXk9e24uaWR9PntuLnRleHR9PC9saT57L2Zvcn0KICAgICAgPC91bD4KICAgIDwvVmF1bHRVbmxvY2s-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// src/app.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { vault } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/vault'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { <span class="hljs-title class_">VaultUnlock</span> } <span class="hljs-keyword">from</span> <span class="hljs-string">'./ui/vault/vault.qx'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { notes } <span class="hljs-keyword">from</span> <span class="hljs-string">'./notes.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">App</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> <span class="q-id q-state" data-id="text">text</span> = <span class="hljs-title function_"><span class="q-call q-state">state</span></span>(<span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">VaultUnlock</span> <span class="hljs-attr">vault</span>=<span class="hljs-string">{vault}</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">form</span> <span class="hljs-attr">on:submit</span>|<span class="hljs-attr">prevent</span>=<span class="hljs-string">{()</span> =&gt;</span> notes.add(<span class="q-id q-state" data-id="text">text</span>)}&gt;</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">textarea</span> <span class="hljs-attr">aria-label</span>=<span class="hljs-string">"New note"</span> <span class="hljs-attr">bind:value</span>=<span class="hljs-string">{text}</span>&gt;</span><span class="hljs-tag">&lt;/<span class="hljs-name">textarea</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">button</span>&gt;</span>Add note<span class="hljs-tag">&lt;/<span class="hljs-name">button</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">form</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">        {for (const n of notes.items)}<span class="hljs-tag">&lt;<span class="hljs-name">li</span> <span class="hljs-attr">key</span>=<span class="hljs-string">{n.id}</span>&gt;</span>{n.text}<span class="hljs-tag">&lt;/<span class="hljs-name">li</span>&gt;</span>{/for}</span></span>
<span class="l"><span class="language-xml">      <span class="hljs-tag">&lt;/<span class="hljs-name">ul</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">VaultUnlock</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre><div class="code-legend"><span><span class="code-dot q-state" aria-hidden="true"></span><code>text</code> state</span></div></div>
<p>That is <code>examples/vault-notes</code>, which runs this with a passkey in Chromium (<code>examples/vault-notes/e2e/vault.spec.js</code>).
<code>persist: 'vault'</code> compiles to <code>vaultStore</code> from <code>@qatjs/vault</code> (the store from <code>@qatjs/store</code> is unchanged).
Add <code>sync: true</code> and it compiles to <code>syncStore</code> from <code>@qatjs/vault/sync</code>, shared by the user's devices.
<code>&lt;VaultUnlock&gt;</code> and <code>&lt;RecoveryCode&gt;</code> are <code>@qatjs/ui</code> components: <code>qatjs add vault</code> copies both
(<code>src/ui/vault/vault.qx</code>).</p>
<h2 id="the-keys">The keys</h2>
<p>Everything is WebCrypto: AES-256-GCM, HKDF-SHA-256, PBKDF2-SHA-256 and WebAuthn's PRF extension. Qat
has no cryptographic primitive of its own.</p>
<ul>
<li><strong>The root.</strong> <code>vault.create()</code> draws 128 random bits. Every key is derived from it with HKDF: a
store's data key from the store's name, its sync key the same way. The root is shown once, as
the recovery code (12 words of the BIP-39 English list, the last word carrying a checksum).
Where there is a vault already — on this device, or the server's copy of its keys — <code>create()</code>
throws (<code>code: 'exists'</code>): a second vault took the first one's place, and what the first had
sealed could not be opened again. Starting over, for someone who lost every key and the code,
is the operator's: the user's records deleted on the server.</li>
<li><strong>A passkey.</strong> The passkey's PRF output becomes a key-encryption key, and that key wraps the root.
The wrapped root is kept on the server (<code>keys</code>), so the same passkey on another device (a synced
passkey) opens the same vault. Without the passkey, the wrapped root is ciphertext.</li>
<li><strong>This device's session.</strong> Once unlocked, the root is kept in IndexedDB as a non-extractable key,
for 12 hours by default (<code>configure({ session })</code>). A reload does not ask for the passkey again.
<code>vault.lock()</code> ends the session; one that ran out is deleted the next time the page opens, not
left on the device. <code>session: 0</code> keeps it for the tab: across a reload, not past the tab.</li>
<li><strong>A save that fails</strong> — the disk full, IndexedDB gone — goes to <code>onError</code>, and is made again with
the next write: the store keeps working.</li>
<li><strong>The recovery code.</strong> <code>vault.recover(code, { passkey: true })</code> opens the vault on a new device, or
when every passkey is lost. It then wraps the root under a new passkey. A mistyped code fails its
checksum, and nothing is derived from it.</li>
<li><strong>A passphrase,</strong> when the browser has no PRF: <code>vault.create({ passphrase })</code>, with PBKDF2 at
600,000 rounds. <code>vault.weak()</code> says so, and <code>&lt;VaultUnlock&gt;</code> shows it: a passphrase can be guessed,
a passkey cannot. The passphrase-wrapped root stays on its device; the server never gets it.</li>
<li><strong>Escrow,</strong> opt-in, only with the user's consent: <code>vault.create({ escrow: { consent: true } })</code>.
Any two of three open the vault: this device, the recovery code, the app's operator. The code
alone already holds the root; escrow adds the pair that does not, this device and the operator.
The root is sealed under the device's share, then under the operator's share, so either share
alone opens nothing. <code>release()</code> from <code>@qatjs/vault/escrow</code> opens the vault once the operator's
<code>release</code> allows it. Escrow is AES-GCM sealing twice, not Shamir's polynomial sharing: WebCrypto
has no field arithmetic, and Qat writes none.</li>
</ul>
<p>Keys are non-extractable <code>CryptoKey</code>s. The root's bytes are in JavaScript's memory only on the
recovery path: when the vault is made (to show its words), and when the words are typed back (or
the escrow shares are joined). A blob is a nonce and its ciphertext. The nonce is 96 random bits,
checked against every nonce this page issued under that key. The additional data is the store's id
and the blob's version, so a blob cannot pass for another store's, or for an older version of
itself. A changed byte, a wrong key or a relabeled blob does not open, and the vault stays locked:
it fails closed.</p>
<h2 id="the-api">The API</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th><code>@qatjs/vault</code></th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>vault.status</code></td>
<td><code>'opening'</code>, <code>'new'</code>, <code>'locked'</code> or <code>'unlocked'</code> (a signal)</td>
</tr>
<tr>
<td><code>vault.weak</code></td>
<td>opened with a passphrase (a signal)</td>
</tr>
<tr>
<td><code>vault.ready()</code></td>
<td>reads this device's keys and session (the stores start it themselves)</td>
</tr>
<tr>
<td><code>vault.passkeys()</code></td>
<td>the browser can derive a key from a passkey (<code>passkeys()</code> too)</td>
</tr>
<tr>
<td><code>vault.create({ passphrase?, name?, escrow? })</code></td>
<td>makes the vault; returns the 12 words</td>
</tr>
<tr>
<td><code>vault.unlock({ passphrase? })</code></td>
<td>the passkey (or the passphrase)</td>
</tr>
<tr>
<td><code>vault.recover(code, { passkey?, passphrase? })</code></td>
<td>the recovery code, then a new passkey or passphrase</td>
</tr>
<tr>
<td><code>vault.lock()</code></td>
<td>ends the session; every vault store goes back to its initial state</td>
</tr>
<tr>
<td><code>configure({ url?, session?, timeout? })</code></td>
<td>the server copy's endpoint (<code>/__qat/vault</code>), the session's length (ms), how long the server is waited for (8,000 ms: after it the vault opens with what the device has, as offline)</td>
</tr>
<tr>
<td><code>vaultStore(def)</code></td>
<td>what <code>persist: 'vault'</code> compiles to</td>
</tr>
</tbody>
</table></div>
<p><code>@qatjs/vault/sync</code> has <code>syncStore(def)</code>, which <code>sync: true</code> compiles to, and <code>sealed(key, room)</code>, the
connection that seals each operation. <code>@qatjs/vault/escrow</code> has <code>release()</code>. <code>@qatjs/vault/words</code> has
A code is read however it was kept — with commas, numbered, one word a line: only its letters are
its own, and its checksum says whether the twelve are the code.</p>
<p><code>toWords</code>, <code>fromWords</code> and <code>isWord</code>: the recovery code's encoding, loaded only when a code is shown or
typed. The crypto helpers the entries share are exported too, for tests and audits: <code>seal</code>, <code>open</code>,
<code>nonce</code>, <code>hkdf</code>, <code>derive</code>, <code>wrap</code>, <code>b64</code>, <code>bytes</code> and <code>ROUNDS</code>.</p>
<h2 id="the-servers-copy">The server's copy</h2>
<p><code>qatjs dev</code> keeps one developer's records in <code>node_modules/.qat/vault</code>. A deployed app serves its own
records from <code>server/vault.js</code>, which <code>qatjs dev</code> and <code>qatjs preview</code> serve at <code>/__qat/vault/</code>:</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="8 lines">8 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// server/vault.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { file, vault } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/server/vault'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-title function_">vault</span>({</span>
<span class="l">  <span class="hljs-attr">store</span>: <span class="hljs-title function_">file</span>(<span class="hljs-string">'./vaults'</span>),</span>
<span class="l">  <span class="hljs-comment">// whose vault a request is: the app's own auth (null: 401)</span></span>
<span class="l">  <span class="hljs-attr">owner</span>: <span class="hljs-function">(<span class="hljs-params">req</span>) =&gt;</span> req.<span class="hljs-property">headers</span>.<span class="hljs-title function_">get</span>(<span class="hljs-string">'x-user'</span>),</span>
<span class="l">})</span></code></pre></div>
<p>A record is <code>{ id, blob, version, updatedAt }</code>, kept per owner. <code>owner</code> has no default, so one user's
records are never another's. A <code>PUT</code> names the version its writer last saw, as <code>base</code>. When another
device saved since then, the answer is 409 with the current record. The device then merges: it takes
the other device's fields, and keeps the ones it changed itself. <code>memory()</code> keeps records for tests.
The server never reads, logs or indexes a blob. It never gets a key that opens one: the passkeys'
wrapped roots are ciphertext to it. Escrow's operator share is the exception, and only when the
user consented to escrow.</p>
<h2 id="sync">Sync</h2>
<p>With <code>sync: true</code>, the store's state is a <code>@qatjs/core/sync</code> document (lists and maps merge, as in
<a href="/collaboration">Collaboration</a>). Each operation is sealed before it leaves the device, and the
relay (<code>qatjs dev</code>, <code>@qatjs/sync-server</code>) keeps and passes ciphertext. The merge runs on each device, on
the operations it opened. Offline, writes queue, sealed in IndexedDB, and merge on reconnect. What
the relay still sees: the room's name (<code>vault:</code> and the store's name), how many operations there
are, their sizes and their times.</p>
<h2 id="what-the-compiler-holds-a-vault-to">What the compiler holds a vault to</h2>
<ul>
<li><strong>Every field is a secret</strong> (<a href="/secrets">Secrets</a>). A field's flow to the server, a URL, a log,
storage, <code>shared()</code> or a scenario is a compile error with its path. That includes <code>&lt;Compare&gt;</code>:
<code>scoped(notes.items)</code> is <code>QX-SECRET-IN-SCENARIO</code>, because a vault cannot be branched. Devtools,
<code>snapshot()</code> and <code>report()</code> get no value of it: every field is redacted, and a trace lists the
field's id among <code>redacted</code>, without its value (as it does a password field's).</li>
<li><strong><code>QX-VAULT-IN-SERVER-RENDER</code>.</strong> A server or static route that reads a vault store on the server is
an error. The server holds no key, so it would render the locked state. Show the store under a
test on <code>vault.status</code>. The server renders the other branch as a skeleton, and the browser decrypts:</li>
</ul>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-qx" aria-hidden="true"></span>.qx</span><span class="code-status" data-status="15 lines">15 lines</span><a class="try" href="/play#src=Ly8gc3JjL3BhZ2VzL25vdGVzLnF4CmltcG9ydCB7IHZhdWx0IH0gZnJvbSAnQHFhdGpzL3ZhdWx0JwppbXBvcnQgeyBub3RlcyB9IGZyb20gJy4uL25vdGVzLmpzJwoKZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gTm90ZXMoKSB7CiAgcmV0dXJuICgKICAgIDxtYWluPgogICAgICB7aWYgKHZhdWx0LnN0YXR1cygpID09PSAndW5sb2NrZWQnKX0KICAgICAgICA8cD57bm90ZXMuaXRlbXMubGVuZ3RofSBub3RlczwvcD4KICAgICAge2Vsc2V9CiAgICAgICAgPHAgY2xhc3M9InNrZWxldG9uIj5Zb3VyIG5vdGVzIGFyZSBsb2NrZWQ8L3A-CiAgICAgIHsvaWZ9CiAgICA8L21haW4-CiAgKQp9Cg">Open in the playground</a><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-jsx"><span class="l"><span class="hljs-comment">// src/pages/notes.qx</span></span>
<span class="l"><span class="hljs-keyword">import</span> { vault } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/vault'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { notes } <span class="hljs-keyword">from</span> <span class="hljs-string">'../notes.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">default</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">Notes</span>(<span class="hljs-params"></span>) {</span>
<span class="l">  <span class="hljs-keyword">return</span> (</span>
<span class="l">    <span class="language-xml"><span class="hljs-tag">&lt;<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {if (vault.status() === 'unlocked')}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">p</span>&gt;</span>{notes.items.length} notes<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {else}</span></span>
<span class="l"><span class="language-xml">        <span class="hljs-tag">&lt;<span class="hljs-name">p</span> <span class="hljs-attr">class</span>=<span class="hljs-string">"skeleton"</span>&gt;</span>Your notes are locked<span class="hljs-tag">&lt;/<span class="hljs-name">p</span>&gt;</span></span></span>
<span class="l"><span class="language-xml">      {/if}</span></span>
<span class="l"><span class="language-xml">    <span class="hljs-tag">&lt;/<span class="hljs-name">main</span>&gt;</span></span></span>
<span class="l">  )</span>
<span class="l">}</span></code></pre></div>
<ul>
<li><strong><code>QX-VAULT-NO-CSP</code>.</strong> A vault is only as safe as the page that opens it: a script injected there
reads what the vault decrypts. So for an app with a vault store, <code>qatjs check</code> and <code>qatjs compress</code>
refuse an index.html that weakens the policy. That covers <code>'unsafe-inline'</code>, <code>'unsafe-eval'</code>, a
wildcard or a scheme in <code>script-src</code>; inline handlers; <code>javascript:</code> URLs; and a script from
another origin without <code>integrity</code>. The build writes its strict policy into the page as a
<code>&lt;meta&gt;</code>: hashes of what the page inlines, <code>'self'</code>, and SRI on what it loads. The page has that
policy wherever it is served (<code>dist/csp.json</code> still has the header form, with <code>frame-ancestors</code>).</li>
</ul>
<h2 id="not-yet">Not yet</h2>
<p>A vault store has no <code>version</code>/<code>migrate</code>: its blob's version is the vault's own. Sharing a vault
with another user, and a client-side encrypted search, are not built yet. What a vault does and does
not protect against: <a href="/threat-model">Threat model</a>.</p>
`,toc:[{level:2,id:`the-keys`,text:`The keys`},{level:2,id:`the-api`,text:`The API`},{level:2,id:`the-servers-copy`,text:`The server's copy`},{level:2,id:`sync`,text:`Sync`},{level:2,id:`what-the-compiler-holds-a-vault-to`,text:`What the compiler holds a vault to`},{level:2,id:`not-yet`,text:`Not yet`}]};export{e as default};
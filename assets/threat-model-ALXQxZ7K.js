var e={slug:`threat-model`,title:`Threat model`,description:`What a vault protects, and what it does not. A vault is device-encrypted, server-blind: its stores are sealed on the user's devices, and the app's server…`,html:`<h1 id="threat-model">Threat model</h1>
<p>What a <a href="/vault">vault</a> protects, and what it does not. A vault is device-encrypted, server-blind:
its stores are sealed on the user's devices, and the app's server and relay keep only ciphertext.
If every passkey and the recovery code are lost, the data is lost.</p>
<h2 id="what-it-protects-against">What it protects against</h2>
<ul>
<li><strong>A breach of the app's server or its database.</strong> The attacker gets blobs and wrapped roots.
Opening them needs the user's passkey (its PRF output never leaves the device) or the recovery
code. Neither is on the server.</li>
<li><strong>The app's operator, and anyone who administers its database.</strong> They can read, copy or delete
records, but they cannot open them. Escrow is the exception, when the user turns it on: the
operator holds one share, and opens nothing without this device's share.</li>
<li><strong>Backups and logs.</strong> They hold what the server holds: ciphertext. The server never logs a
blob's content, and it has none to log.</li>
<li><strong>The relay</strong> (<code>qatjs dev</code>, <code>@qatjs/sync-server</code>). It passes and keeps sealed operations; it cannot
read one, and one it changes does not open.</li>
<li><strong>A rolled-back or swapped blob.</strong> A blob is bound to its store and its version. The server
cannot pass an older version, or another store's blob, for the current one.</li>
<li><strong>A secret leaking through the app's own code.</strong> Every vault field is a secret to the compiler.
A flow to the server, a URL, a log, storage, a seed, sync or a scenario is a build error.
Element secrecy after a spread is enforced at compile time: what <code>[...s]</code>, <code>for…of</code>,
<code>Array.from</code>, destructuring or an array's own methods take out of a secret array is a secret to
the compiler at every sink, while at run time those elements are plain values. A sink the
compiler cannot see is out of scope; a call it cannot resolve — a module <code>import()</code> loads, a
global's value, a function passed in, a package's function — is <code>QX-SECRET-ESCAPES-UNCHECKED</code>
(an error with <code>--strict-secrets</code>).</li>
</ul>
<h2 id="what-it-does-not-protect-against">What it does not protect against</h2>
<ul>
<li><strong>Malware on the device</strong>, or anyone using the device while the vault is unlocked. An unlocked
device holds its session for 12 hours by default. <code>vault.lock()</code> ends it sooner.</li>
<li><strong>Script running in the page:</strong> cross-site scripting, a malicious dependency, a compromised CDN,
or the server sending different JavaScript. Such a script reads what the vault decrypts.
<code>QX-VAULT-NO-CSP</code>, the build's strict policy and SRI make an injected script harder to run, and
the page refuses an asset that differs from the one it was built with. None of that helps when
the server that sends the page is the attacker.</li>
<li><strong>A compromised passkey provider</strong>, or a passkey synced to an account an attacker controls.</li>
<li><strong>A weak passphrase,</strong> on a device an attacker has. PBKDF2 at 600,000 rounds slows guessing; it
does not stop it. That is why a passphrase is said to be weaker, and why it is never sent to the
server.</li>
<li><strong>Metadata.</strong> The server and the relay see who has a vault, the stores' names, how many records
and operations there are, their sizes and their times.</li>
<li><strong>Losing the keys.</strong> Without a passkey, the recovery code (or, with escrow, this device and the
operator), nobody can open the vault.</li>
</ul>
<h2 id="what-we-do-not-claim">What we do not claim</h2>
<p>We do not call this end-to-end encrypted (E2EE): that name waits for an external audit.</p>
<h2 id="what-it-is-built-from">What it is built from</h2>
<p>WebCrypto only, and no cryptographic primitive of Qat's own: AES-256-GCM (96-bit random nonces,
checked against every nonce the page issued under the key), HKDF-SHA-256, PBKDF2-SHA-256 (600,000
rounds) and WebAuthn's PRF extension. Keys are non-extractable <code>CryptoKey</code>s, except on the recovery
path (making the vault, and typing its code back). The recovery code uses BIP-39's word list and
checksum, but not its seed derivation. The code is in <code>packages/vault/src/</code> (about 600 lines with
its comments), and its tests are in <code>packages/vault/test/</code> and <code>examples/vault-notes/e2e/</code>.</p>
`,toc:[{level:2,id:`what-it-protects-against`,text:`What it protects against`},{level:2,id:`what-it-does-not-protect-against`,text:`What it does not protect against`},{level:2,id:`what-we-do-not-claim`,text:`What we do not claim`},{level:2,id:`what-it-is-built-from`,text:`What it is built from`}]};export{e as default};
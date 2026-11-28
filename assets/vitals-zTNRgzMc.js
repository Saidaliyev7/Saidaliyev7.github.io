var e={slug:`vitals`,title:`Field vitals`,description:`@qatjs/vitals measures how your app performs for real visitors: TTFB, LCP, CLS and INP, per route, sent to an endpoint you own. It is off until you call it.`,html:`<h1 id="field-vitals">Field vitals</h1>
<p><code>@qatjs/vitals</code> measures how your app performs for real visitors: TTFB, LCP, CLS and INP, per route,
sent to an endpoint you own. It is off until you call it.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="7 lines">7 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// src/main.js</span></span>
<span class="l"><span class="hljs-keyword">import</span> { render } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/core'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { vitals } <span class="hljs-keyword">from</span> <span class="hljs-string">'@qatjs/vitals'</span></span>
<span class="l"><span class="hljs-keyword">import</span> routes <span class="hljs-keyword">from</span> <span class="hljs-string">'./routes.js'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">vitals</span>({ <span class="hljs-attr">endpoint</span>: <span class="hljs-string">'/vitals'</span>, <span class="hljs-attr">router</span>: routes })</span>
<span class="l"><span class="hljs-title function_">render</span>(routes, <span class="hljs-variable language_">document</span>.<span class="hljs-title function_">getElementById</span>(<span class="hljs-string">'app'</span>))</span></code></pre></div>
<ul>
<li><strong>Per route pattern.</strong> Entries are keyed by the route's pattern, <code>/products/:id</code>, never the URL.
With <code>router</code>, vitals uses the pattern the router matched. Without a router it uses
<code>location.pathname</code> when <code>vitals()</code> runs, with numeric and UUID segments written as <code>:id</code>
(<code>/orders/42</code> → <code>/orders/:id</code>).</li>
<li><strong>One beacon per route visit</strong>, sent with <code>navigator.sendBeacon</code>. When the route pattern
changes, the previous route's entry is sent. When the page is hidden (a tab switch, closing the
page), the current route's entry is sent. A visit that measured nothing sends nothing. If the
visitor comes back to the page, the rest of the visit becomes a new entry.</li>
<li><strong>Your endpoint only.</strong> <code>endpoint</code> must be a relative path or a URL on the page's own origin.
Anything else throws when <code>vitals()</code> runs:
<code>@qatjs/vitals: the endpoint must be same-origin: https://collector.example/vitals</code>. There is no
default endpoint. Qat never sends data to Qat.</li>
<li><strong>Identifier-free.</strong> A beacon holds the route pattern, the metric values and the format version.
There are no user or session ids, no URLs and no query strings, and vitals reads no cookies. (The
browser still attaches your origin's cookies to a same-origin request, as it does to any other.
Your endpoint should not read them.)</li>
<li>Call it once, early: in <code>main.js</code>, before or right after <code>render</code>. It reads metrics the browser
already recorded (<code>buffered</code>), so the page load's TTFB and LCP are never missed.</li>
</ul>
<p><strong>Qat never sends data to Qat.</strong> Any endpoint is the project's own; production collection is opt-in,
identifier-free, counters only. A build profile (<code>qatjs dev --count</code>, <code>qatjs compress --profile</code>) is a
file of the project's: nothing reads it but its own toolchain.</p>
<h2 id="what-is-measured">What is measured</h2>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Metric</th>
<th>Unit</th>
<th>Value for a visit</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>TTFB</code></td>
<td>ms</td>
<td><code>responseStart</code> of the page's navigation (first visit of a page load only)</td>
</tr>
<tr>
<td><code>LCP</code></td>
<td>ms</td>
<td><code>startTime</code> of the last largest-contentful-paint candidate (first visit only: browsers stop reporting LCP after the first input)</td>
</tr>
<tr>
<td><code>CLS</code></td>
<td>score</td>
<td>the sum of the visit's layout shifts, leaving out shifts within 500 ms of input</td>
</tr>
<tr>
<td><code>INP</code></td>
<td>ms</td>
<td>the slowest interaction (<code>event</code> entries ≥ 16 ms, and the first input)</td>
</tr>
</tbody>
</table></div>
<p>Notes on the definitions:</p>
<ul>
<li><strong>CLS</strong> is the sum over the visit. The web-vitals definition is the largest session window
(shifts under 1 s apart, at most 5 s long). The two are equal when a visit's shifts fall within
one window, and the sum is never lower, so a budget passed on this value is also passed on the
windowed value.</li>
<li><strong>INP</strong> is the slowest interaction of the visit. That is INP exactly for a visit with fewer than
50 interactions; the full definition ignores one outlier per 50. An interaction counts for the
route that is showing when the browser reports it, which happens after the next paint.</li>
<li>Metrics a browser does not support are left out of the entry. A missing key means
&quot;not measured&quot;; it never means 0.</li>
<li>When LCP stops and when an interaction is reported are the browser's rules (the Largest
Contentful Paint and Event Timing specifications), not Qat's. <code>examples/vitals-cases</code>' e2e
checks what Qat adds: one entry per route pattern, free of identifiers, sent to the app's own
origin only.</li>
<li>Values are numbers as the browser reports them, so the milliseconds can have fractions.</li>
</ul>
<h2 id="payload-format-v1">Payload format (v1)</h2>
<p>The request is a <code>POST</code> to <code>endpoint</code>. Its body is one JSON object with <code>Content-Type: text/plain</code>,
because <code>sendBeacon</code> sends a string that way.</p>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span> <span class="hljs-attr">"$schema"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"https://qat.dev/schema/vitals/v1.json"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"version"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"route"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"/products/:id"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"TTFB"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">182.4</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"LCP"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">1210</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"CLS"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">0.02</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"INP"</span><span class="hljs-punctuation">:</span> <span class="hljs-number">96</span> <span class="hljs-punctuation">}</span></span></code></pre></div>
<div class="table" tabindex="0"><table>
<thead>
<tr>
<th>Key</th>
<th>Type</th>
<th></th>
</tr>
</thead>
<tbody>
<tr>
<td><code>$schema</code></td>
<td><code>https://qat.dev/schema/vitals/v1.json</code></td>
<td>the format, as in every Qat output (<code>@qatjs/schemas</code>)</td>
</tr>
<tr>
<td><code>version</code></td>
<td><code>1</code></td>
<td>the format version. A change to this table is a new version. (Beacons sent before 0.9.0-rc.2 carry <code>v: 1</code> instead; <code>readManifest(body, 'vitals')</code> reads both.)</td>
</tr>
<tr>
<td><code>route</code></td>
<td>string</td>
<td>the route pattern (<code>'*'</code> for the router's not-found route)</td>
</tr>
<tr>
<td><code>TTFB</code>, <code>LCP</code>, <code>CLS</code>, <code>INP</code></td>
<td>number, optional</td>
<td>present when measured during the visit</td>
</tr>
</tbody>
</table></div>
<p>There are no other keys. The TypeScript type is <code>VitalsPayload</code>, exported by <code>@qatjs/vitals</code>.</p>
<p><strong>The data source for <code>qatjs budget</code>.</strong> <a href="/compress#build-and-field-side-by-side-qatjs-budget"><code>qatjs budget</code></a>
reads these entries back from your endpoint. It computes p75 LCP, INP and CLS per <code>route</code> over a
time window and puts them beside each route's build size and <code>page(…, { budget })</code>. Store each
beacon as a row with the time you received it (<code>t</code>, ms since the epoch); that time is the only
thing your endpoint adds. The p75 of a metric is over the entries that have that metric. The
endpoint below answers <code>GET</code> with the stored rows, one per line; <code>qatjs budget --endpoint</code> reads
that, or the file itself.</p>
<h2 id="where-qatjs-budget-and-the-devtools-read-it-packagejsonqatvitals">Where <code>qatjs budget</code> and the devtools read it: <code>package.json#qat.vitals</code></h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JSON</span><span class="code-status" data-status="1 line">1 line</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-json"><span class="l"><span class="hljs-punctuation">{</span> <span class="hljs-attr">"qat"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"site"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"https://shop.example/"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"vitals"</span><span class="hljs-punctuation">:</span> <span class="hljs-punctuation">{</span> <span class="hljs-attr">"endpoint"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"/vitals"</span><span class="hljs-punctuation">,</span> <span class="hljs-attr">"window"</span><span class="hljs-punctuation">:</span> <span class="hljs-string">"28d"</span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span> <span class="hljs-punctuation">}</span></span></code></pre></div>
<p><code>qatjs budget</code> and <code>qatjs dev --devtools</code> (the Routes tab's p75 columns) read the rows from
<code>vitals.endpoint</code> over <code>vitals.window</code> (<code>28d</code> by default; <code>12h</code>, <code>2w</code> or milliseconds). The flags
<code>--endpoint</code> and <code>--window</code> win over the key. It is a project setting beside <code>qat.site</code>, not a
config file, and it configures no code: <code>vitals({ endpoint })</code> in your app is still where the
beacons go.</p>
<ul>
<li><strong>A path</strong> (<code>/vitals</code>) is on the app's own server. <code>qatjs budget</code> reads it from the origin of
<code>qat.site</code>; <code>qatjs dev</code> reads it from itself, so <code>qatjs dev --proxy /vitals=http://localhost:3000</code>
reaches the endpoint below.</li>
<li><strong>A file</strong> (<code>vitals.ndjson</code>, <code>fixtures/vitals.ndjson</code>) is read from the project: a copy of the
stored rows, or a fixture. A file that exists wins over a path of the same name.</li>
<li><strong>A URL</strong> must be on the app's origin (<code>qat.site</code>'s; in dev, the dev server's). Any other origin
is the warning <code>QX-VITALS-FOREIGN-ENDPOINT</code> in <code>qatjs check</code>, <code>qatjs budget</code> and <code>qatjs dev</code>, and Qat
does not contact it: field data is read only from the app's own server. (<code>--endpoint &lt;url&gt;</code> on
the command line is read as asked, with the same warning.)</li>
</ul>
<h2 id="an-endpoint-in-node">An endpoint in Node</h2>
<div class="code"><div class="code-bar"><span class="code-file"><span class="code-dot code-other" aria-hidden="true"></span>JavaScript</span><span class="code-status" data-status="37 lines">37 lines</span><button type="button" class="code-copy">Copy</button></div><pre tabindex="0"><code class="hljs language-js"><span class="l"><span class="hljs-comment">// vitals-endpoint.js: node vitals-endpoint.js (or mount the handler in your server)</span></span>
<span class="l"><span class="hljs-keyword">import</span> { createServer } <span class="hljs-keyword">from</span> <span class="hljs-string">'node:http'</span></span>
<span class="l"><span class="hljs-keyword">import</span> { appendFile, readFile } <span class="hljs-keyword">from</span> <span class="hljs-string">'node:fs/promises'</span></span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">const</span> <span class="hljs-variable constant_">METRICS</span> = [<span class="hljs-string">'TTFB'</span>, <span class="hljs-string">'LCP'</span>, <span class="hljs-string">'CLS'</span>, <span class="hljs-string">'INP'</span>]</span>
<span class="l"></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">handleVitals</span>(<span class="hljs-params">req, res</span>) {</span>
<span class="l">  <span class="hljs-keyword">let</span> body = <span class="hljs-string">''</span></span>
<span class="l">  <span class="hljs-keyword">for</span> <span class="hljs-keyword">await</span> (<span class="hljs-keyword">const</span> chunk <span class="hljs-keyword">of</span> req) <span class="hljs-keyword">if</span> ((body += chunk).<span class="hljs-property">length</span> &gt; <span class="hljs-number">2048</span>) <span class="hljs-keyword">return</span> res.<span class="hljs-title function_">writeHead</span>(<span class="hljs-number">413</span>).<span class="hljs-title function_">end</span>()</span>
<span class="l">  <span class="hljs-keyword">try</span> {</span>
<span class="l">    <span class="hljs-keyword">const</span> e = <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(body)</span>
<span class="l">    <span class="hljs-keyword">if</span> ((e.<span class="hljs-property">version</span> ?? e.<span class="hljs-property">v</span>) !== <span class="hljs-number">1</span> || <span class="hljs-keyword">typeof</span> e.<span class="hljs-property">route</span> !== <span class="hljs-string">'string'</span>) <span class="hljs-keyword">throw</span> <span class="hljs-keyword">new</span> <span class="hljs-title class_">Error</span>(<span class="hljs-string">'not a v1 entry'</span>)</span>
<span class="l">    <span class="hljs-comment">// keep only the known keys: a row holds nothing but the route, the metrics and the time</span></span>
<span class="l">    <span class="hljs-keyword">const</span> row = { <span class="hljs-attr">t</span>: <span class="hljs-title class_">Date</span>.<span class="hljs-title function_">now</span>(), <span class="hljs-attr">route</span>: e.<span class="hljs-property">route</span>.<span class="hljs-title function_">slice</span>(<span class="hljs-number">0</span>, <span class="hljs-number">200</span>) }</span>
<span class="l">    <span class="hljs-keyword">for</span> (<span class="hljs-keyword">const</span> m <span class="hljs-keyword">of</span> <span class="hljs-variable constant_">METRICS</span>) <span class="hljs-keyword">if</span> (<span class="hljs-title class_">Number</span>.<span class="hljs-built_in">isFinite</span>(e[m])) row[m] = e[m]</span>
<span class="l">    <span class="hljs-keyword">await</span> <span class="hljs-title function_">appendFile</span>(<span class="hljs-string">'vitals.ndjson'</span>, <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">stringify</span>(row) + <span class="hljs-string">'\\n'</span>)</span>
<span class="l">    res.<span class="hljs-title function_">writeHead</span>(<span class="hljs-number">204</span>).<span class="hljs-title function_">end</span>()</span>
<span class="l">  } <span class="hljs-keyword">catch</span> {</span>
<span class="l">    res.<span class="hljs-title function_">writeHead</span>(<span class="hljs-number">400</span>).<span class="hljs-title function_">end</span>()</span>
<span class="l">  }</span>
<span class="l">}</span>
<span class="l"></span>
<span class="l"><span class="hljs-comment">// for \`qatjs budget --endpoint\`: the stored rows since \`?since=&lt;ms&gt;\` (protect it as you would any</span></span>
<span class="l"><span class="hljs-comment">// internal report)</span></span>
<span class="l"><span class="hljs-keyword">export</span> <span class="hljs-keyword">async</span> <span class="hljs-keyword">function</span> <span class="hljs-title function_">readVitals</span>(<span class="hljs-params">req, res</span>) {</span>
<span class="l">  <span class="hljs-keyword">const</span> since = <span class="hljs-title class_">Number</span>(<span class="hljs-keyword">new</span> <span class="hljs-title function_">URL</span>(req.<span class="hljs-property">url</span>, <span class="hljs-string">'http://x'</span>).<span class="hljs-property">searchParams</span>.<span class="hljs-title function_">get</span>(<span class="hljs-string">'since'</span>)) || <span class="hljs-number">0</span></span>
<span class="l">  <span class="hljs-keyword">const</span> text = <span class="hljs-keyword">await</span> <span class="hljs-title function_">readFile</span>(<span class="hljs-string">'vitals.ndjson'</span>, <span class="hljs-string">'utf8'</span>).<span class="hljs-title function_">catch</span>(<span class="hljs-function">() =&gt;</span> <span class="hljs-string">''</span>)</span>
<span class="l">  <span class="hljs-keyword">const</span> rows = text.<span class="hljs-title function_">split</span>(<span class="hljs-string">'\\n'</span>).<span class="hljs-title function_">filter</span>(<span class="hljs-function">(<span class="hljs-params">l</span>) =&gt;</span> l &amp;&amp; <span class="hljs-title class_">JSON</span>.<span class="hljs-title function_">parse</span>(l).<span class="hljs-property">t</span> &gt;= since)</span>
<span class="l">  res.<span class="hljs-title function_">writeHead</span>(<span class="hljs-number">200</span>, { <span class="hljs-string">'content-type'</span>: <span class="hljs-string">'application/x-ndjson'</span> }).<span class="hljs-title function_">end</span>(rows.<span class="hljs-title function_">map</span>(<span class="hljs-function">(<span class="hljs-params">l</span>) =&gt;</span> l + <span class="hljs-string">'\\n'</span>).<span class="hljs-title function_">join</span>(<span class="hljs-string">''</span>))</span>
<span class="l">}</span>
<span class="l"></span>
<span class="l"><span class="hljs-title function_">createServer</span>(<span class="hljs-function">(<span class="hljs-params">req, res</span>) =&gt;</span> {</span>
<span class="l">  <span class="hljs-keyword">const</span> path = req.<span class="hljs-property">url</span>.<span class="hljs-title function_">split</span>(<span class="hljs-string">'?'</span>)[<span class="hljs-number">0</span>]</span>
<span class="l">  <span class="hljs-keyword">if</span> (req.<span class="hljs-property">method</span> === <span class="hljs-string">'POST'</span> &amp;&amp; path === <span class="hljs-string">'/vitals'</span>) <span class="hljs-keyword">return</span> <span class="hljs-title function_">handleVitals</span>(req, res)</span>
<span class="l">  <span class="hljs-keyword">if</span> (req.<span class="hljs-property">method</span> === <span class="hljs-string">'GET'</span> &amp;&amp; path === <span class="hljs-string">'/vitals'</span>) <span class="hljs-keyword">return</span> <span class="hljs-title function_">readVitals</span>(req, res)</span>
<span class="l">  res.<span class="hljs-title function_">writeHead</span>(<span class="hljs-number">404</span>).<span class="hljs-title function_">end</span>()</span>
<span class="l">}).<span class="hljs-title function_">listen</span>(<span class="hljs-number">3000</span>)</span></code></pre></div>
<p>In development, <code>qatjs dev --proxy /vitals=http://localhost:3000</code> sends the beacons to it, and with
<code>&quot;vitals&quot;: { &quot;endpoint&quot;: &quot;/vitals&quot; }</code> in <code>package.json#qat</code> the devtools' Routes tab shows the
p75s it has stored (after a <code>qatjs compress</code>, for the build columns).</p>
<h2 id="size">Size</h2>
<p><code>@qatjs/vitals</code> is 0.6 kB gzip (CI-enforced in size-limit). It uses <code>watch</code> from <code>@qatjs/core</code> for the
router's route and has no other dependency.</p>
`,toc:[{level:2,id:`what-is-measured`,text:`What is measured`},{level:2,id:`payload-format-v1`,text:`Payload format (v1)`},{level:2,id:`where-qatjs-budget-and-the-devtools-read-it-packagejsonqatvitals`,text:`Where qatjs budget and the devtools read it: package.json#qat.vitals`},{level:2,id:`an-endpoint-in-node`,text:`An endpoint in Node`},{level:2,id:`size`,text:`Size`}]};export{e as default};
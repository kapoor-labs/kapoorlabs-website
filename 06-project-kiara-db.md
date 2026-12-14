---
title: "Kiara DB"
description: "Your users choose the filters. Kiara searches any mix of fields in memory, typos included, without an index for every combination."
layout: page
---

<div class="stats">
<div class="stat dark"><span class="i i-zap"></span><b>0.16 ms</b><span>three fields equal, 100,000 records</span><small>Fuse.js: 41 ms · published benchmark</small></div>
<div class="stat"><span class="i i-trending-up"></span><b>16 / 16</b><span>benchmark scenarios won against Fuse.js</span><small>100,000 records, median query time</small></div>
<div class="stat"><span class="i i-layers"></span><b>10</b><span>indexes for 10 filter fields, instead of 1,023</span><small>One per field, joined at query time</small></div>
</div>

<ul class="checks" style="margin-top:18px">
<li>Free and open source</li><li>Zero dependencies</li><li>Java 8+ and TypeScript</li><li>Runs in the browser</li>
</ul>

<div class="cta-row"><a class="btn primary" href="https://kapoor-labs.github.io/kiara-demo/#try"><span class="i i-play"></span>Run the live demo</a><a class="btn line" href="https://kapoor-labs.github.io/kiara-ts-examples/"><span class="i i-code"></span>Open the playground</a><a class="btn line" href="https://kapoor-labs.github.io/kiara-demo/#fit">Take the 1-minute fit check</a></div>

<p class="section-note">Playground: write queries against real datasets, try application examples, or import your own CSV.</p>

## Ten filter fields. 1,023 possible combinations.

<p>Every field you add to a filter panel doubles the combinations users can pick. Kiara keeps <strong>one index per field</strong> and joins them at query time with <strong>integer range checks</strong>.</p>

<div class="stats">
<div class="stat"><b>1,023</b><span>exact-key lookups needed for 10 fields</span></div>
<div class="stat"><b>252</b><span>composite indexes, each limited to its leading columns</span></div>
<div class="stat dark"><b>10</b><span>per-field indexes, built by one prepare() call. Kiara's approach.</span></div>
</div>

<p class="source-note">Source: <a href="https://dev.to/kapoorlabscom/your-data-has-10-attributes-how-many-indexes-do-you-need-to-search-within-millisecond-4a89">"Your data has 10 attributes...", KapoorLabs on dev.to</a></p>

## Three things a plain loop can't do.

<div class="pillars">
<div class="pillar"><span class="icon-tile navy"><span class="i i-sparkles"></span></span><h3>Typo correction</h3><p>"wireles keybord" still finds wireless keyboards, and tells you what it corrected.</p><pre><code>keywordSearch.bestMatch(
  "wireles keybord",
  { fields: ["name", "nameStem"] })
// wireles → wireless
// keybord → keyboard</code></pre></div>
<div class="pillar"><span class="icon-tile navy"><span class="i i-message-square"></span></span><h3>Type-ahead</h3><p>Suggestions while the user is still typing, from the same structure the search uses.</p><pre><code>dictionary.predict("wi", 5)
// → ["wireless"]</code></pre></div>
<div class="pillar"><span class="icon-tile navy"><span class="i i-search"></span></span><h3>Any mix of filters</h3><p>Equality, ranges, lists and dates, in any combination, from one prepared store.</p><pre><code>store.search([
  createCondition({
    field: "price",
    operator: Operator.BETWEEN,
    lowerValue: 300, upperValue: 900 }),
  // + category, tags, dates...
])</code></pre></div>
</div>

## Measured against Fuse.js on 100,000 records.

<div class="bench">
<div class="bench-legend"><span>Kiara (kiara-ts 1.2.1)</span><span class="f">Fuse.js</span><em>Median query time, log scale, lower is better</em></div>
<div class="brow"><span class="q">First 20 active products</span><div class="bars"><div class="bar"><i style="--w:4"></i>0.016 ms</div><div class="bar f"><i style="--w:76"></i>62 ms</div></div><span class="x">3,845×</span></div>
<div class="brow"><span class="q">Stemmed "chargers", top 10</span><div class="bars"><div class="bar"><i style="--w:22"></i>0.13 ms</div><div class="bar f"><i style="--w:91"></i>370 ms</div></div><span class="x">2,937×</span></div>
<div class="brow"><span class="q">Typo "wireles lamp", top 10</span><div class="bars"><div class="bar"><i style="--w:43"></i>1.36 ms</div><div class="bar f"><i style="--w:93"></i>432 ms</div></div><span class="x">318×</span></div>
<div class="brow"><span class="q">Three fields equal</span><div class="bars"><div class="bar"><i style="--w:24"></i>0.16 ms</div><div class="bar f"><i style="--w:72"></i>41 ms</div></div><span class="x">262×</span></div>
<div class="brow"><span class="q">One date equal</span><div class="bars"><div class="bar"><i style="--w:30"></i>0.32 ms</div><div class="bar f"><i style="--w:71"></i>36 ms</div></div><span class="x">114×</span></div>
<div class="brow"><span class="q">Contains all of two tags</span><div class="bars"><div class="bar"><i style="--w:48"></i>2.4 ms</div><div class="bar f"><i style="--w:70"></i>32 ms</div></div><span class="x">13×</span></div>
</div>

<ul class="icon-list">
<li><span class="icon-tile"><span class="i i-timer"></span></span><div><b>Where Fuse.js wins: build time</b>0.23 s for Fuse.js, 4.0 s for Kiara to prepare 100,000 records.</div></li>
<li><span class="icon-tile"><span class="i i-database"></span></span><div><b>Where Fuse.js wins: memory</b>110 MB for Fuse.js, 477 MB for Kiara's prepared indexes.</div></li>
<li><span class="icon-tile green"><span class="i i-compass"></span></span><div><b>Choosing between them</b>Fuse.js suits fast-changing data and looser fuzzy matching. Kiara suits read-heavy data with many filter combinations.</div></li>
</ul>

<p class="source-note">Source: <a href="https://github.com/kapoor-labs/kiara-ts-examples/blob/main/docs/fuse-comparison.md">KapoorLabs benchmark on GitHub</a>. One machine, mostly synthetic data, median of three isolated runs. Your results will differ.</p>

## Measured against SQLite on five real-shaped datasets.

<div class="bench">
<div class="bench-legend"><span>Kiara (kiara 2.0.17, JVM)</span><span class="f">SQLite 3.53, tuned</span><em>Geomean median query time per dataset, log scale, lower is better</em></div>
<div class="brow"><span class="q">Catalog, 10,000 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>127.7 µs</div><div class="bar f"><i style="--w:92"></i>SQLite 378.7 µs</div></div><span class="x">2.97×</span></div>
<div class="brow"><span class="q">Catalog, 100,000 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>3.3 ms</div><div class="bar f"><i style="--w:92"></i>SQLite 3.8 ms</div></div><span class="x">1.17×</span></div>
<div class="brow"><span class="q">Retail, 3,788 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>25.1 µs</div><div class="bar f"><i style="--w:92"></i>SQLite 214.6 µs</div></div><span class="x">8.54×</span></div>
<div class="brow"><span class="q">Schedule, 10,000 records</span><div class="bars"><div class="bar"><i style="--w:92"></i>210.7 µs</div><div class="bar f"><i style="--w:4"></i>SQLite 92.8 µs</div></div><span class="x">0.44×</span></div>
<div class="brow"><span class="q">Schedule, 100,000 records</span><div class="bars"><div class="bar"><i style="--w:92"></i>6.0 ms</div><div class="bar f"><i style="--w:4"></i>SQLite 891.8 µs</div></div><span class="x">0.15×</span></div>
</div>

<ul class="icon-list">
<li><span class="icon-tile"><span class="i i-timer"></span></span><div><b>Untuned SQL loses everywhere</b>Against generic (untuned) SQLite SQL, Kiara 2.0.17 won every dataset — from 1.3× on 10,000-record schedules to 11.7× on retail data.</div></li>
<li><span class="icon-tile"><span class="i i-compass"></span></span><div><b>Where tuned SQLite wins</b>With hand-tuned indexes SQLite stays faster on the two schedule datasets (0.15–0.44×); Kiara wins the other three.</div></li>
</ul>

## Measured against VoltDB on the same datasets.

<div class="bench">
<div class="bench-legend"><span>Kiara (kiara 2.0.17, JVM)</span><span class="f">VoltDB 10.1, tuned</span><em>Geomean median query time per dataset, log scale, lower is better</em></div>
<div class="brow"><span class="q">Catalog, 10,000 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>130.8 µs</div><div class="bar f"><i style="--w:92"></i>VoltDB 4.2 ms</div></div><span class="x">32.17×</span></div>
<div class="brow"><span class="q">Catalog, 100,000 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>3.2 ms</div><div class="bar f"><i style="--w:92"></i>VoltDB 34.8 ms</div></div><span class="x">10.76×</span></div>
<div class="brow"><span class="q">Retail, 3,788 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>23.5 µs</div><div class="bar f"><i style="--w:92"></i>VoltDB 5.0 ms</div></div><span class="x">211.76×</span></div>
<div class="brow"><span class="q">Schedule, 10,000 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>234.4 µs</div><div class="bar f"><i style="--w:92"></i>VoltDB 5.7 ms</div></div><span class="x">24.15×</span></div>
<div class="brow"><span class="q">Schedule, 100,000 records</span><div class="bars"><div class="bar"><i style="--w:4"></i>4.5 ms</div><div class="bar f"><i style="--w:92"></i>VoltDB 67.6 ms</div></div><span class="x">14.92×</span></div>
</div>

<ul class="icon-list">
<li><span class="icon-tile"><span class="i i-database"></span></span><div><b>Untuned procedures lose everywhere too</b>Against VoltDB's generic ad-hoc procedures Kiara won every dataset, from 12× to 1,500× on the retail workload.</div></li>
<li><span class="icon-tile"><span class="i i-compass"></span></span><div><b>Read the VoltDB numbers with care</b>The 2.0.17 host runs the x86-64 VoltDB server under Rosetta emulation, which slows VoltDB down; the like-for-like 2.0.16 comparison is in the published report.</div></li>
</ul>

<p class="source-note">Source: <a href="https://github.com/kapoorlabs/kiara-demo/tree/kapoor-labs-benchmark-rerun-2-0-17/docs">KapoorLabs SQL benchmark on GitHub</a>. Kiara 2.0.17 on Apple M5 Ultra, Docker-pinned JDK 21 harness, 5 forks × 5 datasets, median p50 of validated scenarios; SQLite 3.53.4 and VoltDB 10.1.1 in Docker. Your results will differ.</p>

## Built from a research paper. Tested like infrastructure.

<div class="stats">
<div class="stat dark"><span class="i i-flask-conical"></span><b>2020</b><span>the algorithm comes from a peer-reviewed research paper by the author</span></div>
<div class="stat"><span class="i i-shield-check"></span><b>461</b><span>tests passing in the Java library</span><small>CI on Java 8, 11, 17, 21 and 25</small></div>
<div class="stat"><span class="i i-layers"></span><b>0</b><span>runtime dependencies in the TypeScript library</span></div>
<div class="stat"><span class="i i-file-text"></span><b>2</b><span>permissive licenses</span><small>Apache-2.0 for Java, MIT for TypeScript</small></div>
</div>

<p class="section-note">The docs also say clearly when <em>not</em> to use it: frequent writes, durable storage, or relational joins.</p>

## Three steps

<div class="pillars">
<div class="pillar"><span class="step-num">1</span><h3>Describe your fields</h3><p>A schema or decorators.</p><pre><code>textField("name")</code></pre></div>
<div class="pillar"><span class="step-num">2</span><h3>Load and prepare</h3><p>One call builds every index.</p><pre><code>store.prepare()</code></pre></div>
<div class="pillar"><span class="step-num">3</span><h3>Search any combination</h3><p>In the browser or on a Java server.</p><pre><code>store.search([...])</code></pre></div>
</div>

## Before you try it

<div class="faq">
<details><summary>Is Kiara free to use?</summary><p>Yes. The Java library is licensed under Apache-2.0 and the TypeScript library under MIT. Both are on GitHub.</p></details>
<details><summary>Does it store data on disk?</summary><p>No. Kiara is an in-memory, read-only store. You load records, prepare them, and search. To change the data, prepare a new snapshot and swap it in.</p></details>
<details><summary>How much data can it handle?</summary><p>Records and indexes must fit in memory. In the published benchmark, preparing 100,000 records took 4.0 seconds and 477 MB. Measure with your own data, especially in a browser.</p></details>
<details><summary>How is it different from Fuse.js?</summary><p>Fuse.js is a fuzzy matcher that builds quickly and tolerates looser spelling. Kiara prepares indexes so exact multi-field filters, stemming, one-edit typo fixes and type-ahead run fast on read-heavy data.</p></details>
<details><summary>Which Java and TypeScript versions are supported?</summary><p>The Java library targets Java 8 and is tested on Java 8, 11, 17, 21 and 25. The TypeScript library is an ESM package with type declarations and uses standard TypeScript 5 decorators if you choose decorators.</p></details>
<details><summary>Where can I ask questions or report a bug?</summary><p>Open an issue on the GitHub repository for the library you use. Feedback on use cases is welcome too.</p></details>
</div>

<div class="banner">
<div><h2>Try it first. <em>Then decide.</em></h2><p>The demo runs in your browser in seconds. If it fits your data, the code is one install away.</p></div>
<div class="cta-row" style="margin:0"><a class="btn primary" href="https://kapoor-labs.github.io/kiara-demo/#try">Run the live demo</a><a class="btn line" href="https://kapoor-labs.github.io/kiara-ts-examples/">Playground</a><a class="btn line" href="https://github.com/kapoorlabs/kiara-ts">kiara-ts on GitHub</a><a class="btn line" href="https://github.com/kapoorlabs/kiara">Kiara for Java</a></div>
</div>

<p class="section-note">New to Kiara? Read the <a href="#/projects/kiara-usage">usage guide</a> or the <a href="https://jac.ut.ac.ir/article_76227_f4783d3e9e2ddaf29259318978af6743.pdf">research paper</a>.</p>

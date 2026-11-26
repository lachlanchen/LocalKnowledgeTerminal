[English](README.md) · [العربية](i18n/README.ar.md) · [Español](i18n/README.es.md) · [Français](i18n/README.fr.md) · [日本語](i18n/README.ja.md) · [한국어](i18n/README.ko.md) · [Tiếng Việt](i18n/README.vi.md) · [中文 (简体)](i18n/README.zh-Hans.md) · [中文（繁體）](i18n/README.zh-Hant.md) · [Deutsch](i18n/README.de.md) · [Русский](i18n/README.ru.md)

[![LazyingArt banner — apps and four buddies](https://lazying.art/media/brand/lazyingart-intro.gif)](https://lazying.art)

# Local Knowledge Terminal

**Private, book-grounded intelligence on your own hardware.**

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![Model](https://img.shields.io/badge/Qwen3-4B%20%2F%208B-6f42c1?style=flat-square)](https://huggingface.co/Qwen/Qwen3-8B-GGUF)
[![Runtime](https://img.shields.io/badge/llama.cpp-v0.3.0-173f35?style=flat-square)](https://github.com/ggml-org/llama.cpp)
[![Target](https://img.shields.io/badge/Raspberry%20Pi%205-8GB-C51A4A?style=flat-square&logo=raspberrypi)](https://www.raspberrypi.com/products/raspberry-pi-5/)
[![Sponsor](https://img.shields.io/badge/Sponsor-lachlanchen-EA4AAA?style=flat-square&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/lachlanchen)

Local Knowledge Terminal (LKT) turns a private book collection into cited,
multilingual cards. Its first library combines structured editions of **Word
Origins**, **The Book of Answers**, **The Book of Questions**, an **English Root
Dictionary**, and an **English Affix Dictionary**. Qwen3-4B Q4_K_M runs locally
on an 8 GB Raspberry Pi 5 with Qwen3-8B as an optional slower profile; retrieval,
inference, history,
and the browser GUI operate without a cloud API.

## Try it with one collection

If you already have a bounded private book or dictionary collection, the
[founding USD 250 collection-fit sprint](https://lazying.art/lkt/) starts with a
free fit check. It covers one collection, one language goal, and one existing
machine, then delivers a data/privacy/citation map, an agreed sample capped at
12 source units and 20 test questions, up to two cited browser cards when the
material is usable, a go/no-go recommendation, and one factual correction pass.
The written scope defines the source unit—for example, a passage, record, or
representative page—before payment.
Hardware, shipping, custom OCR, bulk conversion, production deployment, and
ongoing support are outside that fixed scope.

To see exactly what those three deliverables look like without sharing any
customer material, read the
[sample collection-fit report](docs/sample-fit-report.md). It applies the
format to LKT's own documented reference collection and is explicitly not a
customer result or paid-engagement claim.

## Six independent experiences, one card contract

- **Word Origin** uses its own one-entry retriever and prompt to make a bounded,
  interactive directed ancestry graph. Branching morphemes are preserved;
  book-supported nodes and model-supplied linguistic context are visibly
  distinguished.
- **Word Card** retrieves several relevant Word Origins entries and composes a
  compact multilingual memory view. English, Japanese, and Chinese remain fixed
  while French and Arabic rotate in a fourth panel.
- **Book Answer** makes a reproducible draw from 318 reviewed cards, preserves
  the published answer translations, and adds a reflective note.
- **Book Question** searches 291 reviewed questions by theme and falls back to a
  reproducible draw when no lexical match exists.
- **Root Graph** prioritizes 4,018 content-bearing root records, then exact supporting
  affix entries, and saves a recursive word-family graph.
- **Affix Graph** reverses that priority across 5,179 content-bearing affix records and
  the Root Dictionary while retaining one complete center-word graph.

Each mode has its own retrieval policy and strict model prompt. Word Origin and
Word Card deliberately share the same Word Origins index while presenting it
differently; Answer and Question use separate books and retrieval engines. All
six modes produce the same versioned card JSON. Japanese card-book text retains
token-level furigana, and Chinese views receive deterministic full tone-marked
pinyin. The web GUI renders that JSON today; e-ink and audio adapters will
consume it later without changing corpus, retrieval, or model code.

A separate **Chat / Benchmark** workspace talks directly to Qwen and reports
wall time, prompt/output tokens, and generation speed. It is visibly marked as
raw, uncited model output and is never stored as a grounded book card. Its
observations are retained in a separate table of the local knowledge ledger.
Every repeated prompt still runs Qwen again; the ledger is history, not a cache.
From any card, **Discuss this card** opens Model Lab with that saved card and its
retrieved excerpt as bounded context.
Each live Model Lab session also receives a durable inquiry thread. Successive
turns preserve parent/child lineage; a card discussion links to its normalized
source content atom while the Qwen response remains explicitly uncited.

## Product display

The browser is an editorial card stage rather than a chat dashboard. Every
visible slide is a no-scroll, one-screen composition with a large core idea and
one compact source citation. Word Origin reserves its center for a Cytoscape.js
directed graph. Word Card uses large English/IPA above fixed Japanese/Chinese
and a rotating French/Arabic panel. Answer and Question use an inner language
carousel—English, Japanese ruby, Chinese pinyin ruby—and split unusually long
sentences into additional readable slides. Accepted local grammar analysis adds
quiet role colors to the same exact text; it adds no legend or crowded metadata.
Saved cards form independent,
mode-local outer carousels with previous/next controls.
Root, Affix, and Word Origin share one Cytoscape graph renderer: a complete
saved graph, a corner overview map, and inner focus slides that zoom into a
root, prefix, suffix, or history branch without duplicating the graph.
Fullscreen display mode hides all application chrome, and `/?display=1` opens
the same card document as a kiosk-friendly screen surface. Print CSS and the
versioned card JSON provide clean boundaries for later e-ink rendering.

### Live Raspberry Pi display

Word Origin uses content-sized nodes, a complete ancestry graph, multilingual
meaning panels, branch slides, and one-click best-fit reset.

![Live Word Origin graph on the Raspberry Pi](docs/assets/word-origin.png)

Word Card keeps the English word and sound dominant while presenting large,
stable Japanese and Chinese panels beside the rotating French/Arabic panel.

![Live multilingual Word Card on the Raspberry Pi](docs/assets/word-card.png)

Every generated card receives a new ID and remains in the card ledger. A second,
normalized `knowledge.sqlite3` database stores accepted terms, senses,
pronunciations, phoneme/grapheme segments, morphemes, history, translations,
grammar, provenance, revisions, and inquiry lineage as reusable atoms. Cards are
reconstructable views over those atoms. Browser graph views are deterministic,
bounded projections read directly from SQLite, so there is no second graph
database to synchronize or serve stale knowledge.

## Multilingual Lexical Knowledge Graph Dataset

The normalized lexical graph is also designed to be useful independently of
the LKT interface. It is continuously polished by the local Qwen model against
book and dictionary RAG evidence, then projected into the same Word Card, Word
Origin, Root, and Affix views used by the product. English, Japanese, Chinese,
French, and Arabic are first-class language profiles; the language registry and
export schema can accommodate additional languages without creating a second
knowledge system.

Public releases are point-in-time, accepted-only snapshots rather than copies
of the private runtime database. The exporter removes corpus excerpts, private
paths, prompts, conversations, job state, and other runtime material while
retaining typed graph relationships and metadata-only provenance. Accepted
local-model output can still be incomplete or wrong, language coverage is
uneven, and source-license metadata remains `other/unverified` until verified
for each source. Consumers should use confidence, lineage, and evidence fields
rather than treating acceptance as a guarantee of linguistic truth.

```bash
lkt export-knowledge dist/lexical-graph-2026.09.02 \
  --database data/knowledge.sqlite3 \
  --dataset-version 2026.09.02
```

The [planned Hugging Face dataset](https://huggingface.co/datasets/lachlanchen/local-knowledge-terminal-lexical-graph)
is **not yet an authenticated public release**. The first upload remains private
until its sanitization, checksums, source metadata, and dataset card have been
reviewed. See [`docs/huggingface-dataset.md`](docs/huggingface-dataset.md) for
the artifact contract and release procedure.

Accepted Book Answer and Book Question cards also place their exact reviewed
English, Japanese, and Chinese texts in this normalized store. Each language is
an independent content atom linked to the retrieval-owned book citation; model
reflection is deliberately excluded from that book evidence. Qwen segments each
language in a separate bounded job. A result is accepted only when its ordered
parts reconstruct the reviewed sentence character-for-character; accepted
parts, evidence links, model revision, and superseded analyses remain reusable
knowledge rather than presentation-only markup.

### Passage-to-provenance proof

The [PocketPolyglot passage example](examples/artifacts/pocketpolyglot-passage-graph.json)
turns one project-authored aligned passage into a small, hand-reviewed concept
graph. Every relation resolves to the exact passage unit, excerpt, and pinned
source-file hash through LKT's production knowledge APIs. Rebuild it or verify
that the committed artifact is current:

```bash
python examples/pocketpolyglot_passage_graph.py
python examples/pocketpolyglot_passage_graph.py --check
```

### Read-only Markdown vault proof

The [Markdown vault example](examples/artifacts/markdown-vault-index.json) keeps
two project-owned multilingual notes as the canonical files and builds a local,
disposable SQLite FTS index beside them. Every result returns the relative file,
heading, exact line range and excerpt, and source SHA-256. Only explicit
`[[wikilinks]]` become edges. Hidden folders, `.obsidian`, generated folders,
and symlinks are excluded, and a failed rebuild leaves the previous index in
place.

This is a deterministic lexical-search and provenance proof. It is not native
Obsidian integration, semantic/vector search, automatic concept discovery,
write-back, whole-vault question answering, or a customer result. Rebuild or
verify the project-owned artifact:

```bash
python examples/markdown_vault_index.py
python examples/markdown_vault_index.py --check
```

### Scripted bilingual meeting proof

The [bilingual meeting example](examples/artifacts/scripted-bilingual-meeting-knowledge.json)
maps ten individually timestamped English and Mandarin utterances to ten typed,
manually reviewed knowledge units. Each unit retains its speaker, timestamp,
exact transcript character span, source-file hash, and evidence-backed graph
relation. Its review ledger includes one correction whose earlier version is
kept as superseded through the real `KnowledgeStore` artifact lifecycle.
The same artifact has an
[interactive browser proof](https://lazying.art/meeting-intelligence/) for
following a unit back to its exact source words.

The transcript and timing are project-owned scripted fixtures. This is not an
ASR, diarization, extraction, or translation accuracy benchmark, and it is not
a customer deployment or customer result. Rebuild or verify the portable JSON:

```bash
python examples/scripted_bilingual_meeting_knowledge.py
python examples/scripted_bilingual_meeting_knowledge.py --check
```

### Read-only MCP bridge

LKT also has an optional, standalone MCP 2.x adapter for deterministic access
to accepted knowledge in `knowledge.sqlite3`. It exposes two read-only tools
(`query_private_knowledge` and `trace_private_claim`) plus one collection-status
resource. The adapter opens SQLite in read-only/query-only mode, never invokes
Qwen, and does not expose ingestion, review, archive, or other write operations.

Install the optional dependency and start either stdio or loopback-only
Streamable HTTP:

```bash
python -m pip install -e '.[mcp]'
lkt-mcp --transport stdio
lkt-mcp --transport streamable-http
```

The HTTP default is `http://127.0.0.1:8091/mcp`. This first bridge has no
application authentication and therefore refuses non-loopback bind addresses.
An MCP client running elsewhere can still cause private queries, matched text,
source excerpts, opaque collection/source IDs, safe relative locators, and
validated source hashes to leave the device through whatever authenticated
relay or tunnel you configure. Raw corpus/source-entry identifiers and unsafe
locators are withheld. LKT does not currently ship or claim Amazon Alexa/Alexa+
integration. See the [MCP boundary and usage guide](docs/mcp.md) before
connecting any remote client.

Reviewing another MCP server? [Inspect the executed LKT sample](https://lazying.art/mcp-boundary-review/sample-report/?utm_source=github&utm_medium=readme&utm_campaign=mcp_boundary_review&utm_content=lkt_readme_sample) or [start with a metadata-only fit check](https://lazying.art/mcp-boundary-review/fit-check/?utm_source=github&utm_medium=readme&utm_campaign=mcp_boundary_review&utm_content=lkt_readme_fit); the fixed pre-deployment review is USD 500.

Preparation uses small dependency-aware jobs: retrieve evidence, prepare one
meaning, split components, recursively expand each origin branch, prepare each
language/pronunciation independently, validate, then compose. Successful stages
are checkpointed immediately; one weak language or branch can be retried without
discarding the rest.

The installed low-priority worker grows all six visible decks as balanced
rounds. Question and Answer draw from their own reviewed books; Word Card and
Word Origin share one bounded atomic word investigation; Root and Affix each
draw independently from their own polished dictionary and use the other
morphology book plus bounded Word Origins matches as relevant companion RAG. It
always chooses the least-populated visible mode, so no fast path can run far
ahead of another.
During catch-up it pauses new Question/Answer draws and keeps at most one
unfinished autonomous lexical subject in flight. The balance check runs at a
bounded interval even while optional enrichment remains queued; lexical jobs
are claimed before that book grammar enrichment.

Each unseen source still passes through its normal local-Qwen, RAG, and
publication gates. Stable source and term identities prevent repeats across
restarts. Atomic word analysis may derive a Root/Affix view when the word
genuinely contains one, but independent Root/Affix book walks guarantee that
those products grow even when a selected word has no productive affix. No
component is invented merely to balance the tabs.

Root/Affix preparation splits expensive work into two resumable local calls:
graph/history first, then a small multilingual presentation. The graph has a
larger 1,200-token ceiling (1,400 for one fresh repair), while the language call
uses 512 tokens (640 for repair). A truncated JSON response is never recursively
fed back into Qwen. Each validated stage is saved with its model and exact
evidence fingerprint, so a later-stage failure does not waste the graph.

The bare browser starts with Question, then continues through Answer → Word
Card → Word Origin → Root → Affix after each card completes every inner slide.
Display settings may select any one mode or any subset while preserving that
canonical order; all six are selected by default. Saved cards are shuffled
within each selected mode by default, with a stable newest-to-oldest option.
Each mode owns an independent accepted-only shuffled pass, so crossing tabs does
not collapse their collections or repeat the same card on every visit. Newly
accepted cards are placed first in that mode's remaining pass. An explicit tab
or `?mode=` URL stays mode-local, and pointer, touch, or keyboard activity
restarts the current card's full dwell before ambient motion can resume.

This ownership boundary is deliberate: reviewed book sentences, translations,
and citations come from the local corpus records and are never rewritten by the
model; new explanatory or lexical data is produced by the configured local
model, not hand-entered into SQLite. A bad draft stays outside the visible deck.
Dictionary candidates and deterministic pronunciation/ruby are likewise local
retrieval/tool output rather than hand-authored card data. FreeDict supplies an
exact English-Arabic correction gate when OMW has no Arabic lemma for the chosen
sense; Qwen must copy one retrieved candidate and the system attaches that
candidate's evidence ID after validation. The pinned full JMdict release checks
Japanese forms and readings locally: an exact reading costs no model call, a
unique correction is deterministic, and only a genuinely ambiguous written
form receives one small Qwen selection constrained to the retrieved readings.
`/api/health` treats both compact correction indexes as required sources and
reports their readiness, versions, hashes, and entry counts.
Autonomous generation pauses during current Raspberry Pi undervoltage,
throttling, or high temperature and resumes after the condition clears. The web
client loads the complete selected mode (up to 1,000 accepted cards), keeps the
newest first, and shuffles every other card once per carousel pass. It polls
accepted cards without interrupting the current display and inserts a newly
published result next. The compact status and `/api/health` report both finite
book coverage and lexical planned/accepted progress without scheduling work.
Interactive word requests remain immediate and reuse the same persisted atoms
as autonomous preparation.

The acquired-knowledge footer renders a moving window of at most 18 card dots;
arrow navigation and the exact `current / total` counter still cover the full
unbounded saved deck. Question/Answer language dots belong only to the current
card and are replaced when that card changes.

```text
 Word Origin ──► best Word Origins entry ─────┐
   Word Card ──► multi-entry Word Origins ────┤
 Book Answer ──► reproducible answer draw ────┼──► independent prompts
Book Question ─► question search / draw ──────┘              │
                                                              ▼
                                                  Qwen3-8B / 4B on llama.cpp
                                                       │
                                      ┌────────────────┴───────────────┐
                                      ▼                                ▼
                              versioned card JSON            deterministic citations
                                      │
                            ┌─────────┼─────────┐
                            ▼         ▼         ▼
                          Web GUI   E-ink     Audio
                          (ready)  (adapter)  (adapter)
```

## Grounding rule

The language model writes explanations and missing language aids, but it never
writes the citation list. LKT attaches entry IDs, excerpts, sections, page
numbers, digital locators, and reviewed card-book translations directly from
retrieval records. Word Origin may add reliable linguistic context, but every
graph node records whether it came from the book anchor or model knowledge. If
the configured book has no evidence, the app does not generate a card.

## Repository map

| Path | Responsibility |
| --- | --- |
| `lkt/corpus.py` | Word Origins ingestion, atomic SQLite index, exact + FTS retrieval |
| `lkt/morphology.py` | Root/Affix polished-JSONL ingestion, provenance, exact + FTS retrieval |
| `lkt/card_books.py` | Multilingual Answer/Question ingestion, search, and deterministic draws |
| `lkt/deck.py` | Alternating one-at-a-time book and lexical preparation |
| `lkt/device.py` | Pi power/thermal readiness gate for background inference |
| `lkt/retrieval.py` | Independent Word Origin, Word Card, Answer, and Question RAG policies |
| `lkt/llm.py` | Small llama.cpp adapter and one strict prompt per experience |
| `lkt/service.py` | Card composition and normalization |
| `lkt/pronunciation.py` | Deterministic pinyin/ruby and versioned offline IPA |
| `lkt/store.py` | Versioned cards, preparation artifacts, revisions, archive, and chat ledger |
| `lkt/knowledge.py` | Atomic established knowledge, evidence, jobs, revisions, and inquiry lineage |
| `lkt/mcp_query.py` | Bounded, deterministic, read-only SQLite knowledge and provenance queries |
| `lkt/mcp_server.py` | Optional stdio and loopback Streamable-HTTP MCP adapter |
| `lkt/preparation.py` | Dependency-aware divide-and-conquer word/content planning |
| `lkt/atomic.py` | Bounded atomic preparation and deterministic card assembly |
| `lkt/lexicon.py` | Compact multilingual WordNet correction evidence |
| `lkt/freedict.py` | Exact FreeDict English-Arabic ingestion and correction retrieval |
| `lkt/jmdict.py` | Full JMdict exact-form reading index and provenance |
| `lkt/markdown.py` | Read-only Markdown scan, atomic disposable FTS index, wikilinks, and exact source provenance |
| `lkt/web.py` | Dependency-free HTTP API and GUI server |
| `lkt/outputs.py` | Stable web/e-ink/audio output boundary |
| `lkt/static/` | Desktop-class GUI, responsive enough for later kiosk use |
| `scripts/` | Reproducible Pi runtime, install, update, and smoke-test tools |
| `systemd/` | Hardened model and application services |
| `docs/lineage.md` | Exact legacy-project and corpus provenance |
| `docs/product-brief.md` | Durable owner requirements and acceptance criteria |
| `docs/knowledge-architecture.md` | Atomic SQLite, graph projection, and staged preparation contract |
| `docs/huggingface-dataset.md` | Sanitized lexical graph artifact and private-first Hub release procedure |
| `docs/mcp.md` | MCP tools, transports, privacy boundary, and deployment limits |
| `docs/owner-request-log.md` | Chronological, privacy-redacted owner direction |
| `docs/voice-hardware.md` | Supported microphone choice and staged audio tests |
| `docs/mode-roadmap.md` | Extension plan for future suffix, affix, and root books |

## Local development

Install the small pinned pronunciation dependency, then run the suite:

```powershell
cd C:\Users\Administrator\Projects\LocalKnowledge
python -m pip install -e .
python -m unittest discover -s tests -v
python -m compileall -q lkt tests
```

Build a local index from the structured book export:

```powershell
$env:LKT_DATA_DIR="$PWD\var"
python -m lkt.cli ingest "C:\path\to\word-origins-pdf2tex\json\entries.jsonl"
python -m lkt.cli ingest-card-book answer "C:\path\to\book-of-answers\json\multilingual-items.jsonl"
python -m lkt.cli ingest-card-book question "C:\path\to\book-of-questions\json\multilingual-items.jsonl"
python -m lkt.cli ingest-morphology root "C:\path\to\root-dictionary\output\json\entries-editorial.jsonl"
python -m lkt.cli ingest-morphology affix "C:\path\to\affix-dictionary\output\json\entries-editorial.jsonl"
python -m lkt.cli ingest-freedict "C:\path\to\eng-ara.tei"
python -m lkt.cli ingest-jmdict "C:\path\to\jmdict-eng-3.6.2.json" --release "3.6.2+20260824122934"
python -m lkt.cli audit-japanese-readings
python -m lkt.cli search abacus
python -m lkt.cli search technology --corpus question
python -m lkt.cli ingest-markdown "C:\path\to\canonical-markdown-vault"
python -m lkt.cli search-markdown "source provenance"
python -m lkt.cli knowledge-status
python -m lkt.cli sync-card-knowledge
python -m lkt.cli plan-word inspection --display-languages en ja zh fr ar
python -m lkt.cli plan-translation inspection ar --prompt-version atomic-v2
python -m lkt.cli work-atomic --limit 1
python -m lkt.cli seed-deck --modes answer question
python -m lkt.cli seed-lexical --seed first-pass
```

With a llama.cpp server listening on port 8081:

```powershell
python -m lkt.cli generate abacus --mode word
python -m lkt.cli generate "Should I begin?" --mode answer
python -m lkt.cli generate technology --mode question
python -m lkt.cli generate inspection --mode root
python -m lkt.cli generate abnormal --mode affix
python -m lkt.cli serve
```

Open <http://127.0.0.1:8090>.

## Raspberry Pi 5 layout

```text
/home/lachlan/LocalKnowledgeTerminal/
├── source/      # this Git repository; updated with fetch + fast-forward pull
├── runtime/     # pinned llama.cpp plus optional knowledge Python environment
├── models/      # Qwen GGUF (not committed)
├── data/        # corpus index and saved cards (not committed)
└── logs/        # bootstrap logs (not committed)
```

Pinned runtime artifacts:

| Artifact | Revision | Integrity |
| --- | --- | --- |
| llama.cpp | `v0.3.0` / `c1d0e7a004015f23bc0233470b747b596f29b264` | Commit-pinned source archive |
| Qwen3-4B-GGUF | `bc640142c66e1fdd12af0bd68f40445458f3869b` | Q4_K_M SHA-256 `7485fe6f…534fdf5` |
| Model file | `Qwen3-4B-Q4_K_M.gguf` | 2,497,280,256 bytes |

The Pi service exposes one inference slot (`--parallel 1`). Card composition and
Model Lab requests are therefore handled sequentially, keeping memory use and
latency predictable instead of making four CPU cores compete across jobs.

Qwen3-8B is proven usable as an optional quality-first preparation model. On the
deployed Pi it produced a 120-token multilingual probe at 1.78 tokens/s with
about 6.28 GiB RSS, 1.85 GiB system memory still available, and no current
thermal throttling. Qwen3-4B is the responsive offline default. Model selection
is explicit and reversible:

```bash
tmux new-session -d -s lkt-8b-download \
  './scripts/download_qwen3_8b.sh > ../logs/qwen3-8b-download.log 2>&1'
sudo ./scripts/select_model.sh status
sudo ./scripts/select_model.sh 8b
sudo ./scripts/select_model.sh 4b
sudo ./scripts/benchmark_models.sh
```

Only one model is loaded at a time. The default 4B profile uses a 3,072-token
context; the optional 8B profile uses a 2,048-token context and smaller batch to
protect the 8 GB memory boundary. If its server does not become healthy,
`select_model.sh 8b` restores the 4B profile automatically.
The downloader resumes a partial transfer, verifies the official SHA-256, and
only then atomically exposes the final GGUF.
The benchmark activates one model at a time, runs the same bounded multilingual
quality/speed probe, records wall time, llama.cpp token rate, and process memory,
then restores the model that was active before the benchmark.

Install the compact optional knowledge runtime:

```bash
./scripts/install_knowledge_runtime.sh
```

This installs eSpeak NG for local IPA and pins Wn 1.1.1 in an isolated
environment, then installs only the OMW 2.0 English, Japanese, Mandarin Chinese,
French, and Arabic lexicons. It also verifies the pinned full JMdict archive,
builds the exact-form reading index, and removes the raw download.
Full Wiktionary dumps are intentionally excluded. IPA extraction uses quiet text
mode and does not enable speech output.

On the Pi:

```bash
./scripts/bootstrap_runtime.sh
sudo ./scripts/install_pi.sh \
  /path/to/entries.jsonl \
  /path/to/answers/multilingual-items.jsonl \
  /path/to/questions/multilingual-items.jsonl \
  /path/to/root/entries-editorial.jsonl \
  /path/to/affix/entries-editorial.jsonl
./scripts/smoke_test.sh
```

For later Windows → GitHub → Pi development:

```bash
cd /home/lachlan/LocalKnowledgeTerminal/source
./scripts/update_pi_tmux.sh
tmux attach -t lkt-update
```

The tmux wrapper keeps deployment alive across SSH or browser transitions and
writes `~/LocalKnowledgeTerminal/logs/update-pi.log`. The underlying idempotent
`scripts/install_services.sh` installs all three systemd units, enables them for
boot, starts them in model → web → worker order, verifies both health endpoints,
and installs the graphical autostart entry. `scripts/update_pi.sh` runs the full
test gate before invoking that service installer with `--restart`.

Then open `http://127.0.0.1:8090` in the Pi's VNC desktop, or
`http://<pi-lan-address>:8090` from the trusted local network.

The installer also places `desktop/lkt-kiosk.desktop` in the Pi user's XDG
autostart directory and installs `scripts/open_kiosk.sh` as
`/usr/local/bin/lkt-open-kiosk`. On the next graphical login the launcher waits
for the local health endpoint and opens exactly
one dedicated Chromium profile at `http://127.0.0.1:8090/?display`. Running the
launcher again is harmless: it detects that profile and does not open another
window. Chromium starts as a normal fullscreen app rather than a locked kiosk,
so **Esc** leaves fullscreen and returns to the controllable Pi desktop. Explicit
mode URLs remain available for deliberate VNC use.

## Data and copyright

The book PDFs, extracted corpora, model weights, generated indexes, and saved
cards are deliberately excluded from Git. Provide a legally obtained local
JSONL export during installation. LKT records each SHA-256 in its SQLite index
so a generated card can be traced to the exact corpus build. See
[`docs/corpora.md`](docs/corpora.md) for the verified reference set.

## Lineage

LKT is a clean, local-first successor informed by
[`WordsCardEink`](https://github.com/lachlanchen/WordsCardEink) and
[`WordOrigins`](https://github.com/lachlanchen/WordOrigins). It does not import
their monolithic runtime or hardware dependencies. See
[`docs/lineage.md`](docs/lineage.md) for pinned commits and retained ideas.

## Support

<!-- support:start -->
[![GitHub Sponsors](https://img.shields.io/badge/GitHub-Sponsors-EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://github.com/sponsors/lachlanchen)
[![LazyingArt Support](https://img.shields.io/badge/LazyingArt-Support-0EA5E9?style=for-the-badge)](https://chat.lazying.art/donate)
[![PayPal Support](https://img.shields.io/badge/PayPal-Support-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/RongzhouChen)
[![Stripe Support](https://img.shields.io/badge/Stripe-Support-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://buy.stripe.com/aFadR8gIaflgfQV6T4fw400)
<!-- support:end -->

## Citation

If LKT supports your work, cite it with GitHub's **Cite this repository** menu,
which reads [`CITATION.cff`](CITATION.cff), or use:

```bibtex
@software{chen_local_knowledge_terminal_2026,
  author = {Chen, Lachlan},
  title = {Local Knowledge Terminal},
  year = {2026},
  version = {0.1.0},
  url = {https://github.com/lachlanchen/LocalKnowledgeTerminal}
}
```

<!-- lexicon-atlas-introduction -->
## English word knowledge graph: Lexicon Atlas

LKT's lexical knowledge is a connected graph, not only a collection of word cards.
Words connect to roots, prefixes, suffixes, historical forms, pronunciations,
senses, and multilingual meanings. Local language-model inference and retrieval
from books and dictionaries prepare this knowledge upstream.

[![Lexicon Atlas: the English word knowledge graph in 3D](https://raw.githubusercontent.com/lachlanchen/LexiconAtlas/main/docs/images/atlas-desktop.png)](https://github.com/lachlanchen/LexiconAtlas)

**[Explore the standalone Lexicon Atlas repository](https://github.com/lachlanchen/LexiconAtlas)**
| **[Download the graph database](https://github.com/lachlanchen/LexiconAtlas/releases/latest)**
| **[Dataset schema and limitations](https://github.com/lachlanchen/LexiconAtlas/blob/main/docs/DATASET.md)**

Lexicon Atlas is a local-first, read-only 3D interface built with Three.js and a D3
force layout. Search the network, filter languages and node types, follow a word's
neighborhood, and inspect stored relationships and source references. It is an
independent app; LKT retains ingestion, local-LLM enrichment, repair, and cards.

The public SQLite release contains lexical graph records, not the original books
or the operational database. Book excerpts, prompts, inquiry history, worker
state, and arbitrary payloads are omitted. Coverage and correctness remain uneven;
a released snapshot does not update itself or guarantee every etymology is correct.
Follow the standalone README to run on Windows, Linux, or macOS at
`http://127.0.0.1:8091/`.

For LKT’s [bundled snapshot explorer](graph-explorer/README.md#interface-languages),
open [简体中文](http://127.0.0.1:8091/?lang=zh-Hans) or
[繁體中文](http://127.0.0.1:8091/?lang=zh-Hant). Its header switches among
11 interface languages without changing the graph data or your selection.

---
description: Create an Intelligent Memory System (IMS) for any topic domain, optimized for Neo4j knowledge graph and Supabase RAG retrieval
---

# IMS Creation Workflow

> **Template**: I want to build an IMS for **[TOPIC]** designed for knowledge graph and RAG system retrieval (Neo4j/Supabase).

This workflow creates a complete IMS databank within hours using parallel batch document writers.

---

## Phase 1: Topic Analysis & Research (30-60 min)

### Step 1.1: Define the Domain Scope

Ask the user:
```
What is the topic/domain you want to build an IMS for?

Examples:
- Astrology
- Traditional Chinese Medicine
- Stoic Philosophy
- Machine Learning
- Jungian Psychology
- Ayurveda
```

### Step 1.2: Analyze Core Concepts

Research the topic to identify:

1. **Foundational Concepts** (What every beginner needs to know)
2. **Core Framework** (The organizing structure/taxonomy)
3. **Advanced Topics** (Specialized knowledge areas)
4. **Related Domains** (Adjacent topics for cross-referencing)

Use web search and uploaded reference materials to validate concepts.

### Step 1.3: Build Concept Hierarchy

Create a hierarchical concept map:

```
[TOPIC]
├── Foundation/
│   ├── what-is-[topic].md
│   ├── history-of-[topic].md
│   ├── key-principles.md
│   └── terminology.md
├── [Category-1]/
│   ├── [concept-1-1].md
│   ├── [concept-1-2].md
│   └── ...
├── [Category-2]/
│   ├── [concept-2-1].md
│   └── ...
├── [Category-N]/
│   └── ...
├── Mechanics/
│   └── how-[concepts]-interact.md
├── Integration/
│   └── practical-applications.md
├── Disambiguation/
│   └── common-confusions.md
└── Glossary/
    └── quick-reference.md
```

---

## Phase 2: Community Question Research (30 min)

### Step 2.1: Identify Question Tiers

Research forums, Reddit, Quora, Discord, etc. to categorize questions:

| Tier | Question Type | Example |
|------|--------------|---------|
| **Instance-Level** | Specific personal queries | "What does X mean for me?" |
| **System-Level** | How concepts work together | "How does A relate to B?" |
| **Category-Level** | Understanding entire categories | "What is the purpose of C?" |

### Step 2.2: Map Questions to Documents

For each document concept, identify:
- Common questions it should answer
- Keywords users search for
- Misconceptions to address

Save findings as `community-questions-report.md` in the project root.

---

## Phase 3: IMS Document Structure Design (60 min)

### Step 3.1: Define Node Labels

Choose 10-15 primary node labels for Neo4j:

```yaml
node_labels:
  - Foundation      # Core introductory concepts
  - [Category1]     # Domain-specific category
  - [Category2]     # Domain-specific category
  - Mechanics       # How things work/interact
  - Integration     # Real-world applications
  - Disambiguation  # Clarifying confusions
  - Glossary        # Quick reference terms
```

### Step 3.2: Define Relationship Types

Standard relationship types for knowledge graphs:

```yaml
relationship_types:
  # Hierarchical
  - BELONGS_TO        # Child → Parent category
  - CONTAINS          # Parent → Child element
  - PART_OF           # Component → Whole
  
  # Semantic
  - RELATES_TO        # General relationship
  - REQUIRES          # Prerequisite knowledge
  - ENHANCES          # Strengthens/amplifies
  - OPPOSES           # Contrast/opposite
  
  # Functional
  - GOVERNS           # Controls/influences
  - EXPRESSES_THROUGH # Manifests via
  - COMBINES_WITH     # Works together
  
  # Meta
  - ALSO_KNOWN_AS     # Alias relationship
  - CLARIFIES         # Disambiguation link
```

### Step 3.3: Create Document Count Breakdown

Generate master document list:

```
PROJECT: [TOPIC]-ims
TOTAL DOCUMENTS: [N]

Category Breakdown:
├── foundation/          [X docs]
├── [category-1]/        [X docs]
├── [category-2]/        [X docs]
├── ...
├── mechanics/           [X docs]
├── integration/         [X docs]
├── disambiguation/      [X docs]
└── glossary/            [X docs]
```

Save as `ALL_CATEGORY_MODULES.md` in project root.

---

## Phase 4: Reference Document Analysis (30 min)

### Step 4.1: Catalog Primary Sources

For each attached book/document:
1. Extract table of contents
2. Map sections to IMS concepts
3. Note page ranges for each concept

### Step 4.2: Create Reference Mapping

```yaml
references:
  primary:
    - path: "[book-1].md"
      covers:
        - concept-a (pages 1-20)
        - concept-b (pages 21-45)
    - path: "[book-2].md"
      covers:
        - concept-c (full)
  
  secondary:
    - path: "[supplementary-doc].md"
      use_for: "Additional context and validation"
```

### Step 4.3: Assign References to Documents

For each document in the IMS, specify:
- Primary reference(s) - SOURCE OF TRUTH
- Secondary reference(s) - Additional context
- Content focus area

---

## Phase 5: API & Model Configuration

### Step 5.1: Obtain API Key

Ask user:
```
Please provide your OpenAI or OpenRouter API key.

Recommended models:
1. x-ai/grok-4.1-fast (OpenRouter) - Long context window, fast
2. gpt-4o (OpenAI) - High quality, reliable
3. claude-3-5-sonnet (Anthropic) - Great for nuanced content
```

### Step 5.2: Configure Settings

```javascript
const CONFIG = {
  provider: 'openrouter', // or 'openai'
  apiKey: '[USER_API_KEY]',
  model: 'x-ai/grok-4.1-fast',
  reasoning: true,
  webSearch: true,
  maxTokens: 8000,
  temperature: 0.3
};
```

---

## Phase 6: Create Batch Generation Infrastructure

### Step 6.1: Directory Structure

```
[topic]-ims/
├── _scripts/
│   ├── config.js           # API config, paths, shared utilities
│   ├── schemas/            # YAML frontmatter schemas per doc type
│   │   ├── foundation.schema.json
│   │   ├── [category].schema.json
│   │   └── ...
│   ├── templates/          # Content templates per doc type
│   │   └── [category].template.md
│   ├── manifests/          # Document manifests (what to generate)
│   │   ├── batch-01-[category].json
│   │   └── ...
│   ├── batches/            # Generated batch scripts
│   │   ├── batch-01.js
│   │   └── ...
│   ├── logs/               # Execution logs
│   └── run-all-batches.bat # Parallel execution orchestrator
├── foundation/
├── [category-1]/
├── [category-2]/
├── mechanics/
├── integration/
├── disambiguation/
└── glossary/
```

### Step 6.2: Create YAML Schema

Each document follows this frontmatter schema:

```yaml
---
id: "[category].[concept-slug]"
title: "[Human Readable Title]"
aliases: ["alt name 1", "alt name 2"]
node_label: "[Category]"
belongs_to: "concept.[category]"
hierarchy_path: "system.[category].[concept]"
knowledge_tier: "[foundational|core|advanced|specialized]"
practitioner_level: "[beginner|intermediate|advanced]"
content_depth: "[overview|standard|detailed|comprehensive]"
keywords: ["keyword1", "keyword2"]
answers_questions:
  - "Question this doc answers?"
graph_relationships:
  - type: "[RELATIONSHIP_TYPE]"
    target: "[target.id]"
    properties: {}
primary_sources:
  - ref: "[file path]"
    usage: "[what was extracted]"
secondary_sources:
  - ref: "[file path]"
    usage: "[what was extracted]"
last_updated: "YYYY-MM-DD"
---
```

### Step 6.3: Create Batch Scripts

**Constraints per batch:**
- Maximum 50 documents per batch script
- Each batch runs independently
- Rate limiting: 1 second between API calls
- Logs results to JSON for validation

---

## Phase 7: Execute Parallel Generation

### Step 7.1: Run Category Selector

Create `.bat` file for category selection:

```batch
@echo off
echo ========================================
echo [TOPIC] IMS - Category Generator
echo ========================================
echo.
echo Select category to generate:
echo [1] Foundation
echo [2] [Category 1]
echo [3] [Category 2]
echo ...
echo [A] ALL CATEGORIES (parallel)
echo.
set /p choice="Enter choice: "

if "%choice%"=="1" goto foundation
if "%choice%"=="A" goto all
...

:foundation
node _scripts/batches/batch-01.js
goto end

:all
start "Batch 01" cmd /c "node _scripts/batches/batch-01.js > _scripts/logs/batch-01.log 2>&1"
start "Batch 02" cmd /c "node _scripts/batches/batch-02.js > _scripts/logs/batch-02.log 2>&1"
...
goto end

:end
echo Done!
```

### Step 7.2: Monitor Progress

Track completion in logs directory:
- Check for "Batch Complete" markers
- Review failed document list
- Retry failed documents with adjusted prompts

---

## Phase 8: Validation & Indexing

### Step 8.1: Validate Generated Documents

Run validation script:
1. YAML frontmatter passes schema
2. All `graph_relationships` target valid IDs
3. All `primary_sources` paths exist
4. No duplicate document IDs
5. Word counts within 200-400 range
6. Proper section headers exist

### Step 8.2: Build Neo4j Index

Generate Cypher import script:
```cypher
// Create nodes from frontmatter
LOAD CSV WITH HEADERS FROM 'file:///documents.csv' AS row
CREATE (n:Document {
  id: row.id,
  title: row.title,
  node_label: row.node_label,
  hierarchy_path: row.hierarchy_path,
  knowledge_tier: row.knowledge_tier
});

// Create relationships
LOAD CSV WITH HEADERS FROM 'file:///relationships.csv' AS row
MATCH (a:Document {id: row.source_id})
MATCH (b:Document {id: row.target_id})
CALL apoc.create.relationship(a, row.rel_type, {}, b) YIELD rel
RETURN count(rel);
```

### Step 8.3: Build Supabase pgvector Index

Process documents for embedding:
1. Parse markdown content
2. Chunk by section headers
3. Generate embeddings via OpenAI
4. Store in Supabase with metadata

---

## Constraints Checklist

- [ ] Each doc 200-400 words with YAML frontmatter
- [ ] Avoid combination-concepts (let AI weave semantically)
- [ ] Modular architecture for future additions
- [ ] Parallel execution per category
- [ ] Max 50 docs per batch script
- [ ] Category selector .bat file created

---

## Output Artifacts

After completing this workflow, you will have:

1. **Handoff Documentation** - Complete project specification
2. **AI Prompts** - System and user prompts for document generation
3. **Batch Scripts** - Node.js scripts for parallel execution
4. **Category Selector** - Interactive .bat file
5. **Validation Tools** - Schema validation and indexing scripts

---

## Template Instantiation Example

```
TOPIC: Jungian Psychology

Categories:
├── foundation/           # What is Jungian Psychology
├── archetypes/          # Shadow, Anima, Animus, Self, etc.
├── complexes/           # Mother, Father, Inferiority, etc.
├── functions/           # Thinking, Feeling, Sensing, Intuition
├── attitudes/           # Introversion, Extraversion
├── individuation/       # The process of becoming whole
├── dreams/              # Dream analysis methods
├── symbols/             # Universal symbol meanings
├── mechanics/           # How concepts interact
├── integration/         # Therapeutic applications
├── disambiguation/      # Freud vs Jung, common confusions
└── glossary/            # Quick reference

Est. Documents: ~400
Est. Generation Time: 2-3 hours with 20 parallel agents
```

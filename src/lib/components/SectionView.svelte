<script>
  import { sectionById } from '../data/sections.js';
  import { articlesBySection } from '../data/articles.js';

  let { sectionId, onNavigate } = $props();

  const section = $derived(sectionById(sectionId));
  const articles = $derived(articlesBySection(sectionId));
</script>

{#if section}
  <section class="hero" style="--accent: {section.color}">
    <div class="hero-blob"></div>
    <div class="container">
      <button class="back" onclick={() => onNavigate('home')}>← All sections</button>
      <div class="hero-emoji">{section.emoji}</div>
      <h1>{section.name}</h1>
      <p class="tag">{section.tagline}</p>
      <p class="desc">{section.description}</p>
      <div class="count">
        <span class="dot"></span>
        {articles.length} essays in this section
      </div>
    </div>
  </section>

  <section class="list">
    <div class="container">
      <div class="articles">
        {#each articles as article, i}
          <button
            class="row"
            style="animation-delay: {i * 0.08}s"
            onclick={() => onNavigate('article', { articleId: article.id })}
          >
            <div class="num">{String(i + 1).padStart(2, '0')}</div>
            <div class="col-main">
              <h3>{article.title}</h3>
              <p>{article.subtitle}</p>
              <div class="meta">
                <span>{article.author}</span>
                <span class="sep">·</span>
                <span>{article.readTime} min read</span>
                <span class="sep">·</span>
                <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
            <div class="arrow">→</div>
          </button>
        {/each}
      </div>
    </div>
  </section>
{/if}

<style>
  .hero {
    position: relative;
    padding: 60px 0 80px;
    overflow: hidden;
  }

  .hero-blob {
    position: absolute;
    width: 700px;
    height: 700px;
    border-radius: 50%;
    background: var(--accent);
    filter: blur(80px);
    opacity: 0.35;
    top: -300px;
    right: -200px;
    animation: float-slow 18s ease-in-out infinite;
    pointer-events: none;
  }

  .back {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink-soft);
    margin-bottom: 32px;
    transition: color 0.2s ease;
  }
  .back:hover { color: var(--ink); }

  .hero-emoji {
    font-size: 80px;
    margin-bottom: 16px;
    display: inline-block;
    animation: float-medium 6s ease-in-out infinite;
  }

  h1 {
    font-size: clamp(56px, 9vw, 120px);
    line-height: 0.95;
    margin-bottom: 24px;
    color: var(--accent);
    background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 60%, var(--ink)));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .tag {
    font-family: var(--font-display);
    font-size: clamp(22px, 3vw, 32px);
    font-style: italic;
    font-weight: 400;
    color: var(--ink);
    max-width: 28ch;
    margin-bottom: 24px;
  }

  .desc {
    font-size: 18px;
    color: var(--ink-soft);
    max-width: 56ch;
    margin-bottom: 40px;
  }

  .count {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--ink-faint);
  }

  .count .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }

  .list { padding: 40px 0 100px; }

  .articles {
    display: flex;
    flex-direction: column;
    gap: 0;
    border-top: 1px solid var(--line);
  }

  .row {
    display: grid;
    grid-template-columns: 80px 1fr 40px;
    gap: 24px;
    align-items: center;
    padding: 32px 0;
    border-bottom: 1px solid var(--line);
    text-align: left;
    transition: all 0.3s ease;
    animation: fade-up 0.5s ease both;
    position: relative;
  }

  .row::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--accent);
    opacity: 0;
    border-radius: var(--radius-md);
    transition: opacity 0.3s ease;
    z-index: -1;
    margin: 0 -16px;
  }

  .row:hover { padding-left: 16px; padding-right: 16px; }
  .row:hover::before { opacity: 0.04; }

  .num {
    font-family: var(--font-display);
    font-size: 36px;
    font-weight: 800;
    color: var(--accent);
    opacity: 0.35;
    transition: opacity 0.3s ease;
  }

  .row:hover .num { opacity: 1; }

  .col-main h3 {
    font-size: clamp(22px, 2.5vw, 32px);
    margin-bottom: 8px;
    transition: color 0.3s ease;
  }

  .row:hover h3 { color: var(--accent); }

  .col-main p {
    font-size: 16px;
    color: var(--ink-soft);
    margin-bottom: 12px;
    line-height: 1.5;
  }

  .meta {
    font-size: 13px;
    color: var(--ink-faint);
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sep { opacity: 0.5; }

  .arrow {
    font-size: 24px;
    color: var(--accent);
    opacity: 0.5;
    transition: all 0.3s ease;
  }

  .row:hover .arrow { opacity: 1; transform: translateX(6px); }

  @media (max-width: 720px) {
    .row { grid-template-columns: 50px 1fr 30px; gap: 16px; padding: 24px 0; }
    .num { font-size: 24px; }
    .arrow { font-size: 20px; }
  }
</style>

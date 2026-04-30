<script>
  import { featuredArticles } from '../data/articles.js';
  import { sectionById } from '../data/sections.js';
  let { onNavigate } = $props();

  const featured = featuredArticles();
</script>

<section class="featured">
  <div class="container">
    <header class="head">
      <div class="eyebrow"><span class="line"></span>This week's reading</div>
      <h2>Featured essays.</h2>
    </header>

    <div class="grid">
      {#each featured as article, i}
        {@const section = sectionById(article.sectionId)}
        <button
          class="card {i === 0 ? 'card-large' : ''}"
          style="--accent: {section.color}"
          onclick={() => onNavigate('article', { articleId: article.id })}
        >
          <div class="art" style="background: {section.color}">
            <div class="art-pattern"></div>
            <div class="art-emoji">{section.emoji}</div>
          </div>
          <div class="body">
            <div class="badge" style="color: {section.color}">{section.name}</div>
            <h3>{article.title}</h3>
            <p>{article.subtitle}</p>
            <div class="meta">
              <span>{article.author}</span>
              <span class="dot">·</span>
              <span>{article.readTime} min read</span>
            </div>
          </div>
        </button>
      {/each}
    </div>
  </div>
</section>

<style>
  .featured {
    padding: 80px 0;
    background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.5), transparent);
  }

  .head { margin-bottom: 48px; }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    font-weight: 600;
    color: var(--ink-faint);
    margin-bottom: 16px;
  }

  .line {
    display: inline-block;
    width: 32px;
    height: 2px;
    background: var(--ink);
  }

  h2 {
    font-size: clamp(36px, 5vw, 64px);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .card-large {
    grid-column: 1 / span 2;
    grid-row: 1 / span 2;
  }

  .card {
    text-align: left;
    background: white;
    border-radius: var(--radius-lg);
    overflow: hidden;
    border: 1px solid var(--line);
    transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    display: flex;
    flex-direction: column;
  }

  .card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-pop);
    border-color: var(--accent);
  }

  .art {
    aspect-ratio: 16 / 9;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card-large .art { aspect-ratio: 16 / 10; }

  .art-pattern {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 20% 30%, rgba(255,255,255,0.4), transparent 40%),
      radial-gradient(circle at 80% 70%, rgba(0,0,0,0.15), transparent 40%);
  }

  .art-emoji {
    font-size: 80px;
    z-index: 1;
    transition: transform 0.4s ease;
    filter: drop-shadow(0 8px 24px rgba(0,0,0,0.2));
  }

  .card-large .art-emoji { font-size: 120px; }

  .card:hover .art-emoji { transform: scale(1.15) rotate(-8deg); }

  .body {
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1;
  }

  .card-large .body { padding: 36px; gap: 16px; }

  .badge {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
  }

  h3 {
    font-size: 22px;
    line-height: 1.15;
  }

  .card-large h3 { font-size: 36px; }

  .body p {
    color: var(--ink-soft);
    font-size: 15px;
    line-height: 1.55;
  }

  .card-large .body p { font-size: 17px; }

  .meta {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: auto;
    padding-top: 12px;
    color: var(--ink-faint);
    font-size: 13px;
    font-weight: 500;
  }

  @media (max-width: 980px) {
    .grid { grid-template-columns: 1fr 1fr; }
    .card-large { grid-column: 1 / -1; grid-row: auto; }
  }

  @media (max-width: 600px) {
    .grid { grid-template-columns: 1fr; }
    .card-large { grid-column: auto; }
  }
</style>

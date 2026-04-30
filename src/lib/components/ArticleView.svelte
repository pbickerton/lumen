<script>
  import { articleById, articlesBySection } from '../data/articles.js';
  import { sectionById } from '../data/sections.js';

  let { articleId, onNavigate } = $props();

  const article = $derived(articleById(articleId));
  const section = $derived(article ? sectionById(article.sectionId) : null);
  const related = $derived(
    article
      ? articlesBySection(article.sectionId).filter((a) => a.id !== article.id).slice(0, 2)
      : []
  );
</script>

{#if article && section}
  <article class="page" style="--accent: {section.color}">
    <div class="hero">
      <div class="container">
        <button class="back" onclick={() => onNavigate('section', { sectionId: section.id })}>
          ← {section.name}
        </button>

        <div class="kicker">
          <span class="badge" style="background: {section.color}">
            {section.emoji} {section.name}
          </span>
          <span class="meta-line">
            {article.readTime} min read · {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        <h1>{article.title}</h1>
        <p class="subtitle">{article.subtitle}</p>

        <div class="byline">
          <div class="avatar" style="background: {section.color}">
            {article.author.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <div>
            <div class="name">{article.author}</div>
            <div class="role">Contributor</div>
          </div>
        </div>
      </div>
    </div>

    <div class="container body">
      {#each article.body as paragraph, i}
        <p class="para fade-up" style="animation-delay: {i * 0.05}s">
          {#if i === 0}
            <span class="dropcap">{paragraph[0]}</span>{paragraph.slice(1)}
          {:else}
            {paragraph}
          {/if}
        </p>
      {/each}

      <div class="rule"></div>

      <div class="cta-card" style="background: {section.color}">
        <div class="cta-emoji">{section.emoji}</div>
        <h3>Keep reading {section.name.toLowerCase()}.</h3>
        <p>{section.description}</p>
        <button class="btn btn-ghost light" onclick={() => onNavigate('section', { sectionId: section.id })}>
          Browse all {articlesBySection(section.id).length} articles →
        </button>
      </div>

      {#if related.length > 0}
        <section class="related">
          <h4>Continue reading</h4>
          <div class="related-grid">
            {#each related as r}
              <button class="related-card" onclick={() => onNavigate('article', { articleId: r.id })}>
                <div class="r-badge" style="color: {section.color}">{section.name}</div>
                <h5>{r.title}</h5>
                <p>{r.subtitle}</p>
                <div class="r-meta">{r.readTime} min · {r.author}</div>
              </button>
            {/each}
          </div>
        </section>
      {/if}
    </div>
  </article>
{/if}

<style>
  .hero {
    position: relative;
    padding: 60px 0 60px;
    background: linear-gradient(180deg, color-mix(in srgb, var(--accent) 12%, transparent), transparent);
  }

  .back {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink-soft);
    margin-bottom: 32px;
  }

  .kicker {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
    flex-wrap: wrap;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    border-radius: 999px;
    color: white;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .meta-line {
    font-size: 14px;
    color: var(--ink-faint);
    font-weight: 500;
  }

  h1 {
    font-size: clamp(40px, 6vw, 80px);
    line-height: 1;
    margin-bottom: 24px;
    max-width: 22ch;
  }

  .subtitle {
    font-family: var(--font-display);
    font-size: clamp(20px, 2.5vw, 28px);
    font-style: italic;
    font-weight: 400;
    color: var(--ink-soft);
    line-height: 1.4;
    max-width: 50ch;
    margin-bottom: 40px;
  }

  .byline {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 0.04em;
  }

  .name { font-weight: 600; font-size: 15px; }
  .role { font-size: 13px; color: var(--ink-faint); }

  .body {
    max-width: 720px;
    padding-top: 48px;
    padding-bottom: 80px;
  }

  .para {
    font-family: 'Fraunces', Georgia, serif;
    font-size: clamp(18px, 1.5vw, 22px);
    line-height: 1.65;
    color: var(--ink);
    margin-bottom: 28px;
    font-weight: 400;
  }

  .dropcap {
    float: left;
    font-family: var(--font-display);
    font-size: 5.5em;
    line-height: 0.85;
    font-weight: 800;
    margin: 0.05em 0.1em -0.1em 0;
    color: var(--accent);
  }

  .rule {
    height: 1px;
    background: var(--line);
    margin: 64px 0 48px;
  }

  .cta-card {
    border-radius: var(--radius-lg);
    padding: 48px;
    color: white;
    text-align: center;
    margin-bottom: 64px;
    position: relative;
    overflow: hidden;
  }

  .cta-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3), transparent 40%),
      radial-gradient(circle at 80% 80%, rgba(0,0,0,0.15), transparent 40%);
  }

  .cta-card > * { position: relative; }

  .cta-emoji {
    font-size: 56px;
    margin-bottom: 16px;
  }

  .cta-card h3 {
    font-size: 36px;
    color: white;
    margin-bottom: 12px;
  }

  .cta-card p {
    font-family: var(--font-body);
    font-size: 16px;
    opacity: 0.9;
    max-width: 40ch;
    margin: 0 auto 24px;
    line-height: 1.5;
  }

  .btn-ghost.light {
    background: rgba(255, 255, 255, 0.95);
    color: var(--ink);
    border: none;
  }

  .related h4 {
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--ink-faint);
    margin-bottom: 20px;
    font-weight: 700;
    font-family: var(--font-body);
  }

  .related-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .related-card {
    text-align: left;
    background: white;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    padding: 24px;
    transition: all 0.3s ease;
  }

  .related-card:hover {
    border-color: var(--accent);
    transform: translateY(-3px);
    box-shadow: var(--shadow-soft);
  }

  .r-badge {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 12px;
  }

  .related-card h5 {
    font-size: 20px;
    font-family: var(--font-display);
    font-weight: 800;
    line-height: 1.15;
    margin-bottom: 8px;
    color: var(--ink);
  }

  .related-card p {
    font-size: 14px;
    color: var(--ink-soft);
    line-height: 1.5;
    margin-bottom: 12px;
  }

  .r-meta {
    font-size: 12px;
    color: var(--ink-faint);
    font-weight: 500;
  }

  @media (max-width: 720px) {
    .related-grid { grid-template-columns: 1fr; }
    .cta-card { padding: 32px 24px; }
    .cta-card h3 { font-size: 28px; }
  }
</style>

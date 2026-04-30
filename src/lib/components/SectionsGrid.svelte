<script>
  import { sections } from '../data/sections.js';
  import { articlesBySection } from '../data/articles.js';
  let { onNavigate } = $props();
</script>

<section class="sections" id="sections">
  <div class="container">
    <header class="head">
      <div>
        <div class="eyebrow"><span class="line"></span>Eight pillars</div>
        <h2>The architecture of a long, bright life.</h2>
      </div>
      <p class="sub">
        Each pillar is a system you can practice and a body of evidence you can read.
        Pick one and start.
      </p>
    </header>

    <div class="grid">
      {#each sections as section, i}
        <button
          class="card"
          style="--accent: {section.color}; animation-delay: {i * 0.05}s"
          onclick={() => onNavigate('section', { sectionId: section.id })}
        >
          <div class="emoji">{section.emoji}</div>
          <h3>{section.name}</h3>
          <p class="tag">{section.tagline}</p>
          <div class="meta">
            <span>{articlesBySection(section.id).length} articles</span>
            <span class="arr">→</span>
          </div>
        </button>
      {/each}
    </div>
  </div>
</section>

<style>
  .sections {
    padding: 80px 0;
  }

  .head {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    align-items: end;
    margin-bottom: 56px;
  }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    font-weight: 600;
    color: var(--ink-faint);
    margin-bottom: 20px;
  }

  .line {
    display: inline-block;
    width: 32px;
    height: 2px;
    background: var(--ink);
  }

  h2 {
    font-size: clamp(36px, 5vw, 64px);
    max-width: 14ch;
  }

  .sub {
    font-size: 18px;
    color: var(--ink-soft);
    max-width: 42ch;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }

  .card {
    text-align: left;
    background: white;
    border-radius: var(--radius-md);
    padding: 28px;
    border: 1px solid var(--line);
    transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    position: relative;
    overflow: hidden;
    animation: fade-up 0.6s ease both;
  }

  .card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--accent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .card::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  .card > * { position: relative; z-index: 1; }

  .card:hover {
    transform: translateY(-6px);
    box-shadow: var(--shadow-pop);
    border-color: var(--accent);
  }

  .card:hover::after { transform: scaleX(1); }

  .emoji {
    font-size: 36px;
    margin-bottom: 20px;
    display: inline-block;
    transition: transform 0.3s ease;
  }

  .card:hover .emoji { transform: scale(1.15) rotate(-8deg); }

  h3 {
    font-size: 28px;
    margin-bottom: 8px;
  }

  .tag {
    color: var(--ink-soft);
    font-size: 14px;
    line-height: 1.5;
    margin-bottom: 28px;
  }

  .meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 600;
    color: var(--ink-faint);
    padding-top: 16px;
    border-top: 1px solid var(--line);
  }

  .arr {
    color: var(--accent);
    font-size: 18px;
    transition: transform 0.2s ease;
  }
  .card:hover .arr { transform: translateX(4px); }

  @media (max-width: 1080px) {
    .grid { grid-template-columns: repeat(3, 1fr); }
  }
  @media (max-width: 820px) {
    .head { grid-template-columns: 1fr; }
    .grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 560px) {
    .grid { grid-template-columns: 1fr; }
  }
</style>

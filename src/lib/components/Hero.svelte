<script>
  let { onNavigate } = $props();
</script>

<section class="hero">
  <div class="blob b1"></div>
  <div class="blob b2"></div>
  <div class="blob b3"></div>
  <div class="blob b4"></div>

  <div class="container content">
    <div class="eyebrow fade-up">
      <span class="dot"></span>
      The Longevity Almanac · Issue 04
    </div>

    <h1 class="fade-up fade-up-1">
      Live <em>longer</em>.<br />
      Live <span class="grad">brighter</span>.
    </h1>

    <p class="lede fade-up fade-up-2">
      A vibrant guide to the science, art, and practice of adding healthy
      decades to a life — with rigor, with joy, and without the hype.
    </p>

    <div class="actions fade-up fade-up-3">
      <button class="btn btn-primary" onclick={() => onNavigate('section', { sectionId: 'health' })}>
        Start with Health <span class="arrow">→</span>
      </button>
      <button class="btn btn-ghost" onclick={() => document.getElementById('sections')?.scrollIntoView({ behavior: 'smooth' })}>
        Browse all sections
      </button>
    </div>

    <div class="stats fade-up fade-up-4">
      <div class="stat">
        <div class="num">8</div>
        <div class="lab">pillars</div>
      </div>
      <div class="stat">
        <div class="num">24+</div>
        <div class="lab">articles</div>
      </div>
      <div class="stat">
        <div class="num">100</div>
        <div class="lab">year horizon</div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    padding: 80px 0 100px;
    overflow: hidden;
  }

  .content { position: relative; z-index: 2; }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid var(--line);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-soft);
    margin-bottom: 32px;
  }

  .eyebrow .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ff5c6d;
    box-shadow: 0 0 0 4px rgba(255, 92, 109, 0.2);
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 4px rgba(255, 92, 109, 0.2); }
    50% { box-shadow: 0 0 0 10px rgba(255, 92, 109, 0); }
  }

  h1 {
    font-size: clamp(56px, 9vw, 128px);
    line-height: 0.95;
    margin-bottom: 32px;
    max-width: 14ch;
  }

  h1 em {
    font-style: italic;
    font-weight: 400;
    color: var(--c-vacation);
  }

  .grad {
    background: linear-gradient(90deg, #ff8a1f, #ff77b1, #a07cff);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .lede {
    font-size: clamp(18px, 2vw, 22px);
    color: var(--ink-soft);
    max-width: 56ch;
    margin-bottom: 40px;
  }

  .actions {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    margin-bottom: 80px;
  }

  .arrow {
    display: inline-block;
    transition: transform 0.2s ease;
  }
  .btn:hover .arrow { transform: translateX(4px); }

  .stats {
    display: flex;
    gap: 64px;
    flex-wrap: wrap;
  }

  .stat .num {
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 56px;
    line-height: 1;
    letter-spacing: -0.04em;
    background: linear-gradient(135deg, #1a1530, #4a445a);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .stat .lab {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--ink-faint);
    margin-top: 4px;
  }

  /* blobs */
  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.55;
    pointer-events: none;
  }

  .b1 {
    width: 480px; height: 480px;
    background: #ff77b1;
    top: -120px; right: -100px;
    animation: float-slow 18s ease-in-out infinite;
  }
  .b2 {
    width: 380px; height: 380px;
    background: #f6b21d;
    bottom: -80px; left: -80px;
    animation: float-medium 14s ease-in-out infinite;
  }
  .b3 {
    width: 280px; height: 280px;
    background: #a07cff;
    top: 30%; left: 30%;
    opacity: 0.3;
    animation: float-slow 22s ease-in-out infinite reverse;
  }
  .b4 {
    width: 220px; height: 220px;
    background: #4cc4f7;
    top: 50%; right: 15%;
    opacity: 0.4;
    animation: float-medium 16s ease-in-out infinite;
  }

  @media (max-width: 720px) {
    .hero { padding: 40px 0 60px; }
    .stats { gap: 32px; }
    .stat .num { font-size: 40px; }
  }
</style>

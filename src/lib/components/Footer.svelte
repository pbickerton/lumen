<script>
  import { sections } from '../data/sections.js';
  let { onNavigate } = $props();
</script>

<footer>
  <div class="container">
    <div class="grid">
      <div class="brand">
        <button class="logo" onclick={() => onNavigate('home')}>
          <span class="mark">✺</span>
          <span class="wordmark">Lumen</span>
        </button>
        <p>The Longevity Almanac. A vibrant guide to living longer, brighter lives.</p>
      </div>

      <div class="col">
        <h4>Pillars</h4>
        <ul>
          {#each sections.slice(0, 4) as s}
            <li><button onclick={() => onNavigate('section', { sectionId: s.id })}>{s.name}</button></li>
          {/each}
        </ul>
      </div>

      <div class="col">
        <h4>More</h4>
        <ul>
          {#each sections.slice(4) as s}
            <li><button onclick={() => onNavigate('section', { sectionId: s.id })}>{s.name}</button></li>
          {/each}
        </ul>
      </div>

      <div class="col">
        <h4>About</h4>
        <ul>
          <li><a href="#about">Editorial standard</a></li>
          <li><a href="#contributors">Contributors</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </div>

    <div class="bottom">
      <span>© 2026 Lumen Almanac. Live brighter.</span>
      <span>Made with curiosity & cardio.</span>
    </div>
  </div>
</footer>

<style>
  footer {
    padding: 80px 0 40px;
    border-top: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.4);
    margin-top: auto;
  }

  .grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 48px;
    margin-bottom: 64px;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 28px;
    letter-spacing: -0.02em;
    margin-bottom: 16px;
  }

  .mark {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: linear-gradient(135deg, #ff77b1, #ff8a1f, #f6b21d);
    color: white;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transform: rotate(-8deg);
  }

  .brand p {
    color: var(--ink-soft);
    font-size: 15px;
    max-width: 36ch;
    line-height: 1.6;
  }

  h4 {
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--ink-faint);
    margin-bottom: 16px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  ul button, ul a {
    color: var(--ink);
    font-size: 15px;
    font-weight: 500;
    transition: color 0.2s ease;
  }

  ul button:hover, ul a:hover { color: var(--c-vacation); }

  .bottom {
    display: flex;
    justify-content: space-between;
    padding-top: 32px;
    border-top: 1px solid var(--line);
    color: var(--ink-faint);
    font-size: 13px;
  }

  @media (max-width: 720px) {
    .grid { grid-template-columns: 1fr 1fr; gap: 32px; }
    .brand { grid-column: 1 / -1; }
    .bottom { flex-direction: column; gap: 8px; }
  }
</style>

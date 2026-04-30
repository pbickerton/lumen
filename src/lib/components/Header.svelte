<script>
  import { sections } from '../data/sections.js';
  let { onNavigate, currentView } = $props();

  let menuOpen = $state(false);
</script>

<header>
  <div class="container bar">
    <button class="logo" onclick={() => onNavigate('home')}>
      <span class="mark">✺</span>
      <span class="wordmark">Lumen</span>
    </button>

    <nav class:open={menuOpen}>
      {#each sections as section}
        <button
          class="nav-link"
          style="--accent: {section.color}"
          onclick={() => { onNavigate('section', { sectionId: section.id }); menuOpen = false; }}
        >
          {section.name}
        </button>
      {/each}
    </nav>

    <button class="menu-toggle" onclick={() => menuOpen = !menuOpen} aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    background: rgba(255, 248, 238, 0.75);
    border-bottom: 1px solid var(--line);
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 32px;
    gap: 32px;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 24px;
    letter-spacing: -0.02em;
  }

  .mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 12px;
    background: linear-gradient(135deg, #ff77b1, #ff8a1f, #f6b21d);
    color: white;
    font-size: 20px;
    transform: rotate(-8deg);
    transition: transform 0.3s ease;
  }

  .logo:hover .mark { transform: rotate(8deg) scale(1.1); }

  nav {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  .nav-link {
    padding: 8px 14px;
    border-radius: 999px;
    font-size: 14px;
    font-weight: 500;
    color: var(--ink-soft);
    transition: all 0.2s ease;
    position: relative;
  }

  .nav-link:hover {
    color: var(--ink);
    background: rgba(26, 21, 48, 0.04);
  }

  .nav-link::before {
    content: '';
    position: absolute;
    bottom: 4px;
    left: 14px;
    right: 14px;
    height: 2px;
    background: var(--accent);
    border-radius: 2px;
    transform: scaleX(0);
    transition: transform 0.2s ease;
  }

  .nav-link:hover::before { transform: scaleX(1); }

  .menu-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 8px;
  }

  .menu-toggle span {
    width: 24px;
    height: 2px;
    background: var(--ink);
    border-radius: 2px;
  }

  @media (max-width: 980px) {
    nav {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: rgba(255, 248, 238, 0.98);
      backdrop-filter: blur(20px);
      flex-direction: column;
      gap: 0;
      padding: 16px;
      border-bottom: 1px solid var(--line);
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease;
    }
    nav.open { max-height: 600px; }
    .nav-link { width: 100%; text-align: left; padding: 14px 16px; font-size: 16px; }
    .menu-toggle { display: flex; }
  }
</style>

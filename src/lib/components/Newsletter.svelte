<script>
  let email = $state('');
  let submitted = $state(false);

  function submit(e) {
    e.preventDefault();
    if (email.trim()) submitted = true;
  }
</script>

<section class="news">
  <div class="container">
    <div class="card">
      <div class="blob a"></div>
      <div class="blob b"></div>
      <div class="content">
        <div class="eyebrow">The Almanac · Weekly</div>
        <h2>One essay. <em>Every Sunday.</em></h2>
        <p>The week's most useful research on living longer, distilled into a single email you will actually want to read.</p>

        {#if !submitted}
          <form onsubmit={submit}>
            <input
              type="email"
              placeholder="you@example.com"
              bind:value={email}
              required
            />
            <button type="submit" class="btn btn-primary">Subscribe</button>
          </form>
        {:else}
          <div class="thanks">
            ✨ Subscribed. Look for our welcome essay this Sunday.
          </div>
        {/if}

        <div class="trust">
          Free · No spam · Unsubscribe in one click
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .news { padding: 60px 0 100px; }

  .card {
    position: relative;
    background: linear-gradient(135deg, #1a1530 0%, #2a1f4a 100%);
    border-radius: var(--radius-xl);
    padding: 80px 64px;
    overflow: hidden;
    color: white;
  }

  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
  }

  .blob.a {
    width: 400px;
    height: 400px;
    background: #ff77b1;
    top: -100px;
    right: -50px;
    opacity: 0.4;
    animation: float-slow 14s ease-in-out infinite;
  }

  .blob.b {
    width: 300px;
    height: 300px;
    background: #f6b21d;
    bottom: -80px;
    left: 100px;
    opacity: 0.35;
    animation: float-medium 12s ease-in-out infinite;
  }

  .content {
    position: relative;
    z-index: 1;
    max-width: 580px;
  }

  .eyebrow {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    opacity: 0.65;
    margin-bottom: 20px;
  }

  h2 {
    font-size: clamp(40px, 5vw, 64px);
    margin-bottom: 24px;
    color: white;
  }

  h2 em {
    font-style: italic;
    font-weight: 400;
    background: linear-gradient(90deg, #ff77b1, #ff8a1f, #f6b21d);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .content > p {
    font-size: 18px;
    opacity: 0.85;
    margin-bottom: 32px;
    line-height: 1.5;
  }

  form {
    display: flex;
    gap: 8px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 999px;
    padding: 6px;
    margin-bottom: 16px;
    backdrop-filter: blur(8px);
  }

  input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: white;
    font-family: inherit;
    font-size: 16px;
    padding: 14px 22px;
  }

  input::placeholder { color: rgba(255, 255, 255, 0.5); }

  form .btn-primary {
    background: white;
    color: var(--ink);
  }

  .thanks {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 999px;
    padding: 18px 24px;
    font-size: 16px;
    margin-bottom: 16px;
  }

  .trust {
    font-size: 13px;
    opacity: 0.55;
  }

  @media (max-width: 720px) {
    .card { padding: 48px 28px; }
    form { flex-direction: column; padding: 16px; border-radius: var(--radius-md); }
    input { padding: 12px 16px; }
  }
</style>

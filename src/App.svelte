<script>
  import Header from './lib/components/Header.svelte';
  import Hero from './lib/components/Hero.svelte';
  import SectionsGrid from './lib/components/SectionsGrid.svelte';
  import FeaturedArticles from './lib/components/FeaturedArticles.svelte';
  import SectionView from './lib/components/SectionView.svelte';
  import ArticleView from './lib/components/ArticleView.svelte';
  import Footer from './lib/components/Footer.svelte';
  import Newsletter from './lib/components/Newsletter.svelte';

  let route = $state({ view: 'home', sectionId: null, articleId: null });

  function navigate(view, params = {}) {
    route = { view, sectionId: params.sectionId ?? null, articleId: params.articleId ?? null };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<div class="app-shell">
  <Header onNavigate={navigate} currentView={route.view} />

  {#if route.view === 'home'}
    <main>
      <Hero onNavigate={navigate} />
      <SectionsGrid onNavigate={navigate} />
      <FeaturedArticles onNavigate={navigate} />
      <Newsletter />
    </main>
  {:else if route.view === 'section'}
    <SectionView sectionId={route.sectionId} onNavigate={navigate} />
  {:else if route.view === 'article'}
    <ArticleView articleId={route.articleId} onNavigate={navigate} />
  {/if}

  <Footer onNavigate={navigate} />
</div>

<style>
  .app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  main { flex: 1; }
</style>

<script>
  import { onMount, tick } from 'svelte';

  let { chapters } = $props();
  let nav;
  let active = $state();

  function mark() {
    const current = chapters.findLast(
      (c) => document.getElementById(c.id).getBoundingClientRect().top < innerHeight * 0.45
    );
    active = current?.id;
    const link = current && nav.querySelector(`a[href="#${current.id}"]`);
    nav.scrollLeft = link ? link.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + link.clientWidth / 2 : 0;
  }

  onMount(async () => {
    await tick();
    // The page is rendered by JavaScript, so honor a deep link once it exists.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    mark();
  });
</script>

<svelte:window onscroll={mark} />

<nav aria-label="Chapters" bind:this={nav}>
  {#each chapters as chapter}
    <a href="#{chapter.id}" class:active={active === chapter.id}><b>{chapter.number}</b>{chapter.name}</a>
  {/each}
</nav>

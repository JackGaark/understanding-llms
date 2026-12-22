<script>
  // `answers` are trusted, hard-coded HTML strings.
  let { options, answers, initial = 0 } = $props();
  // svelte-ignore state_referenced_locally
  let selected = $state(initial);
</script>

<div class="tabs">
  {#each options as option, i}
    <button aria-pressed={selected < 0 ? undefined : selected === i} onclick={() => (selected = i)}>{option}</button>
  {/each}
</div>
<div aria-live="polite" class="result">
  {#if selected < 0}
    Choose an answer to see the reasoning.
  {:else}
    {@html answers[selected]}
  {/if}
</div>

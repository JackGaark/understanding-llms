<script>
  const days = [30, 60, 45];
  let temperature = $state(1);
  let history = $state([]);

  let weights = $derived.by(() => {
    const scaled = [0.6, 0.25, 0.15].map((p) => p ** (1 / temperature));
    const total = scaled.reduce((a, b) => a + b);
    return scaled.map((p) => p / total);
  });

  function sample() {
    const x = Math.random();
    const next = x < weights[0] ? 30 : x < weights[0] + weights[1] ? 60 : 45;
    history = [next, ...history].slice(0, 10);
  }
</script>

<blockquote>Payment is due within …</blockquote>
{#each days as day, i}
  {@const percent = `${(weights[i] * 100).toFixed(1)}%`}
  <div class="bar">
    {day}
    <div class="track"><i style:width={percent}></i></div>
    <span>{percent}</span>
  </div>
{/each}
<label for="temp" class="row">Temperature <output>{temperature.toFixed(1)}</output></label>
<input id="temp" type="range" min="0.1" max="2" step="0.1" bind:value={temperature} oninput={() => (history = [])} />
<button class="primary" onclick={sample}>Sample next token</button>
<div class="result" aria-live="polite">
  {#if history.length}
    <strong>{history[0]} days</strong><br />Newest first · {history.join(' / ')}
  {:else}
    Sample repeatedly to compare the last ten draws.
  {/if}
</div>

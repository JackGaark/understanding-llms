<script>
  import { boards } from './boards.js';
  import { narrow } from './boards-narrow.js';
  let { name, focus } = $props();
  let board = $derived(boards[name]);
  const uid = $props.id();
  // With reduced motion the light rests at the end of one connector.
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Symbols such as w and b stay lower case; other labels are set in capitals.
  const label = (words) => (/wx|w₁|\(w|w, b/.test(words) ? words : words.toUpperCase());
</script>

{#snippet drawing(d, size, ring)}
  {@const id = `${uid}-${size}`}
  <svg class={size} viewBox="0 0 {size === 'wide' ? 1000 : 440} {d.h}" role="img" aria-label={board.label}>
    <defs>
      <pattern id="{id}-grid" width="72" height="41.57" patternUnits="userSpaceOnUse">
        <path class="grid" d="M0 0L72 41.57M72 0L0 41.57" />
      </pattern>
      <marker id="{id}-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="tip" d="M0 0L10 5L0 10z" /></marker>
    </defs>
    <rect class="floor" width="100%" height="100%" fill="url(#{id}-grid)" />
    {#if ring}<ellipse class="focus" cx={ring[0]} cy={ring[1]} rx={ring[2]} ry={ring[3]} />{/if}
    {#each d.b ?? [] as [x, y, width, height]}
      {#if width < 600 && height < 400}
        <rect class="side" {x} y={y + 9} {width} {height} rx="12" />
        <rect class="top" {x} {y} {width} {height} rx="12" />
      {:else}
        <rect class="frame" {x} {y} {width} {height} rx="18" />
      {/if}
    {/each}
    {#each d.l ?? [] as p}<path class="ribbon" d={p} />{/each}
    {#each d.a ?? [] as p}<path class="ribbon" d={p} marker-end="url(#{id}-tip)" />{/each}
    {#each d.o ?? [] as [cx, cy, rx, ry]}
      <ellipse class="side" {cx} cy={cy + 10} {rx} {ry} />
      <ellipse class="top" {cx} {cy} {rx} {ry} />
    {/each}
    {#each d.a ?? [] as p, i}
      <g class="dot" class:resting={still && i === d.a.length - 1} class:unused={still && i < d.a.length - 1}>
        <circle class="halo" r="13" /><circle r="5" />
        <animateMotion dur="3.2s" begin="{(i % 6) * 0.45}s" repeatCount="indefinite" path={p} keyPoints={still ? '1;1' : undefined} keyTimes={still ? '0;1' : undefined} calcMode={still ? 'linear' : undefined} />
      </g>
    {/each}
    {#each d.t as [x, y, words, points, anchor], i}
      <text class:title={i === 0 || points >= 32} {x} {y} font-size={points * 0.8} text-anchor={anchor ?? 'start'}>{label(words)}</text>
    {/each}
  </svg>
{/snippet}

<figure class="board">
  <div>
    {@render drawing(board, 'wide', focus)}
    {@render drawing(narrow[name], 'slim', focus && [220, 540, 130, 100])}
  </div>
  {#if board.models}
    <figcaption><b>Models on this board</b>{#each board.models as model}<span>{model}</span>{/each}</figcaption>
  {/if}
</figure>

<style>
  .board { margin: 0 0 14px; container-type: inline-size; }
  div { background: radial-gradient(120% 90% at 50% 45%, #0b1d33 0%, #0a1c31 19%, #09192d 34%, #081729 47%, #071525 65%, #061323 80%, #061221 100%); box-shadow: var(--ring); border-radius: 10px; overflow: hidden; }
  svg { display: block; width: 100%; font-family: ui-monospace, 'JetBrains Mono', Menlo, monospace; font-weight: 700; font-style: italic; letter-spacing: 0.04em; }
  .slim { display: none; max-width: 460px; margin: 0 auto; }
  @container (max-width: 560px) {
    .wide { display: none; }
    .slim { display: block; }
  }
  .grid { fill: none; stroke: #5b86c4; stroke-opacity: 0.13; stroke-width: 1; }
  .side { fill: #030a15; stroke: none; }
  .top { fill: #0a1a35; stroke: #bfe3df; stroke-width: 2.5; }
  .frame { fill: none; stroke: #31516f; stroke-width: 2; }
  .ribbon { fill: none; stroke: #a9c9d1; stroke-opacity: 0.42; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
  .tip { fill: #cfeeea; }
  .dot circle { fill: #d6f7f1; }
  .dot .halo { fill-opacity: 0.16; }
  .focus { fill: #7fdbca; fill-opacity: 0.18; stroke: none; }
  text { fill: #c5e4e2; white-space: pre; paint-order: stroke; stroke: #071525; stroke-width: 5px; stroke-linejoin: round; }
  text.title { fill: #ecdcb6; }
  .unused { display: none; }
  figcaption { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: flex-start; margin-top: 10px; text-align: left; }
  figcaption b { margin-right: 6px; font-weight: 400; text-transform: uppercase; }
  figcaption span { padding: 3px 9px; box-shadow: var(--ring); border-radius: 99px; color: #edf3ff; }
</style>

<script>
  const gold = '#ecc48d', blue = '#82aaff', mint = '#7fdbca';
  const xs = [123, 192, 264, 336, 408, 478];
  const gaps = [49, 38, 27, 30, 42, 78];
  const columns = [4, 7, 11, 9, 6, 3].map((n, i) =>
    Array.from({ length: n }, (_, j) => [xs[i], 182 + (j - (n - 1) / 2) * gaps[i]])
  );

  const links = columns.slice(1).flatMap((column, c) => {
    const i = c + 1;
    const previous = columns[c];
    return column.flatMap(([x, y], j) =>
      previous.map(([a, b], k) => ({
        d: `M${a} ${b} C${a + 37} ${b} ${x - 37} ${y} ${x} ${y}`,
        stroke: i === 5 ? gold : blue,
        pulse: k === j % previous.length,
        begin: `-${i * 0.38 + j * 0.2}s`
      }))
    );
  });

  const rings = [blue, blue, mint, mint, blue, gold];
</script>

{#snippet label(x, y, text, fill, size)}
  <text {x} {y} text-anchor="middle" font-family="Menlo,monospace" {fill} font-size={size}>{text}</text>
{/snippet}

<figure>
  <svg viewBox="0 0 640 335" role="img" aria-label="Illustration of a model predicting 30, 60 or 45 after Payment is due within">
    {@render label(62, 22, 'PROMPT', blue, 14)}
    {@render label(302, 22, 'LEARNED WEIGHTS', mint, 14)}
    {@render label(545, 22, 'NEXT TOKEN', gold, 14)}
    {#each links as link}
      <path d={link.d} fill="none" stroke={link.stroke} opacity=".23" />
      {#if link.pulse}
        <circle class="pulse" r="2.4" fill={mint}>
          <animateMotion dur="2s" begin={link.begin} path={link.d} repeatCount="indefinite" />
        </circle>
      {/if}
    {/each}
    {#each columns as column, i}
      {#each column as [x, y], j}
        <circle cx={x} cy={y} r="6" stroke={rings[i]} stroke-width="1.6" fill="#09263b" />
        {#if i === 0}
          {@render label(58, y + 6, ['Payment', 'is', 'due', 'within'][j], blue, 19)}
        {:else if i === 5}
          {@render label(508, y + 4, [30, 60, 45][j], gold, 20)}
          {@render label(598, y + 4, `${[60, 25, 15][j]}%`, gold, 17)}
          <rect x="496" y={y + 15} width={[121, 50, 30][j]} height="5" fill={gold} />
        {/if}
      {/each}
    {/each}
  </svg>
  <figcaption>One prediction step · illustrative probabilities</figcaption>
</figure>

<script>
  let { id, number, time, title, tip, lab, source = 'Recording', body, children } = $props();
</script>

<section {id}>
  <div>
    <div class="row"><span class="num">{number}</span><small>{source} / {time}</small></div>
    <h2>{title}</h2>
    {@render body()}
    <aside>{tip}</aside>
  </div>
  <article>
    <small>{lab}</small>
    {@render children()}
  </article>
</section>

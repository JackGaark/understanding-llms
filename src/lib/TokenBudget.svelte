<script>
  let tokens = $state(4800);
  let left = $derived(6000 - tokens);
</script>

<div class="cards"><span>Pay</span><span>ment</span><span> is</span><span> due</span><span>.</span></div>
<label for="doc" class="row">Contract tokens <output>{tokens.toLocaleString('en')}</output></label>
<input id="doc" type="range" min="500" max="8500" step="100" bind:value={tokens} />
<div class="track">
  <i style="width:15%;background:var(--blue)"></i>
  <i style:width="{Math.min(tokens / 80, 75)}%" style:background={left < 0 ? '#f78c6c' : '#7fdbca'}></i>
  <i style="width:10%;background:var(--gold)"></i>
</div>
<div class="row mono"><span>1,200 fixed</span><span>800 reply</span></div>
<div class="result" aria-live="polite">
  {left < 0
    ? `Over budget by ${-left} tokens. Trim the input or split the task before sending. An oversized request may be rejected.`
    : `${left} tokens left after reserving space for the reply.`}
</div>

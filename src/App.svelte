<script>
  import Network from './lib/Network.svelte';
  import Nav from './lib/Nav.svelte';
  import Chapter from './lib/Chapter.svelte';
  import Choice from './lib/Choice.svelte';
  import TokenBudget from './lib/TokenBudget.svelte';
  import Sampling from './lib/Sampling.svelte';
  import Board from './lib/Board.svelte';

  const chapter = {
    plan: { name: 'Week 1 map', time: '00:05:11', title: 'Two tracks for week one', tip: '“Everything will look like an AI problem to solve, but it’s not actually.”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    harness: { name: 'Harness', time: '00:09:38', title: 'The model is one part', tip: '“Before making any updates, check with the person, make sure the person confirms”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    models: { name: 'Making models', time: '00:18:50', title: 'From data to a model', tip: '“With neural networks … instead of putting humans to build these models … we automated building of models.”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    deep: { name: 'Deep learning', time: '00:32:31', title: 'Networks learn the features', tip: '“So now I have automated the whole sense all I need is data.”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    training: { name: 'Training', time: '00:23:00', title: 'Learning a pattern', tip: 'A common phrase can be a poor guide to an individual contract.', lab: 'Whiteboard + exercise · One training example · simplified' },
    scale: { name: 'Scale', time: '00:37:53', title: 'What makes a model large', tip: '“Large models are nothing but a lot of parameter trained models. You can change their behavior by prompt.”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    learning: { name: 'Learning types', time: '01:09:10', title: 'Three ways to learn', tip: '“I can just create a policy which rewards good stuff and penalizes bad stuff to reinforce good stuff”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    pipeline: { name: 'SFT and RLHF', time: '01:04:49', title: 'From base model to assistant', tip: '“This was the biggest breakthrough that made ChatGPT, ChatGPT.”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    feedback: { name: 'Feedback', time: '01:07:00', title: 'Teaching a model to follow instructions', tip: 'A reviewer can reward a polished mistake. Give reviewers the source and a clear scoring rule.', lab: 'Whiteboard + exercise · Which response should rank first?' },
    inference: { name: 'Inference', time: '01:40:00', title: 'Using a trained model', tip: 'What evidence would change the answer? Supply it before asking the model to think longer.', lab: 'Whiteboard + exercise · Choose the task' },
    reasoning: { name: 'Reasoning', time: '01:37:44', title: 'Think before answering', tip: '“That means a single inference call is now like seven or eight inference calls.”', lab: 'Redrawn from the whiteboard', source: 'Whiteboard' },
    context: { name: 'Context', time: '00:56:00', title: 'What fits in the window?', tip: 'A larger upload can crowd out the clause you need. Retrieve the relevant sections and their amendments together.', lab: 'Whiteboard + exercise · Token budget · example split' },
    sampling: { name: 'Sampling', time: '01:56:00', title: 'Why replies vary', tip: 'Temperature changes how you sample. It cannot verify a fact.', lab: 'Try the opening prediction' },
    evaluation: { name: 'Evaluation', time: '01:58:00', title: 'What counts as correct?', tip: 'Write the acceptance test before choosing a model.', lab: 'Review the answers' },
    tools: { name: 'Tools', time: '02:41:00', title: 'Where the agent runs', tip: 'Trace the request across each boundary when an answer looks wrong.', lab: 'Whiteboard + exercise · Follow a simulated request' },
    caseStudy: { name: 'Case study', time: '03:06:00', title: 'Who should own the decision?', tip: 'The product metric is fewer billing errors. Track missed exceptions alongside time saved.', lab: 'Worked solution · choose a contract' }
  };
  const chapters = Object.values(chapter);
  chapters.forEach((c, i) => {
    c.number = String(i + 1).padStart(2, '0');
    c.id = `s${c.number}`;
  });
</script>

<header id="top"><b>AI Product Management</b><span>Week 01 / Wednesday</span></header>
<h1>Understanding <em>LLMs</em></h1>
<div class="intro">
  <div>
    <p>“Payment is due within 30 days.” A large language model (LLM) can finish that sentence even when it has never seen your contract.</p>
    <p>What if the signed agreement says 45 days? How can a billing app tell a likely answer from the actual terms?</p>
    <p>Follow a prediction from training to the moment a user gets an answer. Then decide which parts of a billing workflow to give the model and which to check in code.</p>
  </div>
  <Network />
</div>
<dl>
  <div><dt>Training</dt><dd>Learn patterns from examples</dd></div>
  <div><dt>Inference</dt><dd>Use the trained model</dd></div>
  <div><dt>Context</dt><dd>Supply the relevant evidence</dd></div>
  <div><dt>Sampling</dt><dd>Choose the next token</dd></div>
  <div><dt>Tools</dt><dd>Read data or take action</dd></div>
  <div><dt>Case study</dt><dd>Extract billing terms</dd></div>
</dl>

<Nav {chapters} />

<main>
  <Chapter {...chapter.plan}>
    {#snippet body()}
      <p class="said">“We are also learning how to build products … because we believe in the new world. Building is going to be easy. What to build is going to be hard.”<cite>Instructor, 00:05:11</cite></p>
      <p class="said">“What should you go and fully automate in a company? … Where should you go build co-pilots? Where should you just build AI that audits? And what should you leave for humans to do?”<cite>Instructor, 00:06:02</cite></p>
    {/snippet}
    <Board name="plan" />
  </Chapter>

  <Chapter {...chapter.harness}>
    {#snippet body()}
      <p class="said">“You have this idea of intelligence in the center … And if we pair it with the knowledge of the world … we also call it retrieval augmented generation”<cite>Instructor, 00:09:38</cite></p>
      <p class="said">“Memory is current state of the world. And then we use tools or functions to change the state of the world.”<cite>Instructor, 00:10:57</cite></p>
      <p class="said">“This intelligence comes from the models and … how we design our knowledge … our memory, what connectors or tool we will give access to, what guardrails or policy we will apply. All this is the harness for the model.”<cite>Instructor, 00:12:19</cite></p>
    {/snippet}
    <Board name="harness" />
  </Chapter>

  <Chapter {...chapter.models}>
    {#snippet body()}
      <p class="said">“The models are training and learning. And they are based out of data. Data is labeled data. Using labeled data, we can find patterns. And if we can find patterns, then we can go and solve these problems”<cite>Instructor, 00:18:50</cite></p>
      <p class="said">“Model is nothing but an equation. What is an equation? Y is equal to WX plus B”<cite>Instructor, 00:20:34</cite></p>
    {/snippet}
    <Board name="models" />
  </Chapter>

  <Chapter {...chapter.deep}>
    {#snippet body()}
      <p class="said">“Deep learning said, hey, let’s not waste people’s time. We’re going to give you ways to automate even feature engineering.”<cite>Instructor, 00:32:31</cite></p>
      <p class="said">“For images, they created a convolutional neural network … that helps you understand the image, that where the edges in the image are … what is the kind of color this image has”<cite>Instructor, 00:32:39</cite></p>
      <p class="said">“So we introduced RNNs, then RNNs has some problems. So we said LSTMs … And then we said transformers.”<cite>Instructor, 00:33:47</cite></p>
    {/snippet}
    <Board name="deep" />
  </Chapter>

  <Chapter {...chapter.training}>
    {#snippet body()}
      <p>During pretraining, a language model sees a sequence and predicts the next token. A token can be a word, part of a word or punctuation. The training text supplies the answer.</p>
      <p>When the model assigns little probability to the actual token, it incurs a larger error. Training adjusts the weights across many examples to reduce that error.</p>
    {/snippet}
    <Board name="training" />
    <blockquote>Payment is due within <strong>___</strong> days.</blockquote>
    <Choice
      options={['Predict', 'Reveal text', 'Update weights']}
      answers={[
        `The model gives <strong>30</strong> a 60% chance, <strong>60</strong> a 25% chance and <strong>45</strong> a 15% chance in this toy example.`,
        `The text contains <strong>45</strong>. Training uses the probability assigned to 45, even if another token ranked first.`,
        `The optimizer uses the error to adjust many weights. Other examples pull those weights in different directions. A single update cannot establish a universal payment term.`
      ]}
    />
  </Chapter>

  <Chapter {...chapter.scale}>
    {#snippet body()}
      <p class="said">“I am going to train a single model, a single language model. I’m going to make it so large that it can learn everything.”<cite>Instructor, 00:37:53</cite></p>
      <p class="said">“The prompt that you send is also called context … And we have a limitation on this, which is called context length.”<cite>Instructor, 00:44:46</cite></p>
      <p class="said">“In the last three years, we have taken the context length from 4,000 to 1 million.”<cite>Instructor, 00:45:35</cite></p>
    {/snippet}
    <Board name="scale" />
  </Chapter>

  <Chapter {...chapter.learning}>
    {#snippet body()}
      <p class="said">“I have labeled data. I know what the answer is … and based on that, I can train myself. That’s supervised.”<cite>Instructor, 01:09:10</cite></p>
      <p class="said">“You don’t know the pattern. I don’t know the pattern, but I can just tell how many patterns I need. And I can throw data at you”<cite>Instructor, 01:09:54</cite></p>
      <p class="said">“You also have reinforcement learning. Here, what you do is you reward it when it does good and you penalize it when it does not.”<cite>Instructor, 01:11:06</cite></p>
    {/snippet}
    <Board name="learning" />
  </Chapter>

  <Chapter {...chapter.pipeline}>
    {#snippet body()}
      <p class="said">“A human will write a prompt, say, explain machine learning to a five-year-old. And this model, this 175 billion parameter model will give some random answers, which may not be correct.”<cite>Instructor, 01:04:49</cite></p>
      <p class="said">“They did supervised fine tuning to follow human instructions.”<cite>Instructor, 01:05:38</cite></p>
      <p class="said">“With this, this human feedback, they generated something called a reward model. Another model whose job is to give rewards.”<cite>Instructor, 01:07:23</cite></p>
    {/snippet}
    <Board name="pipeline" />
  </Chapter>

  <Chapter {...chapter.feedback}>
    {#snippet body()}
      <p>Supervised fine-tuning (SFT) gives the model demonstrations of useful replies. A person might show how to extract a field and quote its source.</p>
      <p>In the session’s example of reinforcement learning from human feedback (RLHF), reviewers rank responses. A reward model learns from the rankings and guides further training.</p>
    {/snippet}
    <Board name="feedback" />
    <blockquote>§4. Buyer shall pay within 45 days of receipt of invoice.</blockquote>Give the payment term and cite the clause.
    <Choice
      options={['A · Net 30', 'B · 45 days', 'C · 45 days from receipt (§4)']}
      answers={[
        `A invents a common term. It also omits the requested citation.`,
        `B gets the number right. A billing team still needs the starting event and a way to check the source.`,
        `<strong>C ranks first.</strong> It preserves the number, the starting event and the source. This example shows the preference a reviewer would record.`
      ]}
      initial={-1}
    />
  </Chapter>

  <Chapter {...chapter.inference}>
    {#snippet body()}
      <p>At inference time, a model uses its learned weights to answer a new request. Each generated token joins the sequence used to predict the next one.</p>
      <p>A reasoning model may spend additional computation working through a problem. That costs time. A simple extraction and a conflict between two clauses call for different amounts of work.</p>
    {/snippet}
    <Board name="inference" />
    <Choice
      options={['One clause', 'Amendment', 'Missing page']}
      answers={[
        `<strong>Extract directly.</strong><p>§4 says payment is due 45 days after receipt. Return the interval, trigger and citation in a fixed format.</p>`,
        `<strong>Compare documents.</strong><p>§4 says 45 days. A signed amendment changes §4 to 60 days for orders after June 1. Check the order date and which version applies. Flag any unresolved conflict.</p>`,
        `<strong>Request the source.</strong><p>The contract points to Schedule B, which is missing. More computation cannot recover a private document the model has never received.</p>`
      ]}
    />
  </Chapter>

  <Chapter {...chapter.reasoning}>
    {#snippet body()}
      <p class="said">“We freeze the weights and biases once we are done learning.”<cite>Instructor, 01:37:44</cite></p>
      <p class="said">“Instead of training you to give the best answers, given a question … let’s add an intermediate step. And what they did is they created a model whose job was to first create a chain of thought”<cite>Instructor, 01:41:19</cite></p>
      <p class="said">“Thinking is before solving a problem, we think and create a plan for ourselves”<cite>Instructor, 01:45:56</cite></p>
    {/snippet}
    <Board name="reasoning" />
  </Chapter>

  <Chapter {...chapter.context}>
    {#snippet body()}
      <p>The tokenizer demo shows why word count alone cannot tell you how much text fits. Different models can split the same phrase differently.</p>
      <p>In this simplified 8,000-token window, instructions and prior messages take 1,200 tokens. Reserve another 800 for the reply. The rest is available for the contract.</p>
    {/snippet}
    <Board name="scale" />
    <TokenBudget />
  </Chapter>

  <Chapter {...chapter.sampling}>
    {#snippet body()}
      <p>Sampling selects a token from a probability distribution. Lower temperature concentrates probability on the leading candidates. Higher temperature gives alternatives more of a chance.</p>
      <p>Each choice changes what follows. Two runs with the same prompt can take different paths, even when both answers are acceptable.</p>
    {/snippet}
    <Sampling />
  </Chapter>

  <Chapter {...chapter.evaluation}>
    {#snippet body()}
      <p>Exact text matching works for a required label. It can reject a good paraphrase or overlook a wrong answer if you check only for a number.</p>
      <p>For billing, score the interval, the event that starts the clock and the source separately. Try the three responses against the same clause.</p>
    {/snippet}
    <blockquote>§4. Payment is due within 45 days of invoice receipt.</blockquote>
    <Choice
      options={['Answer A', 'Answer B', 'Answer C']}
      answers={[
        `“Pay within forty-five days of receiving the invoice (§4).”<p><strong>Pass · 3/3</strong> Different wording preserves all three facts.</p>`,
        `“Pay within 45 days of the invoice date (§4).”<p><strong>Fail · 2/3</strong> An invoice can arrive days after it was issued. The wrong event changes the deadline.</p>`,
        `“Pay within 45 days of receiving the invoice.”<p><strong>Incomplete · 2/3</strong> The meaning is right, but the required source is missing.</p>`
      ]}
    />
  </Chapter>

  <Chapter {...chapter.tools}>
    {#snippet body()}
      <p>In the live build, a web interface sends a file and a message to an n8n workflow through a webhook. The workflow can call a model and tools, then return a response and citations.</p>
      <p>A simulated response tests the interface. A separate end-to-end test checks whether the workflow actually received the file and returned usable evidence.</p>
    {/snippet}
    <h3>Where tools sit on the board</h3>
    <Board name="harness" focus={[500, 490, 190, 100]} />
    <div class="mono">Browser → Webhook → Workflow → Browser</div>
    <Choice
      options={['1 · Submit', '2 · Retrieve', '3 · Extract', '4 · Render']}
      answers={[
        `<strong>Browser</strong><p>Send agreement.pdf in the file field and “When is payment due?” in the message field.</p>`,
        `<strong>Workflow</strong><p>Read the document and find §4. Check for references to amendments. If the file is unreadable, return an error instead of guessing.</p>`,
        `<strong>Model response</strong><p>Interval → 45 days<br>Trigger → invoice receipt<br>Evidence → §4, “within 45 days of invoice receipt”</p>`,
        `<strong>Review screen</strong><p>Show the answer beside the quoted passage. Let a reviewer inspect the original before accepting the proposed field.</p>`
      ]}
    />
  </Chapter>

  <Chapter {...chapter.caseStudy}>
    {#snippet body()}
      <p>The class exercise asks how to reduce billing errors from manual contract intake. Most PDF and Word contracts follow stable formats. Every value needs a traceable source in the financial system.</p>
      <p>Start with a parser for known templates. Use a model to propose fields when the layout varies. Keep calculations in code and route unresolved exceptions to a person.</p>
    {/snippet}
    <Choice
      options={['Standard form', 'Free text', 'Conflicting terms']}
      answers={[
        `<strong>Automate with rules.</strong><p>A known form has a “Days from receipt” field containing 45. Validate the template, field and permitted range. Save the source location with the extracted value.</p>`,
        `<strong>Use a copilot.</strong><p>A paragraph says “within forty-five days of receipt.” Ask the model for a proposed value and exact quote. Check the quote against the file and ask a reviewer to confirm the interpretation.</p>`,
        `<strong>Hold for review.</strong><p>The order says 30 days and the master agreement says 45. Surface both passages. A reviewer resolves precedence before anything reaches billing. Save the decision as a future test case.</p>`
      ]}
    />
  </Chapter>
</main>

<details><summary>About the examples and recording</summary><p>Based on Week 1 — Wednesday Call (3h 32m). Times mark places to revisit in the recording. The boards are redrawn from the instructor’s whiteboard, with his models listed under each; Sampling, Evaluation and Case study had no board. In chapters marked Whiteboard, the quotes come from an automatic transcript of the call, lightly corrected, with cuts marked by an ellipsis. The contract excerpts, numerical examples and simulated tools are teaching examples. All interactions run locally. No model, billing system or webhook is connected.</p></details>
<footer>Week 01 · Wednesday<a href="#top">Back to top ↑</a></footer>

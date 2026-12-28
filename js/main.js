(function () {
  const PAGES = {
    introduction: {
      group: 'Getting Started',
      title: 'Introduction',
      lead: 'Drakon is a family of hybrid language models. sqst is a lightweight Python library and CLI for running Drakon and other Squeal Studio models from Hugging Face.',
      toc: [
        { id: 'overview', label: 'Overview' },
        { id: 'key-features', label: 'Key Features' }
      ],
      prev: null,
      next: { id: 'installation', title: 'Installation' },
      render: () => `
      <section id="overview">
      <div class="card-grid">
      <button type="button" class="feature-card" data-nav="installation">
      <div class="feature-card-head">
      <span class="feature-icon is-emerald" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M9 1.5L4 9.5H8L7 15.5L12 7.5H8L9 1.5Z" fill="currentColor" />
      </svg>
      </span>
      <span class="feature-title">Installation</span>
      </div>
      <p class="feature-desc">Install sqst from PyPI with a single pip command.</p>
      </button>
      <button type="button" class="feature-card" data-nav="python-api">
      <div class="feature-card-head">
      <span class="feature-icon is-indigo" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 22 18" fill="none">
      <path d="M6 5L2.5 9L6 13M16 5L19.5 9L16 13M12.5 3.5L9.5 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      </span>
      <span class="feature-title">Python API</span>
      </div>
      <p class="feature-desc">Generate text, stream tokens, and chat in a few lines of Python.</p>
      </button>
      <button type="button" class="feature-card" data-nav="cli">
      <div class="feature-card-head">
      <span class="feature-icon is-emerald" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M9 1.5L4 9.5H8L7 15.5L12 7.5H8L9 1.5Z" fill="currentColor" />
      </svg>
      </span>
      <span class="feature-title">CLI</span>
      </div>
      <p class="feature-desc">Run models and chat with them right from the terminal.</p>
      </button>
      <button type="button" class="feature-card" data-nav="models">
      <div class="feature-card-head">
      <span class="feature-icon is-indigo" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 22 18" fill="none">
      <path d="M6 5L2.5 9L6 13M16 5L19.5 9L16 13M12.5 3.5L9.5 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      </span>
      <span class="feature-title">Supported Models</span>
      </div>
      <p class="feature-desc">Short aliases for every Squeal Studio model.</p>
      </button>
      </div>
      </section>

      <section id="key-features">
      <h2 class="doc-h2">Key Features</h2>
      <p class="doc-p">A convenient, fast, and lightweight library for running Squeal Studio language models.</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">Short Aliases</div>
      <div class="concept-desc">No need to type full repository names such as <code>Squeal-Studio/squeal_ai_8m-instruct</code>. Just use <code>"8m"</code>, <code>"20m"</code>, <code>"drakon"</code>, <code>"drakon-58m"</code>, or <code>"lstm"</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">Works Out of the Box</div>
      <div class="concept-desc">Custom architectures are registered automatically, and the whole Drakon family of hybrid models (Causal Conv + MinGRU + Causal Attention) is fully supported.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">One-Line Generation</div>
      <div class="concept-desc"><code>sqst.generate("8m", "Привет!")</code></div>
      </div>
      <div class="concept-row">
      <div class="concept-key">Streaming</div>
      <div class="concept-desc">Tokens are printed as soon as they are generated, on every backend (PyTorch, ONNX, LSTM).</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">Interactive Chat</div>
      <div class="concept-desc">The conversation history is formatted with the right chat template and trimmed automatically to fit the model's context window.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">ONNX Runtime</div>
      <div class="concept-desc">Optimized inference is available for <code>squeal_ai_20m-instruct</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">Nice CLI</div>
      <div class="concept-desc">A colorful interactive terminal with <code>/history</code>, <code>/undo</code>, and <code>/clear</code> commands.</div>
      </div>
      </div>
      <div class="callout-tip">
      <svg class="callout-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
      <line x1="8" y1="7.2" x2="8" y2="11.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="8" cy="4.8" r="0.85" fill="currentColor" />
      </svg>
      <div class="callout-content">
      <p class="callout-title">Russian language</p>
      <p class="callout-body">The models are trained for Russian, so the prompts in the examples are in Russian.</p>
      </div>
      </div>
      </section>
      `
    },

    installation: {
      group: 'Getting Started',
      title: 'Installation',
      lead: 'Install sqst from PyPI. Python 3.9 or newer is required.',
      toc: [
        { id: 'install', label: 'Install' },
        { id: 'onnx', label: 'ONNX Runtime' },
        { id: 'development', label: 'Development' },
        { id: 'license', label: 'License' }
      ],
      prev: { id: 'introduction', title: 'Introduction' },
      next: { id: 'python-api', title: 'Python API' },
      render: () => `
      <section id="install">
      <h2 class="doc-h2">Install</h2>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="pip install sqst">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">pip</span> install sqst</pre>
      </div>
      </section>

      <section id="onnx">
      <h2 class="doc-h2">ONNX Runtime</h2>
      <p class="doc-p">For ONNX Runtime inference, install the <code>onnx</code> extra:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="pip install &quot;sqst[onnx]&quot;">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">pip</span> install <span class="tok-pkg">"sqst[onnx]"</span></pre>
      </div>
      </section>

      <section id="development">
      <h2 class="doc-h2">Development</h2>
      <p class="doc-p">To work on sqst locally, clone the repository and install it in editable mode:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="git clone https://github.com/SquealStudio/sqst.git&#10;cd sqst&#10;pip install -e &quot;.[dev]&quot;">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">git</span> clone https://github.com/SquealStudio/sqst.git
      <span class="tok-prompt">$ </span><span class="tok-cmd">cd</span> sqst
      <span class="tok-prompt">$ </span><span class="tok-cmd">pip</span> install -e <span class="tok-pkg">".[dev]"</span></pre>
      </div>
      <p class="doc-p">Run the test suite with:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="pytest tests/ -v">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">pytest</span> tests/ -v</pre>
      </div>
      </section>

      <section id="license">
      <h2 class="doc-h2">License</h2>
      <p class="doc-p">sqst is distributed under the Apache 2.0 license.</p>
      </section>
      `
    },

    'python-api': {
      group: 'Getting Started',
      title: 'Python API',
      lead: 'Generate text, stream tokens, and hold a conversation in a few lines of Python.',
      toc: [
        { id: 'generate', label: 'Generation' },
        { id: 'stream', label: 'Streaming' },
        { id: 'chat', label: 'Chat' },
        { id: 'load', label: 'Loading and Settings' },
        { id: 'params', label: 'Generation Parameters' },
        { id: 'cache', label: 'Model Cache' },
        { id: 'onnx-backend', label: 'ONNX Backend' },
        { id: 'custom', label: 'Custom Repositories' },
        { id: 'catalog', label: 'Model Catalog' },
        { id: 'lstm', label: 'LSTM Model' }
      ],
      prev: { id: 'installation', title: 'Installation' },
      next: { id: 'cli', title: 'CLI' },
      render: () => `
      <section id="generate">
      <h2 class="doc-h2">One-Line Generation</h2>
      <p class="doc-p">The model is downloaded on first use and cached for the lifetime of the process.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;# The model is downloaded on first use and cached for the lifetime of the process&#10;response = sqst.generate(&quot;8m&quot;, &quot;Привет, расскажи о себе!&quot;)&#10;print(response)">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      <span class="tok-comment"># The model is downloaded on first use and cached for the lifetime of the process</span>
      response = sqst.generate(<span class="tok-pkg">"8m"</span>, <span class="tok-pkg">"Привет, расскажи о себе!"</span>)
      print(response)</pre>
      </div>
      </section>

      <section id="stream">
      <h2 class="doc-h2">Streaming Generation</h2>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;for chunk in sqst.stream(&quot;drakon&quot;, &quot;Объясни, что такое фотосинтез.&quot;):&#10;    print(chunk, end=&quot;&quot;, flush=True)&#10;print()">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      <span class="tok-cmd">for</span> chunk <span class="tok-cmd">in</span> sqst.stream(<span class="tok-pkg">"drakon"</span>, <span class="tok-pkg">"Объясни, что такое фотосинтез."</span>):
      print(chunk, end=<span class="tok-pkg">""</span>, flush=True)
      print()</pre>
      </div>
      </section>

      <section id="chat">
      <h2 class="doc-h2">Interactive Chat</h2>
      <p class="doc-p"><code>sqst.chat()</code> returns a <code>ChatSession</code>. It formats the conversation history with the right chat template (ChatML-style for <code>squeal_ai_</code> and <code>drakon-58m</code>, GrandMaster for the 28M Drakon models) and trims it automatically to fit the model's context window.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;conversation = sqst.chat(&quot;20m&quot;)&#10;&#10;# Turn 1&#10;reply1 = conversation.send(&quot;Привет! Как тебя зовут?&quot;)&#10;print(&quot;Bot:&quot;, reply1)&#10;&#10;# Turn 2 (context is kept automatically)&#10;reply2 = conversation.send(&quot;Что ты умеешь делать?&quot;)&#10;print(&quot;Bot:&quot;, reply2)&#10;&#10;# Streaming chat:&#10;for chunk in conversation.stream(&quot;Расскажи шутку&quot;):&#10;    print(chunk, end=&quot;&quot;, flush=True)">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      conversation = sqst.chat(<span class="tok-pkg">"20m"</span>)

      <span class="tok-comment"># Turn 1</span>
      reply1 = conversation.send(<span class="tok-pkg">"Привет! Как тебя зовут?"</span>)
      print(<span class="tok-pkg">"Bot:"</span>, reply1)

      <span class="tok-comment"># Turn 2 (context is kept automatically)</span>
      reply2 = conversation.send(<span class="tok-pkg">"Что ты умеешь делать?"</span>)
      print(<span class="tok-pkg">"Bot:"</span>, reply2)

      <span class="tok-comment"># Streaming chat:</span>
      <span class="tok-cmd">for</span> chunk <span class="tok-cmd">in</span> conversation.stream(<span class="tok-pkg">"Расскажи шутку"</span>):
      print(chunk, end=<span class="tok-pkg">""</span>, flush=True)</pre>
      </div>
      <p class="doc-p">Pass <code>system_prompt</code> to give the model standing instructions:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;conversation = sqst.chat(&quot;drakon-58m&quot;, system_prompt=&quot;Отвечай кратко.&quot;)&#10;print(conversation.send(&quot;Что такое фотосинтез?&quot;))">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      conversation = sqst.chat(<span class="tok-pkg">"drakon-58m"</span>, system_prompt=<span class="tok-pkg">"Отвечай кратко."</span>)
      print(conversation.send(<span class="tok-pkg">"Что такое фотосинтез?"</span>))</pre>
      </div>
      <div class="callout-tip">
      <svg class="callout-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
      <line x1="8" y1="7.2" x2="8" y2="11.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="8" cy="4.8" r="0.85" fill="currentColor" />
      </svg>
      <div class="callout-content">
      <p class="callout-title">System prompts</p>
      <p class="callout-body"><code>drakon-58m</code>, the <code>squeal_ai_</code> instruct models and base models accept a system prompt. The GrandMaster-format Drakon models (<code>drakon</code>, <code>drakon-base</code>, <code>drakon-58m-base</code>) have no system slot and ignore it.</p>
      </div>
      </div>
      <p class="doc-p">The history is available as <code>conversation.history</code>, a list of <code>ChatMessage</code> objects with a <code>role</code> (<code>"user"</code>, <code>"assistant"</code> or <code>"system"</code>) and a <code>content</code>. Generation parameters such as <code>max_new_tokens</code> or <code>temperature</code> can be passed to <code>send()</code> and <code>stream()</code>.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;conversation = sqst.chat(&quot;20m&quot;)&#10;conversation.send(&quot;Привет!&quot;, max_new_tokens=80, temperature=0.5)&#10;&#10;print(len(conversation))            # number of messages in the history&#10;for msg in conversation.history:    # a list of ChatMessage(role, content)&#10;    print(msg.role, msg.content)&#10;&#10;conversation.undo()    # remove the last turn (the reply and the question)&#10;conversation.reset()   # clear the whole history&#10;&#10;# A session can also be created from a loaded model:&#10;model = sqst.load(&quot;drakon-58m&quot;)&#10;conversation = model.chat(system_prompt=&quot;Отвечай кратко.&quot;)">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      conversation = sqst.chat(<span class="tok-pkg">"20m"</span>)
      conversation.send(<span class="tok-pkg">"Привет!"</span>, max_new_tokens=80, temperature=0.5)

      print(len(conversation))            <span class="tok-comment"># number of messages in the history</span>
      <span class="tok-cmd">for</span> msg <span class="tok-cmd">in</span> conversation.history:    <span class="tok-comment"># a list of ChatMessage(role, content)</span>
      print(msg.role, msg.content)

      conversation.undo()    <span class="tok-comment"># remove the last turn (the reply and the question)</span>
      conversation.reset()   <span class="tok-comment"># clear the whole history</span>

      <span class="tok-comment"># A session can also be created from a loaded model:</span>
      model = sqst.load(<span class="tok-pkg">"drakon-58m"</span>)
      conversation = model.chat(system_prompt=<span class="tok-pkg">"Отвечай кратко."</span>)</pre>
      </div>
      <p class="doc-p"><code>undo()</code> returns the removed user message, or <code>None</code> if the history is empty.</p>
      <div class="callout-tip">
      <svg class="callout-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
      <line x1="8" y1="7.2" x2="8" y2="11.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="8" cy="4.8" r="0.85" fill="currentColor" />
      </svg>
      <div class="callout-content">
      <p class="callout-title">Failed generations</p>
      <p class="callout-body">If a generation fails or is interrupted before producing any text, the unanswered user message is removed from the history again, so the session stays consistent.</p>
      </div>
      </div>
      </section>

      <section id="load">
      <h2 class="doc-h2">Loading and Generation Settings</h2>
      <p class="doc-p">Load a model explicitly to choose the device and data type. The device can be <code>"auto"</code>, <code>"cuda"</code>, <code>"cpu"</code>, or <code>"mps"</code>.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;# Device: &quot;auto&quot;, &quot;cuda&quot;, &quot;cpu&quot;, &quot;mps&quot;&#10;model = sqst.load(&quot;drakon&quot;, device=&quot;cuda&quot;, dtype=&quot;float16&quot;)&#10;&#10;output = model.generate(&#10;    &quot;Придумай название для кофейни.&quot;,&#10;    max_new_tokens=100,&#10;    temperature=0.8,&#10;    top_k=50,&#10;    repetition_penalty=1.1,&#10;    stop_strings=[&quot;\\n\\n&quot;],&#10;)&#10;print(output)">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      <span class="tok-comment"># Device: "auto", "cuda", "cpu", "mps"</span>
      model = sqst.load(<span class="tok-pkg">"drakon"</span>, device=<span class="tok-pkg">"cuda"</span>, dtype=<span class="tok-pkg">"float16"</span>)

      output = model.generate(
        <span class="tok-pkg">"Придумай название для кофейни."</span>,
        max_new_tokens=100,
        temperature=0.8,
        top_k=50,
        repetition_penalty=1.1,
        stop_strings=[<span class="tok-pkg">"\\n\\n"</span>],
      )
      print(output)</pre>
      </div>
      <p class="doc-p">The one-line helpers take load options through <code>load_kwargs</code>, and models are cached per distinct set of options:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="sqst.generate(&quot;20m&quot;, &quot;Привет!&quot;, load_kwargs={&quot;backend&quot;: &quot;onnx&quot;, &quot;device&quot;: &quot;cpu&quot;})">Copy</button>
      </div>
      <pre class="code-body">sqst.generate(<span class="tok-pkg">"20m"</span>, <span class="tok-pkg">"Привет!"</span>, load_kwargs={<span class="tok-pkg">"backend"</span>: <span class="tok-pkg">"onnx"</span>, <span class="tok-pkg">"device"</span>: <span class="tok-pkg">"cpu"</span>})</pre>
      </div>
      </section>

      <section id="params">
      <h2 class="doc-h2">Generation Parameters</h2>
      <p class="doc-p">These parameters are accepted by <code>model.generate()</code>, <code>model.stream()</code>, <code>sqst.generate()</code>, <code>sqst.stream()</code> and by <code>send()</code> / <code>stream()</code> of a chat session:</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">max_new_tokens</div>
      <div class="concept-desc">Maximum number of new tokens.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">temperature</div>
      <div class="concept-desc">Sampling temperature. A value of 0.01 or lower switches to greedy decoding.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">top_p, top_k</div>
      <div class="concept-desc">Nucleus and top-k sampling.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">repetition_penalty</div>
      <div class="concept-desc">Penalty for repeating tokens.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">do_sample</div>
      <div class="concept-desc">Set to <code>False</code> for greedy decoding.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">stop_strings</div>
      <div class="concept-desc">A list of strings. Generation stops when one of them appears, and the text is cut there.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">raw</div>
      <div class="concept-desc"><code>True</code> sends the prompt as is, without the model's chat template.</div>
      </div>
      </div>
      <p class="doc-p">Any other keyword arguments are forwarded to <code>transformers</code> <code>generate()</code>. The ONNX and LSTM backends ignore them with a warning.</p>
      <p class="doc-p">A parameter you do not pass is taken from the model's defaults, which <code>sqst info</code> shows. If the model does not define it, the fallback is: <code>max_new_tokens</code> 150, <code>temperature</code> 0.7, <code>top_p</code> 0.9, <code>top_k</code> 50, <code>repetition_penalty</code> 1.1.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;model = sqst.load(&quot;drakon-58m&quot;)&#10;&#10;# Greedy decoding&#10;print(model.generate(&quot;Расскажи о Волге&quot;, do_sample=False))&#10;&#10;# Stop at a custom string&#10;print(model.generate(&quot;Придумай три названия для кафе&quot;, stop_strings=[&quot;\\n\\n&quot;]))&#10;&#10;# Send the prompt as is, without the model's chat template&#10;print(model.generate(&quot;Однажды в лесу&quot;, raw=True))">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      model = sqst.load(<span class="tok-pkg">"drakon-58m"</span>)

      <span class="tok-comment"># Greedy decoding</span>
      print(model.generate(<span class="tok-pkg">"Расскажи о Волге"</span>, do_sample=False))

      <span class="tok-comment"># Stop at a custom string</span>
      print(model.generate(<span class="tok-pkg">"Придумай три названия для кафе"</span>, stop_strings=[<span class="tok-pkg">"\\n\\n"</span>]))

      <span class="tok-comment"># Send the prompt as is, without the model's chat template</span>
      print(model.generate(<span class="tok-pkg">"Однажды в лесу"</span>, raw=True))</pre>
      </div>
      </section>

      <section id="cache">
      <h2 class="doc-h2">Model Cache</h2>
      <p class="doc-p"><code>sqst.generate()</code>, <code>sqst.stream()</code> and <code>sqst.chat()</code> keep loaded models in a cache that lives as long as the process and is safe to use from several threads. The cache key is the model plus the load options (<code>device</code>, <code>dtype</code>, <code>backend</code> and so on), so the same call reuses the model, while different options load another copy.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;sqst.generate(&quot;20m&quot;, &quot;Привет!&quot;, load_kwargs={&quot;device&quot;: &quot;cpu&quot;})&#10;sqst.generate(&quot;20m&quot;, &quot;Как дела?&quot;, load_kwargs={&quot;device&quot;: &quot;cpu&quot;})  # reuses the loaded model&#10;&#10;conversation = sqst.chat(&quot;20m&quot;, device=&quot;cpu&quot;)  # chat() takes load options as keyword arguments">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      sqst.generate(<span class="tok-pkg">"20m"</span>, <span class="tok-pkg">"Привет!"</span>, load_kwargs={<span class="tok-pkg">"device"</span>: <span class="tok-pkg">"cpu"</span>})
      sqst.generate(<span class="tok-pkg">"20m"</span>, <span class="tok-pkg">"Как дела?"</span>, load_kwargs={<span class="tok-pkg">"device"</span>: <span class="tok-pkg">"cpu"</span>})  <span class="tok-comment"># reuses the loaded model</span>

      conversation = sqst.chat(<span class="tok-pkg">"20m"</span>, device=<span class="tok-pkg">"cpu"</span>)  <span class="tok-comment"># chat() takes load options as keyword arguments</span></pre>
      </div>
      <p class="doc-p"><code>sqst.load()</code> is not cached: every call returns a new model object.</p>
      </section>

      <section id="onnx-backend">
      <h2 class="doc-h2">ONNX Backend</h2>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;model = sqst.load(&quot;20m&quot;, backend=&quot;onnx&quot;)            # or &quot;onnx-quantized&quot;&#10;print(model.generate(&quot;Привет!&quot;, max_new_tokens=50))">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      model = sqst.load(<span class="tok-pkg">"20m"</span>, backend=<span class="tok-pkg">"onnx"</span>)            <span class="tok-comment"># or "onnx-quantized"</span>
      print(model.generate(<span class="tok-pkg">"Привет!"</span>, max_new_tokens=50))</pre>
      </div>
      <div class="callout-tip">
      <svg class="callout-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
      <line x1="8" y1="7.2" x2="8" y2="11.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="8" cy="4.8" r="0.85" fill="currentColor" />
      </svg>
      <div class="callout-content">
      <p class="callout-title">ONNX support</p>
      <p class="callout-body">Only models with ONNX weights support this backend (currently <code>20m</code>).</p>
      </div>
      </div>
      </section>

      <section id="custom">
      <h2 class="doc-h2">Custom Repositories</h2>
      <p class="doc-p">For models outside the official catalog, sqst never executes code from the repository unless you opt in explicitly:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="model = sqst.load(&quot;some-user/custom-model&quot;, trust_remote_code=True)">Copy</button>
      </div>
      <pre class="code-body">model = sqst.load(<span class="tok-pkg">"some-user/custom-model"</span>, trust_remote_code=True)</pre>
      </div>
      <p class="doc-p">A local directory works too. A name that starts with <code>./</code>, <code>../</code> or <code>/</code> is always treated as a path and is never replaced by an alias:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;model = sqst.load(&quot;./my-model&quot;)&#10;print(model.generate(&quot;Привет!&quot;))">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      model = sqst.load(<span class="tok-pkg">"./my-model"</span>)
      print(model.generate(<span class="tok-pkg">"Привет!"</span>))</pre>
      </div>
      <p class="doc-p">Models outside the catalog get no model-specific prompt formatting or default generation parameters, and <code>trust_remote_code</code> stays <code>False</code> unless you set it.</p>
      </section>

      <section id="catalog">
      <h2 class="doc-h2">Model Catalog</h2>
      <p class="doc-p">The official models are described in <code>sqst.MODELS_CATALOG</code>, a dictionary keyed by repository id. These helpers read it:</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">list_models()</div>
      <div class="concept-desc">All official models as a list of <code>ModelInfo</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">get_model_info(name)</div>
      <div class="concept-desc">The <code>ModelInfo</code> for an alias, name or repository id, or <code>None</code> if it is not in the catalog.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">resolve_model_id(name)</div>
      <div class="concept-desc">Turns an alias into a repository id. Local paths and unknown names are returned unchanged; an empty name raises <code>ValueError</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">is_cached_locally(name)</div>
      <div class="concept-desc"><code>True</code> if the weights are in the local Hugging Face cache, or if the path is an existing directory.</div>
      </div>
      </div>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;for m in sqst.list_models():&#10;    print(m.repo_id, m.parameters, m.context_length)&#10;&#10;info = sqst.get_model_info(&quot;drakon-58m&quot;)   # ModelInfo, or None if not in the catalog&#10;print(info.repo_id, info.prompt_format, info.default_gen_args)&#10;&#10;print(sqst.resolve_model_id(&quot;8m&quot;))          # Squeal-Studio/squeal_ai_8m-instruct&#10;print(sqst.is_cached_locally(&quot;8m&quot;))         # True if the weights are in the local cache">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      <span class="tok-cmd">for</span> m <span class="tok-cmd">in</span> sqst.list_models():
      print(m.repo_id, m.parameters, m.context_length)

      info = sqst.get_model_info(<span class="tok-pkg">"drakon-58m"</span>)   <span class="tok-comment"># ModelInfo, or None if not in the catalog</span>
      print(info.repo_id, info.prompt_format, info.default_gen_args)

      print(sqst.resolve_model_id(<span class="tok-pkg">"8m"</span>))          <span class="tok-comment"># Squeal-Studio/squeal_ai_8m-instruct</span>
      print(sqst.is_cached_locally(<span class="tok-pkg">"8m"</span>))         <span class="tok-comment"># True if the weights are in the local cache</span></pre>
      </div>
      <p class="doc-p">A <code>ModelInfo</code> has these fields:</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">repo_id, name</div>
      <div class="concept-desc">Full repository id and short name.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">aliases</div>
      <div class="concept-desc">All names that resolve to the model.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">arch</div>
      <div class="concept-desc"><code>"qwen2"</code>, <code>"drakon"</code> or <code>"lstm_lm"</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">category</div>
      <div class="concept-desc"><code>"instruct"</code> or <code>"base"</code>. The properties <code>is_instruct</code> and <code>is_base</code> check it.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">parameters, context_length</div>
      <div class="concept-desc">Model size (for example <code>"58M"</code>) and context window in tokens.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">description</div>
      <div class="concept-desc">A one-line description.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">trust_remote_code</div>
      <div class="concept-desc">Whether loading the model needs the code shipped in its repository.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">has_onnx</div>
      <div class="concept-desc">Whether ONNX weights are available.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">default_gen_args</div>
      <div class="concept-desc">Default generation parameters of the model.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">prompt_format</div>
      <div class="concept-desc"><code>"grandmaster"</code> or <code>"chatml"</code>: the chat template used by Drakon models.</div>
      </div>
      </div>
      </section>

      <section id="lstm">
      <h2 class="doc-h2">LSTM Model</h2>
      <p class="doc-p"><code>squeal_lstm_5m</code> ships no code in its Hugging Face repository, but sqst registers the <code>LSTMLanguageModel</code> architecture automatically.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Python</span>
      <button type="button" class="code-copy-btn" data-copy="import sqst&#10;&#10;# Through the unified sqst API:&#10;text = sqst.generate(&quot;lstm&quot;, &quot;Однажды в лесу&quot;)&#10;print(text)&#10;&#10;# Or directly through transformers:&#10;from transformers import AutoModelForCausalLM, AutoTokenizer&#10;import sqst  # registers the LSTMLanguageModel architecture&#10;&#10;tokenizer = AutoTokenizer.from_pretrained(&quot;Squeal-Studio/squeal_lstm_5m&quot;)&#10;model = AutoModelForCausalLM.from_pretrained(&quot;Squeal-Studio/squeal_lstm_5m&quot;)">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-cmd">import</span> sqst

      <span class="tok-comment"># Through the unified sqst API:</span>
      text = sqst.generate(<span class="tok-pkg">"lstm"</span>, <span class="tok-pkg">"Однажды в лесу"</span>)
      print(text)

      <span class="tok-comment"># Or directly through transformers:</span>
      <span class="tok-cmd">from</span> transformers <span class="tok-cmd">import</span> AutoModelForCausalLM, AutoTokenizer
      <span class="tok-cmd">import</span> sqst  <span class="tok-comment"># registers the LSTMLanguageModel architecture</span>

      tokenizer = AutoTokenizer.from_pretrained(<span class="tok-pkg">"Squeal-Studio/squeal_lstm_5m"</span>)
      model = AutoModelForCausalLM.from_pretrained(<span class="tok-pkg">"Squeal-Studio/squeal_lstm_5m"</span>)</pre>
      </div>
      </section>
      `
    },

    cli: {
      group: 'Getting Started',
      title: 'CLI',
      lead: 'After installation, the sqst command lets you list models, generate text, and chat from the terminal.',
      toc: [
        { id: 'list', label: 'List and Info' },
        { id: 'run', label: 'Generate' },
        { id: 'chat', label: 'Chat' },
        { id: 'download', label: 'Download' }
      ],
      prev: { id: 'python-api', title: 'Python API' },
      next: { id: 'models', title: 'Supported Models' },
      render: () => `
      <section id="list">
      <h2 class="doc-h2">List and Info</h2>
      <p class="doc-p">List the available models with their architecture, size, context and whether the weights are already downloaded, or show the details of one of them: aliases, description and default generation parameters. Running <code>sqst</code> without a command prints the list too, and <code>sqst --version</code> prints the version.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="sqst list&#10;sqst info 20m">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> list
      <span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> info 20m</pre>
      </div>
      </section>

      <section id="run">
      <h2 class="doc-h2">Generate</h2>
      <p class="doc-p">Generate text from the terminal, optionally with temperature and length settings or the ONNX backend:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="sqst run 8m &quot;Напиши четверостишие о весне&quot;&#10;# with temperature and length settings:&#10;sqst run drakon &quot;Вопрос о науке&quot; --temperature 0.6 --max-tokens 200&#10;# ONNX backend:&#10;sqst run 20m &quot;Привет!&quot; --backend onnx">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> run 8m <span class="tok-pkg">"Напиши четверостишие о весне"</span>
      <span class="tok-comment"># with temperature and length settings:</span>
      <span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> run drakon <span class="tok-pkg">"Вопрос о науке"</span> --temperature 0.6 --max-tokens 200
      <span class="tok-comment"># ONNX backend:</span>
      <span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> run 20m <span class="tok-pkg">"Привет!"</span> --backend onnx</pre>
      </div>
      <p class="doc-p">Options for <code>sqst run</code>:</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">--max-tokens, -m</div>
      <div class="concept-desc">Maximum number of new tokens.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--temperature, -t</div>
      <div class="concept-desc">Sampling temperature.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--top-p, -p</div>
      <div class="concept-desc">Top-p (nucleus) sampling.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--top-k, -k</div>
      <div class="concept-desc">Top-k sampling.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--repetition-penalty, -r</div>
      <div class="concept-desc">Repetition penalty.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--device, -d</div>
      <div class="concept-desc"><code>auto</code> (default), <code>cpu</code>, <code>cuda</code> or <code>mps</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--backend, -b</div>
      <div class="concept-desc"><code>pytorch</code> (default), <code>onnx</code> or <code>onnx-quantized</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--trust-remote-code</div>
      <div class="concept-desc">Allow executing code from a repository outside the official catalog. Official models that need it are trusted automatically.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--stream / --no-stream</div>
      <div class="concept-desc">Print tokens as they are generated (default) or only the final text.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--raw</div>
      <div class="concept-desc">Disable chat-template formatting and send the prompt as is.</div>
      </div>
      </div>
      </section>

      <section id="chat">
      <h2 class="doc-h2">Interactive Chat</h2>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="sqst chat 20m">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> chat 20m</pre>
      </div>
      <p class="doc-p">Set a system prompt with <code>--system</code>:</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="sqst chat drakon-58m --system &quot;Отвечай кратко.&quot;">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> chat drakon-58m --system <span class="tok-pkg">"Отвечай кратко."</span></pre>
      </div>
      <p class="doc-p">Options for <code>sqst chat</code>:</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">--system, -s</div>
      <div class="concept-desc">System prompt (instruction).</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--temperature, -t</div>
      <div class="concept-desc">Sampling temperature.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--max-tokens, -m</div>
      <div class="concept-desc">Maximum number of new tokens per reply.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--device, -d</div>
      <div class="concept-desc"><code>auto</code> (default), <code>cpu</code>, <code>cuda</code> or <code>mps</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--backend, -b</div>
      <div class="concept-desc"><code>pytorch</code> (default), <code>onnx</code> or <code>onnx-quantized</code>.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">--trust-remote-code</div>
      <div class="concept-desc">Allow executing code from a repository outside the official catalog.</div>
      </div>
      </div>
      <p class="doc-p">Commands available inside the chat:</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">/clear, /reset</div>
      <div class="concept-desc">Clear the conversation history.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">/history, /h</div>
      <div class="concept-desc">Show previous messages.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">/undo, /u</div>
      <div class="concept-desc">Remove the last turn.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">/exit, /quit, /q</div>
      <div class="concept-desc">Quit.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">/help, /?</div>
      <div class="concept-desc">Show the list of commands.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">//text</div>
      <div class="concept-desc">Send a message that starts with a slash.</div>
      </div>
      </div>
      <div class="callout-tip">
      <svg class="callout-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
      <line x1="8" y1="7.2" x2="8" y2="11.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="8" cy="4.8" r="0.85" fill="currentColor" />
      </svg>
      <div class="callout-content">
      <p class="callout-title">Interrupting</p>
      <p class="callout-body">Press <code>Ctrl+C</code> during generation to interrupt the reply without leaving the chat.</p>
      </div>
      </div>
      </section>

      <section id="download">
      <h2 class="doc-h2">Pre-Download Weights</h2>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Terminal</span>
      <button type="button" class="code-copy-btn" data-copy="sqst download drakon">Copy</button>
      </div>
      <pre class="code-body"><span class="tok-prompt">$ </span><span class="tok-cmd">sqst</span> download drakon</pre>
      </div>
      </section>
      `
    },

    models: {
      group: 'Models',
      title: 'Supported Models',
      lead: 'Use short aliases instead of full Hugging Face repository names.',
      toc: [
        { id: 'drakon', label: 'Drakon' },
        { id: 'squeal-ai', label: 'squeal_ai_' },
        { id: 'experimental', label: 'Experimental' }
      ],
      prev: { id: 'cli', title: 'CLI' },
      next: { id: 'architecture', title: 'Architecture' },
      render: () => `
      <section id="drakon">
      <h2 class="doc-h2">Drakon</h2>
      <p class="doc-p">The main model family. All sizes share one hybrid architecture (minGRU + Attention) and are listed from smallest to largest. Every alias resolves to a Squeal-Studio repository on Hugging Face, and the models are trained for Russian.</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">drakon / drakon-28m</div>
      <div class="concept-desc">Drakon 28M, instruct version: hybrid architecture, question answering.<br><code>Squeal-Studio/drakon_28m-instruct</code> · Drakon (minGRU+Attn) · 28.5M parameters · 1024 context</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">drakon-base / drakon-28m-base</div>
      <div class="concept-desc">Drakon 28M, base version.<br><code>Squeal-Studio/drakon_28m-base</code> · Drakon (minGRU+Attn) · 28.5M parameters · 1024 context</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">drakon-58m / drakon-58m-base</div>
      <div class="concept-desc">Drakon 58M: instruct and base versions.<br><code>Squeal-Studio/drakon_58m-instruct</code> · <code>Squeal-Studio/drakon_58m-base</code> · Drakon (minGRU+Attn) · 58M parameters · 2048 context<br></div>
      </div>
      <div class="concept-row">
      <div class="concept-key">Drakon 94M</div>
      <div class="concept-desc">The largest model in the Drakon family. The base version is available; the instruct version is delayed for safety reasons.<br><code>Squeal-Studio/drakon_94m-base</code> · 94M parameters · 2048 context</div>
      </div>
      </div>
      </section>

      <section id="squeal-ai">
      <h2 class="doc-h2">squeal_ai_ (Transformer based)</h2>
      <p class="doc-p">The <code>squeal_ai_</code> line consists of compact Transformer-based models, listed from smaller to larger.</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">8m / 8m-instruct</div>
      <div class="concept-desc">Instructions, Russian dialogue.<br><code>Squeal-Studio/squeal_ai_8m-instruct</code> · Transformer · 8.1M parameters · 1536 context</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">8m-base</div>
      <div class="concept-desc">Base text completion.<br><code>Squeal-Studio/squeal_ai_8m-base</code> · Transformer · 8.1M parameters · 1536 context</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">20m / 20m-instruct</div>
      <div class="concept-desc">Instructions (ru_turbo_alpaca, ONNX support).<br><code>Squeal-Studio/squeal_ai_20m-instruct</code> · Transformer (ONNX) · 20.3M parameters · 1024 context</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">20m-base</div>
      <div class="concept-desc">Base text completion.<br><code>Squeal-Studio/squeal_ai_20m-base</code> · Transformer · 20.3M parameters · 1024 context</div>
      </div>
      </div>
      </section>

      <section id="experimental">
      <h2 class="doc-h2">Experimental</h2>
      <p class="doc-p">Research models that are not part of the main line.</p>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">lstm / lstm-5m</div>
      <div class="concept-desc">Experimental ultra-light RNN.<br><code>Squeal-Studio/squeal_lstm_5m</code> · LSTM (recurrent) · 5.8M parameters · 256 context</div>
      </div>
      </div>
      </section>
      `
    },

    architecture: {
      group: 'Models',
      title: 'Architecture',
      lead: 'All Drakon models share one architecture: a short block pattern that mixes recurrent layers with periodic attention.',
      toc: [
        { id: 'block-pattern', label: 'Block Pattern' },
        { id: 'layers', label: 'Layers' },
        { id: 'in-sqst', label: 'Drakon in sqst' }
      ],
      prev: { id: 'models', title: 'Supported Models' },
      next: { id: 'inference', title: 'Inference' },
      render: () => `
      <section id="block-pattern">
      <h2 class="doc-h2">Block Pattern</h2>
      <p class="doc-p">The model is structured as a repeating pattern of three blocks: two ConvMinGRU blocks followed by one attention block.</p>
      <div class="code-block">
      <div class="code-header">
      <span class="code-lang">Pattern</span>
      <button type="button" class="code-copy-btn" data-copy="[ConvMinGRU, ConvMinGRU, Attention]">Copy</button>
      </div>
      <pre class="code-body">[ConvMinGRU, ConvMinGRU, Attention]</pre>
      </div>
      <p class="doc-p">Placing an attention layer every 3rd block balances recurrent efficiency with long-range context modeling.</p>
      </section>

      <section id="layers">
      <h2 class="doc-h2">Layers</h2>
      <div class="concept-list">
      <div class="concept-row">
      <div class="concept-key">ConvMinGRU</div>
      <div class="concept-desc">The recurrent block, combining Depthwise Causal Convolution with MinGRU.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">Attention</div>
      <div class="concept-desc">Full Causal Attention with RoPE, used every 3rd block for long-range context.</div>
      </div>
      <div class="concept-row">
      <div class="concept-key">Normalization</div>
      <div class="concept-desc">Pre-norm RMSNorm.</div>
      </div>
      </div>
      </section>

      <section id="in-sqst">
      <h2 class="doc-h2">Drakon in sqst</h2>
      <p class="doc-p">All hybrid Drakon models (Causal Conv + MinGRU + Causal Attention) are fully supported in sqst, including special-token handling. The 28M models use the GrandMaster dataset format (<code>Вопрос:</code> / <code>Ответ:</code>) and have no system-prompt slot. <code>drakon-58m</code> uses the ChatML chat template of its Hugging Face repository (<code>&lt;|im_start|&gt;role … &lt;|im_end|&gt;</code>), supports system prompts, and stops generation at <code>&lt;|im_end|&gt;</code>.</p>
      </section>
      `
    },

    inference: {
      group: 'Models',
      title: 'Inference',
      lead: 'Custom kernels, a unified cache, and CUDA Graph decoding keep Drakon fast and low-memory.',
      toc: [
        { id: 'kernels', label: 'Kernels' },
        { id: 'cache', label: 'DrakonCache' },
        { id: 'decoding', label: 'Fast Decoding' }
      ],
      prev: { id: 'architecture', title: 'Architecture' },
      next: null,
      render: () => `
      <section id="kernels">
      <h2 class="doc-h2">Kernels</h2>
      <p class="doc-p">Drakon uses custom Triton kernels for fused MinGRU scans, RMSNorm, and cross-entropy.</p>
      <div class="callout-tip">
      <svg class="callout-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
      <line x1="8" y1="7.2" x2="8" y2="11.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="8" cy="4.8" r="0.85" fill="currentColor" />
      </svg>
      <div class="callout-content">
      <p class="callout-title">CPU environments</p>
      <p class="callout-body">Drakon includes a seamless PyTorch fallback for CPU environments.</p>
      </div>
      </div>
      </section>

      <section id="cache">
      <h2 class="doc-h2">DrakonCache</h2>
      <p class="doc-p">A unified <code>DrakonCache</code> stores the Conv1d, MinGRU, and RoPE KV states in one place.</p>
      </section>

      <section id="decoding">
      <h2 class="doc-h2">Fast Decoding</h2>
      <p class="doc-p">Decoding runs through CUDA Graphs with <code>fast_generate()</code>, for high-throughput inference.</p>
      </section>
      `
    }
  };

  const docArticle = document.getElementById('doc-article');
  const tocList = document.getElementById('toc-list');
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const navGroups = Array.from(document.querySelectorAll('.nav-group'));
  const searchBox = document.getElementById('sidebar-search-box');
  const searchInput = document.getElementById('sidebar-search');
  const searchClear = document.getElementById('sidebar-search-clear');
  const emptyState = document.getElementById('sidebar-empty');
  const themeToggle = document.getElementById('theme-toggle');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const STORAGE_KEY = 'drakon-docs-theme';

  let currentPageId = 'introduction';
  let activeTocObserver = null;

  function closeMobileMenu() {
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open');
    backdrop.classList.toggle('is-open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  backdrop.addEventListener('click', closeMobileMenu);

  function setActiveToc(id) {
    const links = tocList.querySelectorAll('.toc-link');
    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
    });
  }

  function setupTocObserver(tocItems) {
    if (activeTocObserver) {
      activeTocObserver.disconnect();
      activeTocObserver = null;
    }
    if (!('IntersectionObserver' in window) || tocItems.length === 0) return;

    const sections = tocItems
    .map((item) => document.getElementById(item.id))
    .filter(Boolean);

    activeTocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveToc(visible[0].target.id);
        }
      },
      { rootMargin: '-12% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((section) => activeTocObserver.observe(section));
  }

  function renderPage(pageId, scrollToTop = true) {
    const page = PAGES[pageId] || PAGES.introduction;
    currentPageId = pageId in PAGES ? pageId : 'introduction';

    navItems.forEach((item) => {
      const isSelected = item.dataset.page === currentPageId;
      item.classList.toggle('is-active', isSelected);
      if (isSelected) {
        item.setAttribute('aria-current', 'page');
      } else {
        item.removeAttribute('aria-current');
      }
    });

    const prevCard = page.prev
    ? `<button type="button" class="pager-card is-prev" data-nav="${page.prev.id}">
    <span class="pager-label">Previous</span>
    <span class="pager-title">← ${page.prev.title}</span>
    </button>`
    : '';

    const nextCard = page.next
    ? `<button type="button" class="pager-card is-next" data-nav="${page.next.id}">
    <span class="pager-label">Next</span>
    <span class="pager-title">${page.next.title} →</span>
    </button>`
    : '';

    docArticle.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
    <span class="breadcrumb-group">${page.group}</span>
    <span class="breadcrumb-sep" aria-hidden="true">›</span>
    <span class="breadcrumb-current">${page.title}</span>
    </nav>
    <h1 class="doc-title">${page.title}</h1>
    <p class="doc-lead">${page.lead}</p>
    ${page.render()}
    <footer class="doc-footer" id="next-steps">
    ${prevCard}
    ${nextCard}
    </footer>
    `;

    tocList.innerHTML = page.toc
    .map(
      (item, idx) =>
      `<li><a href="#${item.id}" class="toc-link${idx === 0 ? ' is-active' : ''}">${item.label}</a></li>`
    )
    .join('');

    tocList.querySelectorAll('.toc-link').forEach((link) => {
      link.addEventListener('click', () => {
        const id = link.getAttribute('href').slice(1);
        setActiveToc(id);
      });
    });

    docArticle.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderPage(btn.dataset.nav, true);
      });
    });

    docArticle.querySelectorAll('.code-copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy || '';
        try {
          await navigator.clipboard.writeText(text);
        } catch (_) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        window.setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('is-copied');
        }, 1600);
      });
    });

    setupTocObserver(page.toc);

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    closeMobileMenu();
  }
  document.getElementById('sidebar-brand').addEventListener('click', (e) => {
    e.preventDefault();
    renderPage('introduction', true);
  });

  document.getElementById('mobile-brand').addEventListener('click', (e) => {
    e.preventDefault();
    renderPage('introduction', true);
  });

  function getVisibleNavItems() {
    return navItems.filter((item) => !item.hidden);
  }

  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      renderPage(item.dataset.page, true);
    });

    item.addEventListener('keydown', (event) => {
      const visible = getVisibleNavItems();
      const currentIndex = visible.indexOf(item);
      if (currentIndex === -1) return;

      let nextIndex = null;
      if (event.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % visible.length;
      } else if (event.key === 'ArrowUp') {
        nextIndex = (currentIndex - 1 + visible.length) % visible.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = visible.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        visible[nextIndex].focus();
      }
    });
  });

  function filterNav(query) {
    const normalized = query.trim().toLowerCase();
    let totalVisible = 0;

    navGroups.forEach((group) => {
      const groupItems = Array.from(group.querySelectorAll('.nav-item'));
      let groupVisible = 0;

      groupItems.forEach((item) => {
        const page = PAGES[item.dataset.page];
        const haystack = `${item.textContent} ${page ? page.lead : ''}`.toLowerCase();
        const matches = !normalized || haystack.includes(normalized);
        item.hidden = !matches;
        if (matches) {
          groupVisible += 1;
          totalVisible += 1;
        }
      });

      group.hidden = groupVisible === 0;
    });

    searchBox.classList.toggle('has-value', query.length > 0);
    emptyState.classList.toggle('is-visible', totalVisible === 0);
  }

  searchInput.addEventListener('input', () => {
    filterNav(searchInput.value);
  });

  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (searchInput.value) {
        searchInput.value = '';
        filterNav('');
      } else {
        searchInput.blur();
      }
    } else if (event.key === 'ArrowDown') {
      const visible = getVisibleNavItems();
      if (visible.length > 0) {
        event.preventDefault();
        visible[0].focus();
      }
    } else if (event.key === 'Enter') {
      const visible = getVisibleNavItems();
      if (visible.length > 0) {
        event.preventDefault();
        renderPage(visible[0].dataset.page, true);
        searchInput.blur();
      }
    }
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    filterNav('');
    searchInput.focus();
  });

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    themeToggle.setAttribute('aria-checked', String(isDark));
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {}
  }

  let initialTheme = 'dark';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      initialTheme = saved;
    }
  } catch (_) {}

  applyTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
  });

  // Initial Render
  renderPage('introduction', false);
})();

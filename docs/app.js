import { createDescentEngine, tiers } from "./vendor/descent.js";

const $ = (selector, parent = document) => parent.querySelector(selector);
const root = $(".ds-root");
const ocean = $("#ocean");
const controls = $("#controls");
const panel = $("#panel");
const storageKey = "krillion.larpsoc.v1";

const sample = {
  id: "larpsoc-1",
  name: "The Daily Larp",
  timed: true,
  questions: [
    {
      prompt: "Name a programming language used by a professional LARPer.",
      answers: [
        { text: "Python", tier: "plankton" },
        { text: "Java", tier: "plankton" },
        { text: "JavaScript", tier: "plankton" },
        { text: "C++", tier: "plankton" },
        { text: "Scratch", tier: "plankton" },
        { text: "HTML", tier: "tooclever" },
        { text: "English", tier: "tooclever" },
        { text: "Brainfuck", tier: "tooclever" },
        { text: "Binary", tier: "tooclever" },
        { text: "C", tier: "schooler" },
        { text: "C#", tier: "schooler" },
        { text: "Rust", tier: "schooler" },
        { text: "Lua", tier: "schooler" },
        { text: "Assembly", tier: "schooler" },
        { text: "TypeScript", tier: "schooler" },
        { text: "Go", tier: "schooler" },
        { text: "PHP", tier: "rare" },
        { text: "Ruby", tier: "rare" },
        { text: "Swift", tier: "rare" },
        { text: "Kotlin", tier: "rare" },
        { text: "Haskell", tier: "rare" },
        { text: "COBOL", tier: "rare" },
        { text: "Fortran", tier: "rare" },
        { text: "Prolog", tier: "deepcut" },
        { text: "APL", tier: "deepcut" },
        { text: "Malbolge", tier: "deepcut" },
        { text: "INTERCAL", tier: "deepcut" },
        { text: "Befunge", tier: "deepcut" },
        { text: "Piet", tier: "deepcut" },
        { text: "Unlambda", tier: "krillion" },
        { text: "BANCStar", tier: "krillion" },
        { text: "Thue", tier: "krillion" },
      ],
    },

    {
      prompt: "What's the best way to install OPSEC?",
      answers: [
        { text: "VPN", tier: "plankton" },
        { text: "Tor", tier: "plankton" },
        { text: "Password", tier: "plankton" },
        { text: "Incognito", tier: "tooclever" },
        { text: "Install OPSEC", tier: "tooclever" },
        { text: "sudo install OPSEC", tier: "tooclever" },
        { text: "Delete System32", tier: "tooclever" },
        { text: "Airplane mode", tier: "tooclever" },
        { text: "sudo apt install opsec", tier: "schooler" },
        { text: "NordVPN", tier: "schooler" },
        { text: "ProtonVPN", tier: "schooler" },
        { text: "Linux", tier: "schooler" },
        { text: "Encryption", tier: "schooler" },
        { text: "2FA", tier: "schooler" },
        { text: "Signal", tier: "schooler" },
        { text: "Touch grass", tier: "schooler" },
        { text: "Tails", tier: "rare" },
        { text: "sudo pacman -s opsec", tier: "rare" },
        { text: "Mullvad", tier: "rare" },
        { text: "Bitwarden", tier: "rare" },
        { text: "YubiKey", tier: "rare" },
        { text: "VeraCrypt", tier: "rare" },
        { text: "Faraday cage", tier: "rare" },
        { text: "Air gap", tier: "rare" },
        { text: "GrapheneOS", tier: "deepcut" },
        { text: "Qubes OS", tier: "deepcut" },
        { text: "Whonix", tier: "deepcut" },
        { text: "KeePassXC", tier: "deepcut" },
        { text: "Snowflake", tier: "deepcut" },
        { text: "sudo yay -S opsec", tier: "deepcut" },
        { text: "OpenBSD", tier: "deepcut" },
        { text: "Pond", tier: "krillion" },
        { text: "Cwtch", tier: "krillion" },
        { text: "Briar", tier: "krillion" },
      ],
    },

    {
      prompt: "Name something you would put inside an AI powered neural network autonomous drone mesh network device.",
      answers: [
        { text: "Motor", tier: "plankton" },
        { text: "Battery", tier: "plankton" },
        { text: "Camera", tier: "plankton" },
        { text: "Wires", tier: "plankton" },
        { text: "Computer", tier: "plankton" },
        { text: "ChatGPT", tier: "tooclever" },
        { text: "Human soul", tier: "tooclever" },
        { text: "The Rizzler", tier: "tooclever" },
        { text: "Arduino", tier: "schooler" },
        { text: "Raspberry Pi", tier: "schooler" },
        { text: "Servo", tier: "schooler" },
        { text: "LED", tier: "schooler" },
        { text: "Sensor", tier: "schooler" },
        { text: "Gearbox", tier: "schooler" },
        { text: "GPU", tier: "schooler" },
        { text: "LiDAR", tier: "rare" },
        { text: "IMU", tier: "rare" },
        { text: "ESP32", tier: "rare" },
        { text: "Encoder", tier: "rare" },
        { text: "Jetson Nano", tier: "rare" },
        { text: "Mecanum wheel", tier: "rare" },
        { text: "Stepper motor", tier: "rare" },
        { text: "FPGA", tier: "deepcut" },
        { text: "Cycloidal gearbox", tier: "deepcut" },
        { text: "Harmonic drive", tier: "deepcut" },
        { text: "Event camera", tier: "deepcut" },
        { text: "Load cell", tier: "deepcut" },
        { text: "Resolver", tier: "deepcut" },
        { text: "GelSight", tier: "krillion" },
        { text: "Voith-Schneider propeller", tier: "krillion" },
        { text: "McKibben muscle", tier: "krillion" },
      ],
    },

    {
      prompt: "Name an AI you would use to complete your homework.",
      answers: [
        { text: "ChatGPT", tier: "plankton" },
        { text: "Claude", tier: "plankton" },
        { text: "Gemini", tier: "plankton" },
        { text: "Grok", tier: "plankton" },
        { text: "DeepSeek", tier: "plankton" },
        { text: "Ayanokoji", tier: "tooclever" },
        { text: "My mum", tier: "tooclever" },
        { text: "Google", tier: "tooclever" },
        { text: "Clippy", tier: "tooclever" },
        { text: "Siri", tier: "schooler" },
        { text: "Alexa", tier: "schooler" },
        { text: "Copilot", tier: "schooler" },
        { text: "Perplexity", tier: "schooler" },
        { text: "Llama", tier: "schooler" },
        { text: "Character AI", tier: "schooler" },
        { text: "Mistral", tier: "rare" },
        { text: "Qwen", tier: "rare" },
        { text: "Gemma", tier: "rare" },
        { text: "Kimi", tier: "rare" },
        { text: "Cohere", tier: "rare" },
        { text: "Phi", tier: "rare" },
        { text: "NotebookLM", tier: "rare" },
        { text: "Falcon", tier: "deepcut" },
        { text: "GPT-NeoX", tier: "deepcut" },
        { text: "Vicuna", tier: "deepcut" },
        { text: "Pythia", tier: "deepcut" },
        { text: "RWKV", tier: "deepcut" },
        { text: "OLMo", tier: "deepcut" },
        { text: "OpenAssistant Pythia", tier: "krillion" },
        { text: "RedPajama-INCITE", tier: "krillion" },
        { text: "Dolly v2", tier: "krillion" },
      ],
    },

    {
      prompt: "Name a job that will be replaced by AI before GTA 6 comes out.",
      answers: [
        { text: "Programmer", tier: "plankton" },
        { text: "Artist", tier: "plankton" },
        { text: "Teacher", tier: "plankton" },
        { text: "Writer", tier: "plankton" },
        { text: "Accountant", tier: "plankton" },
        { text: "LARPsoc president", tier: "tooclever" },
        { text: "Professional LARPer", tier: "tooclever" },
        { text: "Prompt engineer", tier: "tooclever" },
        { text: "AI developer", tier: "tooclever" },
        { text: "Taxi driver", tier: "schooler" },
        { text: "Translator", tier: "schooler" },
        { text: "Receptionist", tier: "schooler" },
        { text: "Graphic designer", tier: "schooler" },
        { text: "Cashier", tier: "schooler" },
        { text: "Data analyst", tier: "schooler" },
        { text: "Journalist", tier: "schooler" },
        { text: "Telemarketer", tier: "rare" },
        { text: "Transcriptionist", tier: "rare" },
        { text: "Proofreader", tier: "rare" },
        { text: "Voice actor", tier: "rare" },
        { text: "Bookkeeper", tier: "rare" },
        { text: "Travel agent", tier: "rare" },
        { text: "Stock photographer", tier: "rare" },
        { text: "Court stenographer", tier: "deepcut" },
        { text: "Insurance underwriter", tier: "deepcut" },
        { text: "Medical coder", tier: "deepcut" },
        { text: "Patent classifier", tier: "deepcut" },
        { text: "Weather observer", tier: "deepcut" },
        { text: "Newspaper typesetter", tier: "deepcut" },
        { text: "Pallet pattern designer", tier: "krillion" },
        { text: "Subtitle spotter", tier: "krillion" },
        { text: "Clipping path artist", tier: "krillion" },
      ],
    },

    {
      prompt: "Name something you could train a neural network to recognise.",
      answers: [
        { text: "Cats", tier: "plankton" },
        { text: "Dogs", tier: "plankton" },
        { text: "Faces", tier: "plankton" },
        { text: "Numbers", tier: "plankton" },
        { text: "Handwriting", tier: "plankton" },
        { text: "Aura", tier: "tooclever" },
        { text: "Larpers", tier: "tooclever" },
        { text: "Brainrot", tier: "tooclever" },
        { text: "Mewing", tier: "tooclever" },
        { text: "Speech", tier: "schooler" },
        { text: "Cars", tier: "schooler" },
        { text: "Music", tier: "schooler" },
        { text: "Emotions", tier: "schooler" },
        { text: "Cancer", tier: "schooler" },
        { text: "Spam", tier: "schooler" },
        { text: "Fingerprints", tier: "schooler" },
        { text: "Birdsong", tier: "rare" },
        { text: "Sign language", tier: "rare" },
        { text: "Deepfakes", tier: "rare" },
        { text: "Exoplanets", tier: "rare" },
        { text: "Malware", tier: "rare" },
        { text: "Chess positions", tier: "rare" },
        { text: "Plant diseases", tier: "rare" },
        { text: "Gravitational waves", tier: "deepcut" },
        { text: "Solar flares", tier: "deepcut" },
        { text: "Protein structures", tier: "deepcut" },
        { text: "Whale calls", tier: "deepcut" },
        { text: "Particle tracks", tier: "deepcut" },
        { text: "Pulsars", tier: "deepcut" },
        { text: "Cherenkov rings", tier: "krillion" },
        { text: "Barkhausen noise", tier: "krillion" },
        { text: "Martensitic twins", tier: "krillion" },
      ],
    },

    {
      prompt: "Name an operating system used by someone with an unbearable superiority complex.",
      answers: [
        { text: "Windows", tier: "plankton" },
        { text: "Linux", tier: "plankton" },
        { text: "MacOS", tier: "plankton" },
        { text: "Android", tier: "plankton" },
        { text: "iOS", tier: "plankton" },
        { text: "Arch btw", tier: "tooclever" },
        { text: "TempleOS", tier: "tooclever" },
        { text: "SigmaOS", tier: "tooclever" },
        { text: "Arch Linux", tier: "schooler" },
        { text: "Kali Linux", tier: "schooler" },
        { text: "Ubuntu", tier: "schooler" },
        { text: "Debian", tier: "schooler" },
        { text: "Linux Mint", tier: "schooler" },
        { text: "Fedora", tier: "schooler" },
        { text: "ChromeOS", tier: "schooler" },
        { text: "Gentoo", tier: "rare" },
        { text: "NixOS", tier: "rare" },
        { text: "FreeBSD", tier: "rare" },
        { text: "OpenBSD", tier: "rare" },
        { text: "Tails", tier: "rare" },
        { text: "Qubes OS", tier: "rare" },
        { text: "Alpine Linux", tier: "rare" },
        { text: "Void Linux", tier: "deepcut" },
        { text: "Haiku", tier: "deepcut" },
        { text: "ReactOS", tier: "deepcut" },
        { text: "Plan 9", tier: "deepcut" },
        { text: "SerenityOS", tier: "deepcut" },
        { text: "Redox OS", tier: "deepcut" },
        { text: "Collapse OS", tier: "deepcut" },
        { text: "ToaruOS", tier: "krillion" },
        { text: "Visopsys", tier: "krillion" },
        { text: "MenuetOS", tier: "krillion" },
      ],
    },
  ],
};

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const normalize = (value) =>
  value.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
// Optimal string alignment distance also counts swapped neighbors as one typo.
function typoDistance(left, right) {
  const a = Array.from(left), b = Array.from(right);
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  let older;
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1,
        previous[j - 1] + Number(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        row[j] = Math.min(row[j], older[j - 2] + 1);
    }
    older = previous;
    previous = row;
  }
  return previous[b.length];
}
function closestAnswer(input, answers) {
  if (input.length < 3 || !/\p{L}/u.test(input)) return null;
  let best = null, bestDistance = Infinity;
  for (const answer of answers) {
    const text = normalize(answer.text);
    const limit = Math.min(input.length, text.length) >= 8 ? 2 : 1;
    if (text.length < 4 || Math.abs(text.length - input.length) > limit) continue;
    const distance = typoDistance(input, text);
    if (distance > limit || distance > bestDistance) continue;
    best = distance === bestDistance ? null : answer;
    bestDistance = distance;
  }
  return best;
}
function readLibrary() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (
      saved?.games?.length &&
      saved.games.every(
        (g) =>
          typeof g.name === "string" &&
          g.questions?.length &&
          g.questions.every(
            (q) =>
              typeof q.prompt === "string" &&
              q.answers?.length &&
              q.answers.every(
                (a) =>
                  typeof a.text === "string" && Object.hasOwn(tiers, a.tier),
              ),
          ),
      )
    )
      return saved;
  } catch {
    /* The starter also works when browser storage is unavailable. */
  }
  return { active: sample.id, games: [structuredClone(sample)] };
}
const library = readLibrary();
root.classList.toggle("hide-edit", Boolean(library.hideEdit));
const studioTitle = document.title;
function applyPresentation() {
  root.classList.toggle("presentation", Boolean(library.presentation));
  document.title = library.presentation ? "Krillion" : studioTitle;
}
applyPresentation();
let game =
  library.games.find((g) => g.id === library.active) ?? library.games[0];
let engine,
  draft,
  results = [],
  phase,
  interval,
  roundStart,
  remaining,
  noticeTimer;
function notify(message) {
  $("#notice").textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    $("#notice").textContent = "";
  }, 3200);
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(library));
    return true;
  } catch {
    notify("Browser storage unavailable. This dive lasts for this session.");
    return false;
  }
}
function setPhase(value) {
  phase = root.dataset.phase = value;
}
function stopClock() {
  clearInterval(interval);
}
function initSurface() {
  stopClock();
  engine?.destroy();
  results = [];
  setPhase("intro");
  const count = game.questions.length;
  engine = createDescentEngine(ocean, {
    roundCount: count,
    tagline: game.name.toUpperCase(),
    subline:
      count +
      (count === 1 ? " prompt" : " prompts") +
      (game.timed ? " · 25 seconds each" : " · untimed") +
      " · rarer answers sink deeper",
  });
  engine.intro();
  $(".ds-title").setAttribute("role", "heading");
  $(".ds-title").setAttribute("aria-level", "1");
  controls.innerHTML = `<section class="ds-intro"><div class="ds-intro-inner">
    <details class="ds-howto"><summary>how to play</summary><ul><li>Type one answer for each prompt.</li><li>Every point sinks you 10 metres.</li><li class="author-only">Edit this dive to set its questions, answers and rarity tiers.</li></ul></details>
    <div class="intro-actions"><button class="edit-promo" data-action="edit"><small>Custom dive</small><span class="sprite"><img src="assets/gen/party/puffer-0.png" alt=""></span>Edit this dive</button>
    <button class="ds-begin-btn" data-action="play" aria-label="Play · Begin descent">▼ BEGIN DESCENT ▼</button></div>
    <div class="ds-intro-meta"><span><span class="author-only">Custom </span>Dive #${String(library.games.indexOf(game) + 1).padStart(3, "0")}</span>
    <div class="meta-actions"><button data-action="settings">Settings</button><button data-action="library">My dives</button><button data-action="new">New dive +</button></div></div></div></section>`;
}
function startRound() {
  stopClock();
  const index = results.length;
  setPhase("preview");
  controls.innerHTML = `<div id="answer-correction" class="ds-correction" role="status" aria-live="polite" aria-atomic="true"></div><form class="ds-dock" autocomplete="off"><div class="ds-dock-inner">
    <div class="ds-sonar-wrap"><div class="ds-sonar-scope"><div class="ds-sweep"></div></div><div class="ds-time-digits" aria-label="Time remaining">${game.timed ? 25 : "∞"}</div></div>
    <div class="ds-input-col"><input class="ds-input" aria-label="Your answer" placeholder="type one answer…" maxlength="256" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="send"><div class="ds-fuse"><div class="ds-fuse-fill"></div></div></div>
    <button type="submit" class="ds-dive-btn" disabled>DIVE</button></div></form>`;
  engine.descendToRound(index, game.questions[index].prompt, 1100);
  const input = $(".ds-input");
  const form = $(".ds-dock");
  input.addEventListener("input", () => {
    $("#answer-correction").replaceChildren();
    input.removeAttribute("aria-describedby");
    $(".ds-dive-btn").disabled = !input.value.trim();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (phase !== "answering" || !input.value.trim()) return;
    engine.submitFx(input.getBoundingClientRect());
    submitAnswer(input.value.trim());
  });
  remaining = 25000;
  const currentEngine = engine;
  setTimeout(() => {
    if (engine !== currentEngine || phase !== "preview") return;
    setPhase("answering");
    if (!panel.open && !matchMedia("(pointer: coarse)").matches)
      input.focus({ preventScroll: true });
    resumeClock();
  }, 1150);
}
function resumeClock() {
  if (phase !== "answering" || !game.timed || panel.open) return;
  stopClock();
  roundStart = performance.now();
  const initial = remaining;
  interval = setInterval(() => {
    remaining = Math.max(0, initial - (performance.now() - roundStart));
    $(".ds-time-digits").textContent = Math.ceil(remaining / 1000);
    $(".ds-fuse-fill").style.transform = "scaleX(" + remaining / 25000 + ")";
    engine.setUrgency(1 - remaining / 25000);
    if (remaining === 0) submitAnswer($(".ds-input").value.trim(), true);
  }, 80);
}

async function checkAnswerWithAI(question, answer) {
  const response = await fetch(
    "https://larpsoc-krillion-ai.mukherr.workers.dev",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        question,
        answer
      }),
      signal: AbortSignal.timeout(10000)
    }
  );

  if (!response.ok) {
    throw new Error("AI unavailable");
  }

  const data = await response.json();

  if (data.valid === false) {
    return null;
  }

  if (
    data.valid !== true ||
    !Object.hasOwn(tiers, data.tier)
  ) {
    throw new Error("Invalid AI rating");
  }

  return data.tier;
}

async function submitAnswer(raw, timedOut = false) {
  const q = game.questions[results.length];
  const input = normalize(raw);
  let match = q.answers.find((a) => normalize(a.text) === input);
  if (!match) {
    match = closestAnswer(input, q.answers);
    if (match && !timedOut && library.previewCorrections !== false) {
      const field = $(".ds-input");
      field.value = match.text;
      field.setAttribute("aria-describedby", "answer-correction");
      $("#answer-correction").innerHTML = `<div class="ds-preview-pill ds-px ds-correction-panel"><span class="ds-correction-change">“${escape(raw)}” <span class="ds-correction-arrow">→</span> <b>“${escape(match.text)}”</b></span><span class="ds-correction-hint">submit again to confirm · or edit</span></div>`;
      field.focus({ preventScroll: true });
      return;
    }
  }
  if (!match && !timedOut && raw) {
    stopClock();
    setPhase("checking");

    const field = $(".ds-input");
    const button = $(".ds-dive-btn");
    const currentEngine = engine;

    field.disabled = true;
    button.disabled = true;
    button.textContent = "...";

    $("#answer-correction").textContent =
      "Checking your answer...";

    try {
      const aiTier = await checkAnswerWithAI(
        q.prompt,
        raw
      );

      if (engine !== currentEngine ||
          phase !== "checking") return;

      if (aiTier) {
        match = {
          text: raw,
          tier: aiTier
        };
      }
    } catch (error) {
      if (engine !== currentEngine ||
          phase !== "checking") return;

      field.disabled = false;
      button.disabled = false;
      button.textContent = "DIVE";

      $("#answer-correction").textContent =
        "AI unavailable. Please try again.";

      setPhase("answering");
      resumeClock();
      return;
    }

    field.disabled = false;
    button.disabled = false;
    button.textContent = "DIVE";

    $("#answer-correction").textContent = "";

    setPhase("answering");

    if (!match) {
      resumeClock();
    }
  }
  if (!match && !timedOut) {
    const field = $(".ds-input");

    $("#answer-correction").innerHTML = `
      <div class="ds-preview-pill ds-px ds-correction-panel">
        <span style="color: #ff7777">
          Incorrect answer. Try again!
        </span>
      </div>
    `;

    field.value = "";
    $(".ds-dive-btn").disabled = true;
    field.focus({ preventScroll: true });

    return;
  }
  stopClock();
  engine.setUrgency(0);
  const tier = match ? tiers[match.tier] : null;
  const points = tier?.score ?? 0;
  const total = results.reduce((sum, r) => sum + r.points, points);
  const outcome = {
    answerText: match?.text ?? raw,
    tier: tier?.id ?? null,
    points,
    newScore: total,
    sub:
      tier?.blurb ??
      (raw ? "Never made it onto the reef." : "The clock beat you to it."),
  };
  results.push(outcome);
  setPhase("feedback");
  controls.replaceChildren();
  const currentEngine = engine;
  engine.plunge(outcome, () => {
    if (engine !== currentEngine || phase !== "feedback") return;
    const finished = results.length === game.questions.length;
    controls.innerHTML = `<div class="ds-next-wrap"><button class="ds-next-btn" data-action="${finished ? "finish" : "next"}">${finished ? "SURFACE ▲" : "DESCEND ▼"}</button></div>`;
  });
}
function finish() {
  engine.finale();
  setPhase("done");
  const total = results.reduce((sum, r) => sum + r.points, 0);
  controls.innerHTML = `<section class="ds-done"><div class="ds-done-inner">
    <div class="result-score" aria-label="Score ${total} of ${results.length * 100}"><strong>${total}</strong><span>-${(total * 10).toLocaleString()}m</span></div>
    <div class="result-section"><h2>THE CATCH</h2><span>${escape(game.name)}</span></div>
    ${results
      .map(
        (
          r,
          i,
        ) => `<details class="catch"><summary><span>${i + 1}</span>${r.tier ? `<img src="assets/tiers/${r.tier}.png" width="22" height="22" alt="${escape(tiers[r.tier].name)}">` : "<span>—</span>"}<div><small>${escape(game.questions[i].prompt)}</small><strong>${escape(r.answerText || "No answer")}</strong></div><b style="color:var(--tier-${r.tier ?? "miss"})">${r.points}</b></summary>
    <div class="accepted">${game.questions[i].answers.map((a) => `<p>${escape(a.text)} <span>${escape(tiers[a.tier].name)} · ${tiers[a.tier].score}</span></p>`).join("")}</div></details>`,
      )
      .join("")}
    <div class="result-actions"><button class="btn-descend" data-action="replay">PLAY AGAIN</button><button class="btn-quiet" data-action="home">BACK TO SURFACE</button></div></div></section>`;
}
function openDialog(title, body, footer = "") {
  stopClock();
  panel.innerHTML = `<header><h2 id="panel-title">${title}</h2><button type="button" class="close" aria-label="Close dialog" data-action="close">×</button></header>${body}${footer}`;
  if (!panel.open) panel.showModal();
}
function openSettings() {
  openDialog("Settings", `<div class="panel-body settings-list"><label><input id="preview-corrections" type="checkbox" ${library.previewCorrections !== false ? "checked" : ""}> Preview answer corrections before scoring</label><label><input id="presentation" type="checkbox" ${library.presentation ? "checked" : ""}> Presentation mode · hide Studio branding and controls</label><label><input id="hide-edit" type="checkbox" ${library.hideEdit ? "checked" : ""}> Hide “Edit this dive” button</label></div>`);
}
panel.addEventListener("change", (event) => {
  if (event.target.id === "preview-corrections") {
    library.previewCorrections = event.target.checked;
    persist();
    return;
  }
  if (event.target.id === "presentation") {
    library.presentation = event.target.checked;
    applyPresentation();
    persist();
    return;
  }
  if (event.target.id !== "hide-edit") return;
  library.hideEdit = event.target.checked;
  root.classList.toggle("hide-edit", library.hideEdit);
  persist();
});
function openLibrary() {
  const rows = library.games
    .map(
      (
        g,
        i,
      ) => `<div class="library-row"><div><h3>${escape(g.name)}</h3><p class="muted">${g.questions.length} prompt${g.questions.length === 1 ? "" : "s"} · ${g.timed ? "25s each" : "untimed"}</p></div>
    <div class="library-actions"><button class="quiet" data-action="edit-saved" data-index="${i}">Edit</button><button class="small-action" data-action="play-saved" data-index="${i}">Play</button></div></div>`,
    )
    .join("");
  openDialog(
    "My dives",
    `<div class="panel-body">${rows}</div>`,
    '<footer><span class="muted">Saved in this browser</span><button class="primary" data-action="new">New dive +</button></footer>',
  );
}
const blankQuestion = () => ({
  prompt: "",
  answers: [{ text: "", tier: "krillion" }],
});
function editGame(g) {
  draft = g
    ? structuredClone(g)
    : {
        id: crypto.randomUUID(),
        name: "",
        timed: true,
        questions: [blankQuestion()],
      };
  renderEditor();
}
function renderEditor(focusSelector, scrollTop = 0) {
  const questions = draft.questions
    .map(
      (q, i) => `<fieldset data-q="${i}"><legend>Prompt ${i + 1}</legend>
    <label class="field">Question<textarea required maxlength="240" name="prompt" placeholder="Name something…">${escape(q.prompt)}</textarea></label>
    <div class="answer-grid captions" aria-hidden="true"><span>Accepted answer</span><span>Rarity · points</span></div>
    ${q.answers
      .map(
        (
          a,
          j,
        ) => `<div class="answer-grid" data-a="${j}"><input name="answer" aria-label="Prompt ${i + 1}, answer ${j + 1}" required maxlength="120" value="${escape(a.text)}" placeholder="Type an answer">
      <select name="tier" aria-label="Rarity of answer ${j + 1}">${Object.values(
        tiers,
      )
        .map(
          (t) =>
            `<option value="${t.id}" ${a.tier === t.id ? "selected" : ""}>${escape(t.name)} · ${t.score}</option>`,
        )
        .join("")}</select>
      ${q.answers.length > 1 ? `<button type="button" class="remove-answer" data-action="remove-answer" aria-label="Remove answer ${j + 1}">×</button>` : ""}</div>`,
      )
      .join("")}
    <div class="edit-actions"><button type="button" class="text-btn" data-action="add-answer">+ Add answer</button>${draft.questions.length > 1 ? '<button type="button" class="text-btn remove-q" data-action="remove-question">Remove prompt</button>' : ""}</div></fieldset>`,
    )
    .join("");
  openDialog(
    "Dive editor",
    `<form id="editor"><div class="panel-body"><label class="field">Dive title<input name="title" required maxlength="64" value="${escape(draft.name)}" placeholder="Give your dive a title"></label>
    <label><input name="timed" type="checkbox" ${draft.timed ? "checked" : ""}> 25-second timer</label>${questions}
    <button type="button" class="small-action" data-action="add-question">+ Add prompt</button></div>
    <footer><button type="submit" class="quiet" value="save">Save dive</button><button type="submit" class="primary" value="play">Save &amp; play</button></footer></form>`,
  );
  $(".panel-body", panel).scrollTop = scrollTop;
  if (focusSelector) $(focusSelector, panel)?.focus();
}
function readDraft() {
  const form = $("#editor");
  draft.name = form.elements.title.value;
  draft.timed = form.elements.timed.checked;
  draft.questions = [...form.querySelectorAll("fieldset")].map((el) => ({
    prompt: $("textarea", el).value,
    answers: [...el.querySelectorAll("[data-a]")].map((row) => ({
      text: $("input", row).value,
      tier: $("select", row).value,
    })),
  }));
}
function saveDraft(event) {
  event.preventDefault();
  readDraft();
  const form = event.target;
  for (const field of form.querySelectorAll("input[required],textarea")) {
    field.value = field.value.trim();
    if (!field.reportValidity()) return;
  }
  for (const group of form.querySelectorAll("fieldset")) {
    const seen = new Set();
    for (const field of group.querySelectorAll("[name=answer]")) {
      const text = normalize(field.value);
      if (seen.has(text)) {
        field.setCustomValidity("Use a different answer for each rarity.");
        field.reportValidity();
        return;
      }
      seen.add(text);
    }
  }
  readDraft();
  const i = library.games.findIndex((g) => g.id === draft.id);
  if (i === -1) library.games.push(draft);
  else library.games[i] = draft;
  game = draft;
  library.active = game.id;
  const saved = persist();
  panel.close();
  initSurface();
  if (event.submitter?.value === "play") startRound();
  else if (saved) notify("Dive saved.");
}
panel.addEventListener("submit", saveDraft);
panel.addEventListener("input", (e) => {
  if (e.target.setCustomValidity) e.target.setCustomValidity("");
});
panel.addEventListener("close", resumeClock);
$("#menu").addEventListener("click", () => {
  if (phase === "intro" || phase === "done") {
    if (library.presentation) openSettings();
    else openLibrary();
  }
  else
    openDialog(
      "Dive menu",
      '<div class="panel-body"><p>Return to the surface to leave this run.</p></div>',
      '<footer><button class="quiet" data-action="home">Leave dive</button><button class="primary" data-action="close">Resume</button></footer>',
    );
});
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const selected = library.games[Number(button.dataset.index)];
  switch (action) {
    case "close":
      panel.close();
      break;
    case "settings":
      openSettings();
      break;
    case "library":
      openLibrary();
      break;
    case "new":
      editGame(null);
      break;
    case "edit":
      editGame(game);
      break;
    case "edit-saved":
      editGame(selected);
      break;
    case "play-saved":
      game = selected;
      library.active = game.id;
      persist();
      panel.close();
      initSurface();
      startRound();
      break;
    case "play":
    case "next":
      startRound();
      break;
    case "replay":
      initSurface();
      startRound();
      break;
    case "finish":
      finish();
      break;
    case "home":
      if (panel.open) panel.close();
      initSurface();
      break;
    default: {
      if (
        ![
          "add-question",
          "remove-question",
          "add-answer",
          "remove-answer",
        ].includes(action)
      )
        return;
      readDraft();
      const i = Number(button.closest("[data-q]")?.dataset.q);
      let focus;
      const scroll = $(".panel-body").scrollTop;
      if (action === "add-question") {
        draft.questions.push(blankQuestion());
        focus = "fieldset:last-of-type textarea";
      }
      if (action === "remove-question") draft.questions.splice(i, 1);
      if (action === "add-answer") {
        draft.questions[i].answers.push({ text: "", tier: "rare" });
        focus = `[data-q="${i}"] [data-a="${draft.questions[i].answers.length - 1}"] input`;
      }
      if (action === "remove-answer")
        draft.questions[i].answers.splice(
          Number(button.closest("[data-a]").dataset.a),
          1,
        );
      renderEditor(focus, scroll);
    }
  }
});
initSurface();

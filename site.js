const stories = [
  {
    title: "Systems", subtitle: "Project coming soon",
    description: "I got my start supporting Colorado car dealerships. A single ticket could take me from a laptop to a network switch to a user’s access settings.",
    sections: [
      { heading: "Planning for Windows 11", text: "Our team needed to review more than 3,000 computers across multiple dealerships. The inventory lived in N-able exports, and sorting it into reports for individual dealerships took weeks." },
      { heading: "From weeks to seconds", text: "I wrote a Python tool that turned those exports into separate Excel reports in seconds. Each dealership could work from its own list when planning upgrades." }
    ]
  },
  {
    title: "Aerospace", slug: "aerospace", subtitle: "Satellite Manufacturing Analytics",
    cover: "assets/vintage-aerospace.webp", linerColor: "#033385", linerArt: "orbit",
    summary: "As a software engineering intern at ExoTerra, I wrote PostgreSQL queries and built Grafana dashboards that manufacturing teams use daily to trace delays. Our four-person team connected the ordering and production systems.",
    sections: [
      {
        heading: "What we built at ExoTerra",
        text: "During my Colorado School of Mines Field Session, I joined a four-person team for an internship at ExoTerra. Our task was to build dashboards that would help managers understand how their teams spent time and where production was slowing down."
      },
      {
        text: "We started by connecting two legacy systems. The team used one to order parts and the other to track each stage of the build. Until then, someone had to copy order details from one system into the other by hand. We automated that transfer to eliminate copying errors."
      },
      {
        text: "I wrote PostgreSQL queries to measure how long work had been on hold at each production step. In Grafana, I showed managers where a build had stopped so they could follow a delay back to the step that needed attention. ExoTerra’s manufacturing team uses the dashboards daily."
      },
      { illustration: satelliteBreakdown },
      {
        heading: "Could we measure idle time?",
        text: "One request sounded simple. How much time did people spend idle? A run could stay active while someone worked or because they forgot to pause it. Both looked the same in the data."
      },
      {
        text: "I read the API documentation, talked with the company’s software administrators and tested features in a sandbox. Before we promised a chart, I checked whether the API returned the records we’d need to build it."
      },
      {
        text: "We showed how long each run lasted, how much time it spent paused and who last signed off before a pause. If the same name kept coming up, a manager could ask what kept getting in the way. Maybe a part hadn’t arrived, or another team needed the same workstation."
      },
      {
        heading: "When did the wait actually start?",
        text: "For this example, I measure the wait from the pause on the Cells step. The earlier frame approval tells me when the frame passed inspection, but it doesn’t tell me when work stopped. I check for a restart on the same step before treating the wait as complete.",
        illustration: recordTrace
      },
      {
        heading: "How we checked the numbers",
        text: "We tested features in small batches in the sandbox and checked what came through to the dashboard. Our data freshness page showed when we last collected records and when the reporting copy last updated."
      },
      {
        text: "A run could show up as paused before we had its pause history. Our tests checked that the wait stayed unknown in that case. Showing zero minutes would make a missing timestamp look like no wait at all."
      },
      {
        heading: "Which panels are waiting?",
        text: "Try the same check in this fictional dashboard. Open Solar wings, choose Panel C and select the pause on the Cells row. Then compare the four panels and check the sign-offs.",
        illustration: productionHistory,
        demoLabel: "Explore the interactive dashboard"
      },
      {
        heading: "What would help the team finish?",
        text: "Three panels waited for cell inspection. AJ approved the cells on A and D and signed off on C’s frame, so the manager asks AJ about the inspection process."
      },
      {
        text: "The timestamps show a pattern, but only the conversation reveals the cause. AJ explains that two teams share one inspection station. Together, AJ and the manager work out a schedule so each team knows when it can use the station."
      },
      {
        heading: "What this taught me",
        text: "Building the dashboard taught me to recognize the limits of the data I’m working with. The timestamps show where production slowed down. To understand what caused the delay, the manager needs to talk to the team."
      },
      {
        text: "Now, when I start a project, I research what’s possible and what might get in the way. I check how the data was collected, whether I can trust it and how it helps me solve the problem."
      }
    ]
  },
  {
    title: "Education", subtitle: "Project coming soon",
    description: "I’m studying computer science at Colorado School of Mines in Golden, Colorado. I expect to finish my B.S. in May 2027.",
    sections: [
      { heading: "A head start", text: "I earned 18 dual-enrollment credits and an academic honors award at Front Range Community College before coming to Mines." },
      { heading: "Field Session", text: "For my Mines Field Session, I worked with three teammates at ExoTerra. We connected two systems that tracked different parts of satellite manufacturing, from the original order to the individual steps on the production floor." }
    ]
  },
  {
    slug: "noras-games",
    cover: "assets/vintage-noras-games.webp?v=cards2", linerColor: "#131313", linerArt: "deal",
    title: "Nora’s Games", subtitle: "Real-Time Multiplayer Platform",
    description: "My partner and I live 2,000 miles apart. Nerts is one of our favorite card games, so I built Nora’s Games to give us a place to play together online.",
    summary: "I built this multiplayer Nerts game on my own with MongoDB, Express, React and Node.js (MERN) and deployed it on Render.",
    sections: [{illustration: noraStory}],
    url: "https://noras-games.com",
    linkLabel: "Play live ↗"
  },
  {
    slug: "hand-dryer",
    cover: "assets/vintage-hand-dryer.webp", linerColor: "#fbbb02", linerArt: "airflow",
    title: "Hand Dryer", subtitle: "Embedded Controls · Arduino & C++",
    summary: "I programmed an Arduino Uno in C++ to respond to a hand approaching the dryer. I first used LEDs to represent the door motor, fan and cleaning light. On the assembled prototype, motion opened the door and the Arduino switched on the fan.",
    sections: [
      {illustration: dryerResearch},
      {illustration: dryerControls},
      {illustration: dryerStory},
      {illustration: dryerTour, demoLabel: "Try the 3D dryer"}
    ]
  }
];

const reader = document.querySelector("#reader");
const folio = reader.querySelector(".folio");
const hinge = reader.querySelector(".hinge");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const library = new Map();
let returnFocus;
const colors = ["#115540", "#193aba", "#ed5125", "#211f22", "#f1b732"];

function registerBooks(items, type) {
  const offset = library.size;
  return items.map((item, index) => {
    const i = offset + index;
    const key = type + "/" + encodeURIComponent(item.slug || item.title.toLowerCase().replace(/\s+/g, "-"));
    const card = document.createElement("button");
    card.className = "volume";
    card.setAttribute("aria-label", "Open " + item.title);
    card.setAttribute("aria-haspopup", "dialog");
    const cover = document.createElement("span");
    cover.className = "jacket";
    cover.dataset.design = i % colors.length;
    cover.style.setProperty("--ink", colors[i % colors.length]);
    card.style.setProperty("--ink", colors[i % colors.length]);
    if (item.cover) {
      const artwork = new Image();
      artwork.alt = "";
      artwork.onerror = () => {
        drawFallback(cover, item);
        arrangeShelf();
      };
      artwork.src = item.cover;
      cover.append(artwork);
    } else {
      drawFallback(cover, item);
    }
    card.append(cover);
    library.set(key, {item, card, cover});
    card.onclick = () => openFromPage(key, card);
    return card;
  });
}

function drawFallback(cover, item) {
  cover.innerHTML = '<span class="imprint"><img src="mark.svg" alt="">Julia DeLorenzo <em></em></span><b></b><small></small><span class="pattern"></span>';
  cover.querySelector("b").textContent = item.title;
  cover.querySelector("b").style.fontSize = Math.max(5, Math.min(15, 143 / item.title.length)) + "cqw";
  cover.querySelector("small").textContent = (item.subtitle || "Selected project").replace(" · ", "\n");
  const art = cover.querySelector(".pattern");
  if (item.image) {
    const photo = new Image();
    photo.alt = "";
    photo.src = item.image;
    art.append(photo);
  } else {
    for (let n=0; n<16; n++) {
      const line = document.createElement("i");
      line.style.setProperty("--n", n);
      art.append(line);
    }
  }
}

function appendText(parent, tag, value) {
  const el = document.createElement(tag);
  el.textContent = value;
  parent.append(el);
  return el;
}

function satelliteBreakdown() {
  const scene = document.createElement("div");
  scene.className = "satellite-scene";
  scene.innerHTML = `
    <figure>
      <canvas width="1680" height="1200" role="img" aria-label="The satellite body fades away. Its two solar wings separate into four panels, with solar cells lifting away from each frame."></canvas>
      <figcaption>
        <div>
          <small>01 &nbsp; / &nbsp; A fictional build</small>
          <h3>One satellite. Six months.</h3>
          <p>A production manager has six months to deliver a satellite. Each of its two solar wings needs two panels, so the manager orders enough frames, solar cells and connectors for four panels.</p>
          <div class="wing-order"><span aria-hidden="true"><i></i><i></i><i></i><i></i></span>4 panels · 2 wings</div>
        </div>
        <div>
          <small>02 &nbsp; / &nbsp; The project</small>
          <h3>When is a panel ready?</h3>
          <p>The production system imports data from the order tracking system. It uses that data to create an inspection <strong>procedure</strong> and a separate <strong>run</strong> for each panel. Every panel must pass the same three checks.</p>
          <ol><li>Check the frame</li><li>Inspect the cells</li><li>Test the connections</li></ol>
        </div>
        <div>
          <small>03 &nbsp; / &nbsp; The runs</small>
          <h3>Same checks, different progress</h3>
          <p>Each run records a technician’s progress through the checks for one panel. The manager can see who signed off and when work paused. Panels A and B have both passed two checks. Only B is still moving.</p>
          <div class="wing-pair">
            <span>Panel A <b>2 of 3 checks</b> <em>Ⅱ Paused</em></span>
            <span>Panel B <b>2 of 3 checks</b> <em>▶ Running</em></span>
          </div>
        </div>
      </figcaption>
    </figure>`;
  const figure = scene.querySelector("figure");
  const captions = scene.querySelectorAll("figcaption > div");
  const ctx = scene.querySelector("canvas").getContext("2d");
  const frames = new Image();
  const clamp = value => Math.max(0, Math.min(1, value));
  function ease(value) {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  }
  // The Blender sheet stores the body, one frame and twelve individual cells at 4x.
  function drawPanels(progress) {
    const fade = ease(progress / .24);
    const rows = ease((progress - .24) / .3);
    const spread = ease((progress - .24) / .48);
    const lift = ease((progress - .42) / .42);
    const scale = 1 + .61 * spread;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 840, 600);
    ctx.imageSmoothingQuality = "high";
    function part(x, y, width, height, dx, dy) {
      ctx.drawImage(frames, x * 4, y * 4, width * 4, height * 4, dx, dy, width, height);
    }
    if (fade < 1) {
      ctx.globalAlpha = 1 - fade;
      part(280, 0, 280, 600, 280, 0);
      ctx.globalAlpha = 1;
    }

    // Project the physical spacing along the camera's two screen axes.
    for (const [position, column] of [[-3.91, -1], [-2.36, 1], [2.36, -1], [3.91, 1]]) {
      const x = 420 + position * 78.51;
      const y = 300 + position * 11.22;
      const targetX = 420 + column * 141 + 14 * lift;
      const targetY = (position < 0 ? 151 : 449) - 14 * lift;
      ctx.save();
      ctx.translate(x + (targetX - x) * spread, y + (targetY - y) * rows);
      ctx.scale(scale, scale);
      part(120, 184, 154, 168, -77, -84);
      // Clip the cells' cast shadows to the tilted backing plate.
      if (lift > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-60, -62);
        ctx.lineTo(55, -46);
        ctx.lineTo(55, 67);
        ctx.lineTo(-60, 51);
        ctx.clip();
        ctx.fillStyle = "rgba(9, 22, 43, .42)";
        ctx.filter = `blur(${2 + 8 * lift}px)`;
        ctx.beginPath();
        for (let col = 0; col < 3; col++) {
          for (let row = 0; row < 4; row++) {
            const [x, y] = cellPosition(col, row);
            ctx.rect(x - 16 + lift * 8, y - 11 + lift * 5, 33, 24);
          }
        }
        ctx.fill();
        ctx.restore();
      }
      function cellPosition(col, row) {
        return [
          (col - 1) * (35.8 + 7 * lift) - 3.14 - 18 * lift,
          (row - 1.5) * (26.17 + 6 * lift) + (col - 1) * 5.12 + 4.04 + 19 * lift
        ];
      }
      for (let col = 0; col < 3; col++) {
        for (let row = 0; row < 4; row++) {
          const [dx, dy] = cellPosition(col, row);
          part(586 + col * 64, 180 + row * 64, 48, 40, dx - 24, dy - 20);
        }
      }
      ctx.restore();
    }
  }
  let last = -1;
  scene.scrub = () => {
    const bounds = scene.getBoundingClientRect();
    const distance = bounds.height - figure.getBoundingClientRect().height;
    const pinnedTop = parseFloat(getComputedStyle(figure).top);
    const pinned = Number.isFinite(pinnedTop) && distance > 0;
    const offset = pinned ? pinnedTop - bounds.top : 0;
    const progress = pinned ? clamp(offset / distance) : 1;
    // Slide into the left column on approach, before the first parts separate.
    const arrival = clamp(1 + offset / (reader.clientHeight * .44));
    figure.style.setProperty("--arrival", ease(arrival));
    // Let the final explanation travel up with the article after a short hold.
    const stage = progress < .42 ? 0 : progress < .84 ? 1 : 2;
    captions.forEach((caption, i) => caption.classList.toggle("current", stage === i));
    const pose = Math.min(progress, .84);
    if (!frames.naturalWidth || pose === last) return;
    last = pose;
    drawPanels(pose);
  };
  frames.onload = scene.scrub;
  frames.src = "assets/satellite.webp";
  return scene;
}

function fictionalProduction() {
  const steps = ["Frame", "Cells", "Connections"];
  const snapshot = 120;
  // Events are minutes after 09:00, grouped by inspection step.
  const runs = [
    { id:"A", complete:[20,80], signedBy:["Jake","AJ"], pauses:[[1,40,60],[2,100]] },
    { id:"B", complete:[55,80], signedBy:["Jake","Luka"], pauses:[[2,85,110]] },
    { id:"C", complete:[30], signedBy:["AJ"], pauses:[[1,55]] },
    { id:"D", complete:[10,60,110], signedBy:["Jake","AJ","Luka"], pauses:[[1,20,40]] }
  ];
  const time = minute => Math.floor(9 + minute / 60) + ":" + String(minute % 60).padStart(2,"0");
  return {steps, snapshot, runs, time};
}

function recordTrace() {
  const {steps, snapshot, runs, time} = fictionalProduction();
  const panel = runs.find(run => run.id === "C");
  const [,start] = panel.pauses.find(([step]) => steps[step] === "Cells");
  const frame = panel.complete[0];
  const figure = document.createElement("figure");
  figure.className = "record-trace";
  appendText(figure, "figcaption", "From order to dashboard · Fictional example");
  const list = appendText(figure, "ol", "");
  const stages = [
    ["Order record", "Two solar wings need four panels. The order lists frames, cells and connectors."],
    ["Production record", `Each panel gets a run. ${panel.signedBy[0]} approved Panel C’s frame at ${time(frame)}. Cell inspection paused ${start - frame} minutes later at ${time(start)}.`],
    ["PostgreSQL query", `Panel C has no restart for Cells. Counting from the frame approval would give ${snapshot - frame} minutes. Instead, subtract the pause time from the ${time(snapshot)} snapshot.`],
    ["Grafana display", `Panel C · Cells · ${snapshot - start} minutes waiting so far.`]
  ];
  for (const [label, detail] of stages) {
    const row = appendText(list, "li", "");
    appendText(row, "strong", label);
    appendText(row, "span", detail);
  }
  const details = appendText(figure, "details", "");
  appendText(details, "summary", "View example SQL query");
  appendText(details, "div", "Fictional PostgreSQL example for Panel C. With no restart recorded for Cells, COALESCE uses the snapshot time to calculate the wait so far.");
  const code = appendText(details, "pre", "");
  appendText(code, "code", `WITH cells AS (
  SELECT
    TIME '${time(frame)}' AS frame_approved,
    TIME '${time(start)}' AS paused,
    NULL::time AS restarted,
    TIME '${time(snapshot)}' AS snapshot
)
SELECT
  EXTRACT(EPOCH FROM
    (snapshot - frame_approved)
  ) / 60 AS since_approval_min,
  EXTRACT(EPOCH FROM
    (COALESCE(restarted,
              snapshot) - paused)
  ) / 60 AS minutes_waiting
FROM cells;`);
  appendText(details, "div", `Result: ${snapshot - frame} minutes since approval, ${snapshot - start} minutes waiting. The first ${start - frame} minutes came before the pause.`);
  return figure;
}

function productionHistory() {
  const {steps, snapshot, runs, time} = fictionalProduction();
  const status = run => run.complete.length === steps.length ? "Finished"
    : run.pauses.some(([, , end]) => !end) ? "Paused" : "Running";
  const demo = document.createElement("div");
  demo.className = "inspection";
  demo.setAttribute("role", "region");
  demo.setAttribute("aria-labelledby", "inspection-label");
  const views = ["Overview", "Runs", "Timeline", "Pause share", "Wait times", "Sign-offs"];
  const icons = [
    "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
    "M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",
    "M2 12h5l3-8 4 16 3-8h5",
    "M12 3a9 9 0 1 0 9 9h-9ZM15 3v6h6a9 9 0 0 0-6-6Z",
    "M12 7v5l4 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0",
    "M5 3h14v18H5ZM8 12l3 3 5-6"
  ];
  const count = label => runs.filter(run => status(run) === label).length;
  demo.innerHTML = `
    <div class="inspection-guide" aria-live="polite" aria-atomic="true">
      <div class="inspection-label" id="inspection-label">Interactive dashboard · Fictional data</div>
      <div class="view-progress"></div>
      <h4 tabindex="-1"></h4>
      <p></p>
      <div class="guide-action"></div>
    </div>
    <div class="dashboard-window">
      <div class="window-title"><span aria-hidden="true"></span><div class="window-tab"><svg aria-hidden="true" viewBox="0 0 18 18"><circle cx="9" cy="9" r="3"/><ellipse cx="9" cy="9" rx="9" ry="4" transform="rotate(-35 9 9)" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>Satellite production <b aria-hidden="true">×</b></div></div>
      <ol class="window-steps" aria-label="Dashboard progress">
        ${views.map((label,i) => `<li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[i]}"/></svg>${label}</li>`).join("")}
      </ol>
      <div class="inspection-display">
        <div class="dashboard-view">
          <div class="build-title">Satellite overview</div>
          <div class="build-subtitle">Solar panel inspections · 11:00</div>
          <dl class="build-stats">
            <div data-status="Finished"><dt>Ready</dt><dd>${count("Finished")}</dd></div>
            <div data-status="Running"><dt>Running</dt><dd>${count("Running")}</dd></div>
            <div data-status="Paused"><dt>Paused</dt><dd>${count("Paused")}</dd></div>
          </dl>
          <dl class="build-overview">
            <div><dt>Body</dt><dd>✓ Ready</dd></div>
            <div><dt>Instruments</dt><dd>✓ Ready</dd></div>
            <div><dt>Communications</dt><dd>✓ Ready</dd></div>
          </dl>
          <button class="open-wings">Solar wings <span>${count("Finished")} of ${runs.length} panels ready →</span></button>
        </div>
        <div class="dashboard-view" hidden>
          <button class="paused-only" aria-pressed="false">Show paused only</button>
          <div class="run-grid" aria-hidden="true"><span>Run</span><span>Status</span><span>Steps</span><span>Latest</span></div>
          <div class="run-list" role="group" aria-label="Open a run timeline"></div>
          <div class="run-hint">Latest shows the last event recorded by 11:00.</div>
        </div>
        <div class="dashboard-view" hidden>
          <div class="run-title"></div>
          <div class="history-plot"></div>
          <div class="event-record" role="status"></div>
          <div class="run-hint">Ⅱ Pause &nbsp; ▶ Restart &nbsp; ✓ Approval</div>
        </div>
        <div class="dashboard-view" hidden>
          <div class="pause-share">
            <div class="run-title">Pause time by last sign-off</div>
            <div class="share-rings" aria-hidden="true"></div>
            <table>
              <caption>Fictional emails · Shares rounded to the nearest percent as of 11:00</caption>
              <thead><tr><th>Last sign-off</th><th></th><th>All runs</th></tr></thead>
              <tbody></tbody>
            </table>
          </div>
        </div>
        <div class="dashboard-view" hidden>
          <figure class="cell-waits">
            <figcaption>Time waiting for cell inspection as of 11:00</figcaption>
            <dl></dl>
          </figure>
        </div>
        <div class="dashboard-view" hidden>
          <table class="signoffs">
            <caption>Cell inspection history</caption>
            <thead><tr><th>Run</th><th>Paused</th><th>Resumed</th><th>Sign-off</th></tr></thead>
            <tbody></tbody>
          </table>
        </div>
        <div class="view-moves"><button class="previous-view"></button><button class="next-view"></button></div>
      </div>
    </div>`;
  const find = selector => demo.querySelector(selector);
  const pages = demo.querySelectorAll(".dashboard-view");
  let selected;
  const cellStep = steps.indexOf("Cells");
  let pauseSelected;
  let page = 0;
  let pausedOnly = false;
  let eventGuide;
  const next = find(".next-view");
  const prev = find(".previous-view");

  function guidance() {
    if (page === 0) {
      return ["What’s left to build?", "This is what a manager sees before the morning meeting. Only one of the four solar panels is ready.", "Click Solar wings to check all four panels."];
    }
    if (page === 1) {
      return pausedOnly
        ? ["Which pause started first?", "Panel A stopped at 10:40. Panel C stopped at 9:55.", "Click Panel C to see where work stopped."]
        : ["Which panels are waiting?", "A and B have both passed two checks, but only one is paused.", "Click “Show paused only” to find the panels on hold."];
    }
    if (page === 2) {
      const title = "Panel " + selected.id + " · Timeline";
      if (pauseSelected) return [title, eventGuide, "Click Compare pauses to see this run alongside the whole procedure.", "Compare pauses →"];
      return [title, eventGuide, selected.id === "C"
        ? "Click the pause symbol (Ⅱ) on the Cells row to check the wait time."
        : "Click a pause (Ⅱ) to explore this run, or click Runs to find Panel C."];
    }
    if (page === 3) {
      return [
        "How does this run compare?",
        "Compare pause time for Panel " + selected.id + " (left) with all four panels (right). Each color shows who signed off last before a pause. The sign-off alone can’t explain the delay or assign blame.",
        "Click Timeline to review the events or Wait times to compare panels.",
        "Wait times →"
      ];
    }
    if (page === 4) {
      return [
        "Did other panels have to wait, too?",
        "A and D waited equally long for cell inspection. B had no recorded wait at this step. C has the longest wait and is still paused.",
        "Click Sign-offs to see who approved the earlier inspections.",
        "Sign-offs →"
      ];
    }
    return ["Who can explain the delay?", "AJ was the last person to sign off on Panel C before the pause and approved the cell inspections on A and D.", "Click Morning meeting to see how the manager and AJ resolve the delay.", "Morning meeting →"];
  }

  function explain() {
    const [title, text, instruction, action] = guidance();
    find(".inspection-guide h4").textContent = title;
    find(".inspection-guide p").textContent = text;
    find(".guide-action").textContent = instruction;
    next.hidden = !action;
    next.textContent = action || "";
  }

  function show(index) {
    page = index;
    if (page === 3) showPauseShare();
    pages.forEach((el,i) => el.hidden = i !== page);
    demo.querySelectorAll(".window-steps li").forEach((el,i) => el.setAttribute("aria-current", i === page ? "step" : "false"));
    find(".view-progress").textContent = (page + 1) + " of " + views.length + " · " + views[page];
    prev.hidden = page === 0;
    prev.textContent = page ? "← " + views[page-1] : "";
    explain();
    if (!demo.isConnected) return;
    find(".inspection-guide h4").focus({preventScroll:true});
    revealDashboard();
  }
  function revealDashboard() {
    const rect = demo.getBoundingClientRect();
    if (rect.top < 62 || rect.bottom > reader.clientHeight) {
      reader.scrollTo({top:reader.scrollTop + rect.top - 66,behavior:"instant"});
    }
  }
  // Keep the explanation onscreen even when the user entered midway down a view.
  demo.addEventListener("click", e => {
    if (e.isTrusted && e.target.closest(".dashboard-view button")) revealDashboard();
  });
  find(".open-wings").onclick = () => show(1);
  prev.onclick = () => show(page-1);
  next.onclick = () => {
    if (page < views.length-1) {
      show(page+1);
      return;
    }
    const heading = demo.nextElementSibling;
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    reader.scrollTo({top:reader.scrollTop + heading.getBoundingClientRect().top - 86,behavior:reduced.matches ? "instant" : "smooth"});
  };
  const rows = runs.map(run => {
    const row = document.createElement("button");
    row.className = "run-grid";
    row.dataset.status = status(run);
    const latest = Math.max(...run.complete, ...run.pauses.flatMap(([, ...times]) => times));
    row.setAttribute("aria-label", `Open Panel ${run.id} timeline, ${status(run)}, ${run.complete.length} of 3 steps complete, last event at ${time(latest)}`);
    row.innerHTML = `<strong>Panel ${run.id}</strong><span>${status(run)}</span>
      <span><i style="--done:${run.complete.length / steps.length * 100}%"></i>${run.complete.length}/3</span>
      <span>${time(latest)} →</span>`;
    row.onclick = () => { inspect(run); show(2); };
    find(".run-list").append(row);
    return row;
  });
  const filter = find(".paused-only");
  filter.onclick = () => {
    pausedOnly = !pausedOnly;
    filter.setAttribute("aria-pressed", pausedOnly);
    rows.forEach((row,i) => row.hidden = pausedOnly && status(runs[i]) !== "Paused");
    explain();
  };
  const priorCheck = (run, start) => run.complete.findLastIndex(minute => minute < start);

  function showPauseShare() {
    const chart = find(".pause-share");
    const rings = chart.querySelector(".share-rings");
    const body = chart.querySelector("tbody");
    rings.replaceChildren();
    body.replaceChildren();
    chart.querySelector("th:nth-child(2)").textContent = "Panel " + selected.id;

    const groups = new Map();
    const totals = [0, 0];
    for (const run of runs) {
      for (const [,start,end] of run.pauses) {
        const signer = run.signedBy[priorCheck(run, start)];
        const minutes = (end ?? snapshot) - start;
        if (!groups.has(signer)) groups.set(signer, [0, 0]);
        const values = groups.get(signer);
        if (run === selected) {
          values[0] += minutes;
          totals[0] += minutes;
        }
        values[1] += minutes;
        totals[1] += minutes;
      }
    }

    const colors = {AJ:"#6ee1ad", Jake:"#f6c65b"};
    const segments = [[], []];
    const offsets = [0, 0];
    for (const [signer, values] of [...groups].sort((a,b) => b[1][1] - a[1][1])) {
      const color = colors[signer] ?? "#83aaff";
      const row = body.insertRow();
      row.style.setProperty("--key",color);
      const email = signer ? signer.toLowerCase() + "@demo.test" : "No prior sign-off";
      appendText(row, "th", email).scope = "row";
      values.forEach((minutes,k) => {
        const share = 100 * minutes / totals[k];
        appendText(row, "td", minutes + " min · " + Math.round(share) + "%");
        if (!minutes) return;
        segments[k].push(color + " " + offsets[k] + "% " + (offsets[k] + share) + "%");
        offsets[k] += share;
      });
    }
    totals.forEach((minutes,k) => {
      const item = appendText(rings,"div", k ? "Procedure · All runs" : "Run · Panel " + selected.id);
      const ring = appendText(item,"b", minutes + " min");
      ring.style.backgroundImage = "conic-gradient(" + segments[k].join(",") + ")";
    });
  }

  function inspect(run) {
    selected = run;
    pauseSelected = false;
    eventGuide = "Each row shows one check. A striped band marks time spent waiting.";
    find(".event-record").hidden = true;
    find(".run-title").textContent = "Panel " + run.id + " · " + run.complete.length + " of 3 checks complete";
    const plot = find(".history-plot");
    plot.innerHTML = '<div class="time-axis"><span>9:00</span><span>10:00</span><span>11:00</span></div>';
    const lanes = steps.map(label => {
      const lane = appendText(plot,"div",label);
      return appendText(lane,"div","");
    });
    const events = [];
    const percent = minute => minute / snapshot * 100 + "%";
    run.pauses.forEach(([i,start,end]) => {
      const band = appendText(lanes[i],"i","");
      band.style.left = percent(start);
      band.style.width = percent((end || snapshot) - start);
      const duration = (end || snapshot) - start;
      const last = priorCheck(run, start);
      const prior = last < 0 ? "No prior sign-off" : `${run.signedBy[last]} approved ${steps[last]} at ${time(run.complete[last])}`;
      const pause = end ? "Paused for " + duration + " min" : "Paused for " + duration + " min as of 11:00";
      const reason = end
        ? `This ${duration}-minute pause ended at ${time(end)}. The next approval shows who completed the step after work resumed.`
        : `The ${["frame check","cell inspection","connection test"][i]} has been on hold for ${duration} minutes. No restart is recorded.`;
      events.push([i,start,"Ⅱ",pause + "\n" + prior,reason]);
      if (end) events.push([i,end,"▶","Resumed",`Work resumed after ${duration} minutes. The striped band shows that wait. The next check mark records when the team approved the step.`]);
    });
    run.complete.forEach((minute,i) => {
      const next = i === steps.length-1 ? "That was the final check. This panel is ready." : "The next check is " + steps[i+1] + ".";
      events.push([i,minute,"✓","Signed off by " + run.signedBy[i],`${run.signedBy[i]} approved this step at ${time(minute)}. ${next}`]);
    });
    events.sort((a,b) => a[1] - b[1]);
    let currentEvent;
    events.forEach(([i,minute,mark,action,guide]) => {
      const pin = appendText(lanes[i],"button",mark);
      const record = time(minute) + " · " + steps[i] + " · " + action;
      pin.style.left = percent(minute);
      pin.setAttribute("aria-label",record);
      pin.setAttribute("aria-pressed","false");
      pin.onclick = () => {
        currentEvent?.setAttribute("aria-pressed","false");
        currentEvent = pin;
        pin.setAttribute("aria-pressed","true");
        find(".event-record").hidden = false;
        find(".event-record").textContent = record;
        eventGuide = guide;
        pauseSelected = mark === "Ⅱ";
        explain();
      };
    });
  }
  const waits = runs.map(run => {
    const pauses = run.pauses.filter(([i]) => i === cellStep);
    const minutes = pauses.reduce((sum,[,start,end]) => sum + (end ?? snapshot) - start, 0);
    return {run, pauses, minutes};
  });
  const longest = Math.max(1, ...waits.map(wait => wait.minutes));
  const chart = find(".cell-waits dl");
  const body = find(".signoffs tbody");
  for (const {run, pauses, minutes} of waits) {
    const waiting = pauses.some(([, ,end]) => end == null);
    const entry = appendText(chart, "div", "");
    appendText(entry, "dt", "Panel " + run.id);
    appendText(entry, "dd", minutes ? minutes + " min" + (waiting ? " · Still waiting" : "") : "No wait");
    entry.style.setProperty("--wait", 100 * minutes / longest + "%");
    if (waiting) entry.className = "waiting";

    for (const [i,start,end] of pauses) {
      const row = body.insertRow();
      appendText(row, "th", "Panel " + run.id).scope = "row";
      appendText(row, "td", time(start));
      appendText(row, "td", end ? time(end) : "Still paused");
      const signed = end && run.complete[i] >= end;
      appendText(row, "td", signed ? run.signedBy[i] + " · " + time(run.complete[i]) : "Pending");
    }
  }
  show(0);
  return demo;
}

function noraStory() {
  const story = document.createElement("div");
  story.className = "nora-story";
  function row(label, heading, text, media) {
    const section = document.createElement("section");
    const copy = document.createElement("div");
    appendText(copy, "small", label);
    appendText(copy, "h3", heading);
    appendText(copy, "p", text);
    section.append(copy, media);
    story.append(section);
    return copy;
  }
  row("01 / Gameplay", "Two players, no turns",
    "We race to empty our Nerts piles, building up shared piles from ace to king. I drew the pixel art so we could tell our decks apart. Watch us play twos on each other’s aces, then follow the blue stack onto the red nine.", noraStack());
  const moves = row("02 / Multiplayer", "Can I play on Nora’s ace?",
    "Yes, if I have the two of the same suit. But we each have our own deck. What if we both try to put our ace of hearts in the same empty spot?", noraMove());
  appendText(moves, "p", "The server uses my account ID to find my seat and checks that my ace is on top. It can only save my move if the board version in MongoDB still matches the one it read. If Nora’s move gets there first, the server reloads the board, sees the spot is taken and leaves my ace in place.");
  const race = document.createElement("details");
  appendText(race, "summary", "See the test and server logic");
  appendText(race, "p", "An automated test sends both moves at once. Either player can win the race. The test reads the saved board to check that only one pile opened and the other player still has an ace on top.");
  appendText(race, "small", "Server pseudocode");
  const example = appendText(race, "pre", "");
  appendText(example, "code", `for each attempt:
  board = loadMatch()
  if !legal(board, move):
    return conflict
  if saveIfVersionMatches(
    board.version, move
  ):
    return success
return conflict`);
  moves.append(race);
  const board = document.createElement("div");
  board.className = "nora-board";
  board.innerHTML = `<div><h3>Can I peek at Nora’s cards?</h3><p>The server checks that I’m in the match and builds a view for my seat. For Nora’s draw pile, it sends only the number of cards left. For her Nerts pile, I also get the face-up card. The cards underneath never reach my browser.</p></div>
    <div><h3>What if I lose Wi-Fi?</h3><p>React retries automatically after a dropped connection. Reconnecting or refreshing loads my latest view of the saved board. If the server stops hearing from me for 30 seconds, it pauses play and gives me up to two minutes to rejoin. If time runs out, neither of us wins.</p></div>`;
  moves.parentElement.append(board);
  row("03 / Friends", "From username to game night",
    "I built a way to find friends by username and exchange requests. Once Nora accepts mine, I can invite her to a private match.", noraFriends());
  const rankings = row("04 / Leaderboard", "Why was I still at zero?",
    "After my first live Quick Match, I had a final score, but my profile and the leaderboard still showed zero games played. The server saved the result but skipped the player totals both screens use.", noraLeaderboard());
  appendText(rankings, "p", "Now one MongoDB transaction saves the result and updates both players’ totals together. Marking the match as counted keeps a retry from adding a second win. In this example, Nora won 15 of her 20 games.");
  const hosting = row("05 / Deployment", "One address for the whole game",
    "I deployed the game on Render’s free tier. Render builds the React app and starts one Node.js service. Express serves the app and its API from the same domain. MongoDB stores the matches separately.", noraDeployment());
  appendText(hosting, "p", "The build succeeded, but the server wouldn’t start. The logs showed Render was looking in the wrong folder. Switching the start command to npm start pointed it to the right file. I also had to configure the database connection on Render.");
  const notes = document.createElement("footer");
  notes.innerHTML = `<div><h3>Development workflow</h3><p>I learned the stack on my own first. When I spotted the missing stats, I shared screenshots with Codex to help debug it. Codex implemented the fix. I reviewed the code and made small edits before pushing. One test forces a save to fail and checks that the match and player totals roll back together.</p></div>
    <div><h3>What’s next</h3><p>I’m revisiting sign-in, the first feature I built. I want to add passkeys, multi-factor authentication, account recovery for lost devices and, of course, more games we love for us to play.</p></div>`;
  story.append(notes);
  return story;
}

function noraMove() {
  const demo = document.createElement("figure");
  demo.className = "nora-move";
  demo.innerHTML = `<div class="nora-table" aria-hidden="true">
    <div>Nora<span></span></div><div>Shared<span></span></div><div>Julia<span></span></div>
      <b class="nora-ace">A♦</b><b class="nora-two">2♦</b>
    </div>
    <figcaption aria-live="polite"></figcaption>
    <div class="nora-actions"><button>← Back</button><small></small><button>Next →</button></div>`;
  const frames = [
    ["Nora starts a pile", "Nora plays the ace of diamonds. I have the two of diamonds ready to play on it."],
    ["Checking my move…", "My React client sends the move. The server checks that the ace is still on top and that my two is the next diamond."],
    ["✓ Move accepted", "The server saves my move and sends each of us an updated view. We both see my two of diamonds on Nora’s ace."]
  ];
  const [back, next] = demo.querySelectorAll("button");
  const caption = demo.querySelector("figcaption");
  const descriptions = frames.map(([title, text]) => {
    const description = appendText(caption, "div", "");
    appendText(description, "strong", title);
    description.append(text);
    return description;
  });
  let index = 0;
  function show(i) {
    index = i;
    demo.dataset.frame = i;
    descriptions.forEach((description, j) => {
      description.style.visibility = i === j ? "visible" : "hidden";
    });
    demo.querySelector("small").textContent = (i+1) + " / " + frames.length;
    back.disabled = !i;
    next.textContent = ["Play 2♦", "See result", "Replay ↻"][i];
  }
  back.onclick = () => show(index-1);
  next.onclick = () => show((index+1) % frames.length);
  show(0);
  return demo;
}

function noraStack() {
  const diagram = document.createElement("figure");
  diagram.className = "nora-panel nora-stack";

  const replay = document.createElement("video");
  replay.src = "assets/nerts-quick.mp4?v=shared";
  replay.poster = "assets/nerts-board.png";
  replay.muted = replay.loop = replay.controls = replay.playsInline = true;
  replay.setAttribute("aria-label", "Sample Nerts replay. Julia and Nora play twos on each other’s aces. Both players fill open work piles from their Nerts piles. Nora plays a red five on a black six. Julia moves a stack of eight, seven and six onto a red nine. Nora empties her pile and wins 14 to 12.");
  diagram.append(replay);
  if (!reduced.matches) {
    const start = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      start.disconnect();
      if (!reduced.matches && reader.open) replay.play().catch(() => {});
    }, {threshold:0.5});
    start.observe(replay);
    reader.addEventListener("close", () => start.disconnect(), {once:true});
  }
  return diagram;
}

function noraFriends() {
  return noraSocial(
    "Friends screen · Demo data",
    "friends",
    "The Friends screen shows username search and Julia’s two demo friends, Nora and Emma."
  );
}

function noraLeaderboard() {
  return noraSocial(
    "Nerts leaderboard · Demo data",
    "leaderboard",
    "Nora ranks first with 15 wins in 20 games, followed by Julia, Emma, Jessie, Ande, Ava, and Rylee."
  );
}

function noraSocial(title, view, alt) {
  const demo = document.createElement("figure");
  demo.className = "nora-panel nora-social";
  const screenshot = "assets/noras-social-demo.png?v=cream";
  appendText(demo, "figcaption", title);
  const crop = appendText(demo, "div", "");
  crop.className = "nora-capture nora-capture-" + view;
  const photo = new Image();
  photo.src = screenshot;
  photo.alt = alt;
  crop.append(photo);
  const footer = appendText(demo, "small", "");
  footer.className = "nora-social-footer";
  const fullSize = appendText(footer, "a", "Full size ↗");
  fullSize.setAttribute("aria-label", "Open full-size Friends and Leaderboard screenshot");
  fullSize.href = screenshot;
  fullSize.target = "_blank";
  fullSize.rel = "noopener";
  footer.append(" · Art by ");
  appendText(footer, "a", "DemChing").href = "https://demching.itch.io/dino-family";
  footer.append(" & ");
  appendText(footer, "a", "ScissorMarks").href = "https://arks.itch.io/dino-characters";
  footer.append(" · ");
  appendText(footer, "a", "CC BY 4.0").href = "https://creativecommons.org/licenses/by/4.0/";
  return demo;
}

function noraDeployment() {
  const diagram = document.createElement("figure");
  diagram.className = "nora-host";
  diagram.innerHTML = `<figcaption>noras-games.com</figcaption>
    <div><strong>React</strong>Player’s browser</div>
    <span aria-hidden="true">↕</span>
    <div><strong>Node.js + Express</strong>Game server on Render</div>
    <span aria-hidden="true">↕</span>
    <div><strong>MongoDB</strong>Saved matches</div>`;
  return diagram;
}

let dryerLibrary;
function loadDryer() {
  if (!dryerLibrary) dryerLibrary = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "assets/hand-dryer-3d.js";
    script.onload = () => resolve(window.DryerKit);
    script.onerror = reject;
    document.head.append(script);
  });
  return dryerLibrary;
}

function dryerControls() {
  const story = document.createElement("div");
  story.className = "dryer-story";
  story.innerHTML = `
    <section class="dryer-row">
      <div>
        <small>02 / Arduino &amp; C++</small>
        <h3>How the sensor controls the dryer</h3>
        <p>I wired a passive infrared (PIR) sensor to the Uno. At first, someone walking past could trigger the dryer. I measured how close I was when the breadboard LEDs changed, turned the sensor’s sensitivity dial and tried again until it picked up motion within about a foot.</p>
        <details class="dryer-code">
          <summary>View Arduino code</summary>
          <p>When the sensor reads HIGH, I set <code>motionDetected</code> to true. Here’s the motion branch from <code>DESIGNFINALCODE.ino</code>.</p>
          <pre><code>  if (motionDetected) {
    // Turn off LEDs
    FastLED.clear();
    // Turn on the blower
    digitalWrite(relayPin, LOW);
  }</code></pre>
          <p>LOW switches the blower relay on. Later in the loop, <code>FastLED.show()</code> sends the cleared colors to the strip. This sketch doesn’t include the countdown.</p>
        </details>
      </div>
      <figure><img src="assets/hand-dryer-sensor-test.png" alt="My test circuit sketch connecting the Uno, breadboard, LEDs and motion sensor."></figure>
    </section>
    <section class="dryer-row reverse">
      <div>
        <small>03 / Prototype test</small>
        <h3>What happens if someone comes back?</h3>
        <p>Watch the purple LEDs as a hand approaches. They switch off immediately. I used them to stand in for the proposed UV-C cleaning cycle.</p>
        <p>Getting the lights to come back on was only half the test. I interrupted a ten-minute cycle at 2:45. After ten seconds without motion, the timer should have had 7:15 left.</p>
        <p>The first run had a timing error. With the Uno connected to my computer, I watched the timer update in the console and timed the cycle independently. After debugging, I saw the countdown resume where it had paused. My report records the retest but doesn’t say what caused the error or which lines I changed.</p>
      </div>
      <figure><video class="vertical" src="assets/hand-dryer-prototype.mp4" controls playsinline preload="metadata" aria-label="Prototype test showing the LEDs switching off as a hand approaches and back on after it leaves"></video></figure>
    </section>
    <section class="dryer-checks">
      <h3>What I verified on the prototype</h3>
      <table>
        <caption>Motion sensor trials · Design report, Table 7, pp. 49–50</caption>
        <thead><tr><th scope="col">Test</th><th scope="col">Expected</th><th scope="col">Observed</th></tr></thead>
        <tbody>
          <tr><th scope="row">Walk past</th><td>Ignore people passing the dryer.</td><td>Passersby triggered the sensor until I adjusted its sensitivity dial to a range of about one foot.</td></tr>
          <tr><th scope="row">Return at 2:45</th><td>Pause the countdown and turn off the LEDs.</td><td>The LEDs went dark as soon as my hand approached. The timer paused.</td></tr>
          <tr><th scope="row">Step away</th><td>After 10 seconds without motion, continue the 10-minute cycle.</td><td>The first run had timing errors. After I debugged the code, the LEDs came back on and the timer resumed where it left off.</td></tr>
        </tbody>
      </table>
      <p>These trials used LEDs to represent the outputs. UV-C disinfection effectiveness remains untested.</p>
    </section>`;
  return story;
}

function dryerTour() {
  const tour = document.createElement("section");
  tour.className = "dryer-story dryer-tour";
  tour.innerHTML = `
    <small>07 / Interactive model</small>
    <h3>Try the dryer in 3D</h3>
    <p>I accelerated the sequence for this simulation. The ten seconds without motion in my prototype test take two seconds here. The ten-minute LED cycle takes eight seconds.</p>
    <figure class="dryer-states">
      <figcaption>How the simulation responds to motion</figcaption>
      <ol role="list">
        <li><strong>Idle</strong>Motion detected</li>
        <li><strong>Opening</strong>Door opens fully</li>
        <li><strong>Drying</strong>Hands leave</li>
        <li><strong>Waiting</strong>Fan runs 2 more seconds<span>Motion → Drying</span></li>
        <li><strong>Closing</strong>Fan off, door shuts<span>Motion → Opening</span></li>
        <li><strong>LED timer</strong>8 seconds total → Idle<span>Motion → Pause and reopen</span></li>
      </ol>
    </figure>
    <p>Choose <b>Play demo</b> to open the door and start the fan. Choose <b>Remove hands</b> to start the wait. The fan stops before the door closes. Only then do the LEDs turn on. When the timer ends, the dryer returns to idle.</p>
    <p>Try <b>Simulate hands</b> during the wait to keep the fan running, or during closing to reopen the door. During the LED cycle, motion turns the lights off, pauses the timer and reopens the door. The countdown resumes once the door closes again.</p>`;
  tour.append(dryerExplorer());
  return tour;
}

function dryerResearch() {
  const story = document.createElement("div");
  story.className = "dryer-story";
  story.innerHTML = `
    <section class="dryer-row">
      <div>
        <small>Colorado School of Mines · Spring 2024</small>
        <h3>What did people think of public hand dryers?</h3>
        <p>In Cornerstone Design I, our team had $100 to prototype a redesign of an everyday product. I asked people how clean public restroom dryers seemed. Their answers led us to investigate where the air blowing onto freshly washed hands comes from.</p>
        <p><a href="assets/Improving-Hand-Dryer-Cleanliness.pdf" download>Download the full paper ↓</a> (PDF, 3 MB)</p>
      </div>
      <figure class="dryer-survey">
        <small>My survey of 39 people</small>
        <strong>1.95 <span>out of 5</span></strong>
        <figcaption>Average rating when I asked how clean public restroom hand dryers seemed.</figcaption>
      </figure>
    </section>
    <section class="dryer-row reverse">
      <div>
        <small>01 / Research</small>
        <h3>Where does the dryer get its air?</h3>
        <p>Dryers draw in room air. Researchers found <a href="https://pubmed.ncbi.nlm.nih.gov/29439992/" target="_blank" rel="noopener">bacteria in dryer airflow ↗</a> and <a href="https://pubmed.ncbi.nlm.nih.gov/32720586/" target="_blank" rel="noopener">bacteria and fungi at eight retail sites ↗</a>. Even <a href="https://www.nature.com/articles/s41598-022-24686-5" target="_blank" rel="noopener">flushing a toilet ↗</a> can send droplets into the air.</p>
        <p>Drying can also scatter bacteria left on hands. The chart compares three methods in a lab simulation of incomplete washing.</p>
      </div>
      <figure class="dryer-chart">
        <strong>Airborne bacteria near drying hands</strong>
        <figcaption>Colony-forming units per air sample</figcaption>
        <div>Jet air dryer <b>70.7</b></div><i style="--bar:100%"></i>
        <div>Warm air dryer <b>15.7</b></div><i style="--bar:22.21%"></i>
        <div>Paper towels <b>2.6</b></div><i style="--bar:3.68%"></i>
        <a href="https://pubmed.ncbi.nlm.nih.gov/25237036/" target="_blank" rel="noopener">Best et al., Journal of Hospital Infection, 2014 ↗</a>
        <figcaption>These counts measure dispersal. A <a href="https://pubmed.ncbi.nlm.nih.gov/32794646/" target="_blank" rel="noopener">review of 23 studies ↗</a> found too little evidence to say which method poses a greater infection risk.</figcaption>
      </figure>
    </section>`;
  return story;
}

function dryerStory() {
  const story = document.createElement("div");
  story.className = "dryer-story";
  story.innerHTML = `
    <section class="dryer-row">
      <div>
        <small>04 / Our solution</small>
        <h3>Closing the chamber between uses</h3>
        <p>When a hand approaches, the door opens. When the person leaves, the fan stops and the door closes to limit incoming air during a proposed UV-C cycle.</p>
        <p>The dryer still draws in room air during use. I tested timing with purple LEDs. We didn’t test disinfection.</p>
      </div>
      <figure>
        <video src="assets/hand-dryer-demo.mp4" controls muted loop playsinline preload="metadata" aria-label="Animated pitch showing the sensor opening the door for a pair of hands"></video>
        <figcaption>My original pitch animation for the touchless door.</figcaption>
      </figure>
    </section>
    <section class="dryer-row reverse">
      <div>
        <small>05 / Mechanical design</small>
        <h3>Building the cardboard prototype</h3>
        <p>I built the housing in cardboard to see where the sensor, sliding door and drying chamber would fit. The small hood above the door holds the sensor. We also designed removable panels for maintenance.</p>
        <p>When we pulled the cord by hand, the door jammed against the sides. We shortened it and tried again. This time it slid freely.</p>
      </div>
      <figure><img src="assets/hand-dryer-assembled.webp" alt="Cardboard prototype with a curved silver cover, projecting sensor hood and clear lower door."></figure>
    </section>
    <section class="dryer-row">
      <div>
        <small>06 / Inside the housing</small>
        <h3>How the door and fan fit together</h3>
        <p>At the top left, a stepper motor winds the white cord to lift the clear door. In the center, the orange 3D-printed holder supports a hair dryer’s fan and motor and directs air down into the chamber.</p>
        <p>The Uno sits above the white breadboard on the right wall. On the assembled prototype, I verified that motion triggered the door to open and close and that the Uno switched the blower on and off. We didn’t measure drying time.</p>
        <p>The 3D model below shows our proposed drain, power hardware and cable routing. The purple LEDs stand in for the proposed UV-C light.</p>
      </div>
      <figure><img src="assets/hand-dryer-internals.webp" alt="Open prototype with the cord drum on the left, orange fan holder in the middle and control boards on the right."></figure>
    </section>`;
  const pitch = story.querySelector("video");
  if (!reduced.matches) pitch.autoplay = true;
  return story;
}

function dryerExplorer() {
  const panel = document.createElement("section");
  panel.className = "dryer";
  panel.setAttribute("aria-label", "Interactive hand dryer model");
  panel.innerHTML = `
    <div class="dryer-test">
      <button class="pill dark">Play demo</button>
      <button class="pill">Reset test</button>
      <output aria-live="polite">Loading model…</output>
    </div>
    <ol class="dryer-flow" role="list" aria-label="Model control sequence" hidden>
      <li>Opening</li><li>Drying</li><li>Waiting</li><li>Closing</li><li>LED timer</li><li>Idle</li>
    </ol>
    <div class="dryer-stage">
      <canvas tabindex="0" aria-label="Hand dryer. Drag or use arrow keys to rotate. Use plus and minus to zoom."></canvas>
      <div class="dryer-zoom"><button aria-label="Zoom out">−</button><button aria-label="Zoom in">+</button><button aria-label="Restore view">↺</button></div>
      <span>Drag to rotate</span>
    </div>
    <div class="dryer-guide">
      <div class="dryer-steps" role="group" aria-label="Choose a view"></div>
      <div aria-live="polite"><strong></strong><div class="dryer-info"></div></div>
      <div class="dryer-pages"><button aria-label="Previous view">← Back</button><button>Next →</button></div>
    </div>`;
  let view = 0;
  const [test, reset, minus, plus, home, prev, next] = panel.querySelectorAll("button");
  const flow = panel.querySelector(".dryer-flow");
  const stepsInCycle = flow.children;
  const steps = panel.querySelector(".dryer-steps");
  const title = panel.querySelector("strong");
  prev.disabled = next.disabled = true;
  const canvas = panel.querySelector("canvas");
  const status = panel.querySelector("output");
  const info = panel.querySelector(".dryer-info");
  const views = [
    ["Exterior", [0,215,0], 740, -.52,.14, "Select a label for a close-up or choose Inside to lift the cover. The small dome under the hood detects motion and triggers the sliding door."],
    ["Inside", [0,219,0], 640, -.32,.12, "Select a part to inspect it. The stepper sits at the upper left, the blower in the center and the Arduino on the right wall. The red motor driver sits at the front of the shelf."],
    ["Sensor", [0,352,143], 160, .45,-.52, "The passive infrared sensor sends motion signals to the Uno. I adjusted its sensitivity to limit triggers from passersby."],
    ["Door lift", [-12,229,88], 493, -.32,.05, "The stepper turns a drum to wind the cord. The clear door rises along two guides. Try adding motion again as the door closes."],
    ["Fan attachment", [0,286,-10], 280, .69,.42, "The orange 3D print holds the hair dryer’s fan and motor and directs air into the chamber. The black housing is hidden here so you can see the fan and motor. In Upper bay, follow the blue and yellow wires to the motor."],
    ["Controls", [72,239,7], 294, -.73,.56, "The Arduino Uno reads the sensor. The breadboard distributes signals, the red driver controls the stepper and the relays switch the loads."],
    ["LED strips", [0,160,16], 331, .23,-.51, "Two purple LED strips show when the cleaning timer is running. Motion pauses the timer and turns the lights off."],
    ["Drain", [0,-6,-12], 435, .81,.36, "Sloped panels lead droplets through the grate into a collection bin. Rotate below the tray to trace the hose toward the wall drain."],
    ["Upper bay", [0,306,0], 393, .23,.18, "The stepper winds the white cord above the blower. Its four wires run down the left support to the driver. The blue and yellow leads enter the black fan housing just above the orange 3D-printed holder."]
  ];
  const order = [0,1,8,2,3,4,5,7,6];
  const buttons = order.map(i => {
    const button = appendText(steps, "button", views[i][0]);
    button.disabled = true;
    return button;
  });
  let disposed = false;
  let release = () => {};
  panel.dispose = () => { disposed = true; release(); };
  test.disabled = reset.disabled = true;
  loadDryer().then(async T => {
    if (disposed) return;
    const model = await T.assembly();
    if (disposed) return;
    const renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true;
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-1,1,1,-1,1,3000);
    const studio = new T.RoomEnvironment();
    const generator = new T.PMREMGenerator(renderer);
    const reflections = generator.fromScene(studio, .035);
    scene.environment = reflections.texture;
    studio.dispose();
    generator.dispose();
    const key = new T.DirectionalLight(0xfff5e7, 2);
    key.position.set(-410,690,640);
    key.target.position.y = 230;
    scene.add(key.target);
    key.castShadow = true;
    key.shadow.mapSize.set(1024,1024);
    Object.assign(key.shadow.camera, {left:-375,right:375,top:375,bottom:-375,far:1600});
    key.shadow.normalBias = 1.2;
    const glow = new T.PointLight(0x6542ff,0,242);
    glow.position.set(0,106,22);
    scene.add(key, glow, new T.HemisphereLight(0xffffff,0x99aabc,1));
    // Batch static parts by assembly and finish, preserving moving pivots.
    const groups = {};
    const batches = new Map();
    const materials = new Set();
    model.updateMatrixWorld();
    model.traverse(part => {
      if (!part.isMesh) return;
      let name = part.name.split("_")[0];
      if (/^Drive_(Drum|Flange|Winding|Shaft)/.test(part.name)) name = "Spool";
      if (/^Support_(Stepper|Motor)/.test(part.name)) name = "Harness";
      if (name === "Duct" && (part.material.name === "Copper PLA" || /^Duct_(Pan|Recess)/.test(part.name))) name = "Air";
      const id = name + part.material.uuid;
      if (!batches.has(id)) batches.set(id, {name, material:part.material, pieces:[]});
      const geometry = part.geometry.clone().applyMatrix4(part.matrixWorld);
      batches.get(id).pieces.push(geometry);
    });
    for (const {name, material, pieces} of batches.values()) {
      const group = groups[name] ||= new T.Group();
      const geometry = T.mergeGeometries(pieces);
      if (name === "Rotor") geometry.translate(0,-382,10);
      if (name === "Spool") geometry.translate(0,-424,-93);
      if (name === "Lift") geometry.translate(0,-424,0);
      if (material.transparent) material.depthWrite = false;
      materials.add(material);
      const mesh = new T.Mesh(geometry, material);
      mesh.castShadow = !material.transparent;
      mesh.receiveShadow = true;
      group.add(mesh);
      scene.add(group);
    }
    // Long studio highlights and fine horizontal grain on the rolled steel.
    const steel = [...materials].find(m => m.name === "Satin stainless");
    steel.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
        float u = vViewPosition.x * .009 + vViewPosition.y * .003 + normal.x * 3.;
        float grain = fract(sin(dot(floor(vViewPosition.xy*2.),vec2(.011,43.12)))*113.17);
        outgoingLight *= .86 + .27*sin(u) + .075*grain;
        outgoingLight += vec3(.28)*pow(max(0.,cos(u*1.7)),8.);
        #include <opaque_fragment>
      `);
    };
    groups.Rotor.position.set(0,382,-10);
    groups.Spool.position.set(0,424,93);
    groups.Lift.position.y = 424;
    const jets = new T.Group();
    const stream = new T.MeshBasicMaterial({color:0x53cfe9,transparent:true,opacity:.76});
    materials.add(stream);
    for (let i=0; i<16; i++) {
      const dash = new T.Mesh(new T.CylinderGeometry(1,1.7,25,6), stream);
      dash.position.set((i%8-3.5)*15,100, i<8 ? 3 : -23);
      jets.add(dash);
    }
    scene.add(jets);
    const emitter = [...materials].find(m => m.name === "Emitter");
    const windowPane = [...materials].find(m => m.name === "Plexiglass");
    let yaw, pitch, zoom, target, size;
    let motion, lift, delay, cleaning, last, frame;
    const pins = [
      [0,2,0,345,157], [0,3,58,92,114],
      [1,3,-85,416,93], [1,4,0,289,24], [1,5,130,254,0], [1,7,0,18,25]
    ].map(([from,to,x,y,z]) => {
      const pin = appendText(canvas.parentElement, "button", views[to][0]);
      pin.className = "dryer-pin";
      pin.dataset.side = (from ? [3,4] : [2]).includes(to) ? "left" : "right";
      pin.onclick = () => {
        select(order.indexOf(to));
        buttons[order.indexOf(to)].focus({preventScroll:true});
      };
      return {pin,from,to,point:new T.Vector3(x,y,z)};
    });
    function draw() {
      const aspect = canvas.clientWidth / canvas.clientHeight;
      const half = size / (2 * zoom * Math.min(1,aspect));
      Object.assign(camera, {left:-half*aspect,right:half*aspect,top:half,bottom:-half});
      camera.updateProjectionMatrix();
      camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(1100).add(target);
      camera.lookAt(target);
      renderer.render(scene,camera);
      for (const {pin,from,to,point} of pins) {
        pin.hidden = from !== view || Math.cos(yaw)<.75 || Math.abs(pitch)>.55 || zoom>1.3 || !!(motion || lift || cleaning);
        if (pin.hidden) continue;
        const pos = point.clone().project(camera);
        const left = pin.dataset.side === "left";
        const x = (pos.x+1)*canvas.clientWidth/2;
        const edge = Math.max(4, (canvas.clientWidth - 530)/2);
        pin.style[left ? "left" : "right"] = edge+"px";
        pin.style.setProperty("--reach", Math.max(0,(left ? x : canvas.clientWidth-x)-edge-pin.offsetWidth)+"px");
        pin.style.top = Math.max(20, Math.min(canvas.clientHeight-65,(1-pos.y)*canvas.clientHeight/2))+"px";
      }
    }
    function inspect() {
      const i = view;
      const [,center,span,azimuth,elevation,description] = views[i];
      const index = order.indexOf(i);
      buttons.forEach((button,j) => button.setAttribute("aria-pressed", j === index));
      title.textContent = (index+1) + " / 9   ·   " + views[i][0];
      prev.disabled = !index;
      next.disabled = false;
      next.textContent = index === 8 ? "Start over ↺" : "Next · " + views[order[index+1]][0] + " →";
      for (const [name, group] of Object.entries(groups)) {
        group.visible = !i || !["Shell","Sensor","SensorCable"].includes(name);
        if (i === 2) group.visible = name === "Sensor";
        if (i === 3) group.visible = ["Drive","Door","Lift","Spool","Frame"].includes(name);
        if (i === 4) group.visible = ["Air","Rotor"].includes(name);
        if (i === 5) group.visible = ["Control","Support","Frame"].includes(name);
        if (i === 6) group.visible = name === "LED";
        if (i === 7) group.visible = name === "Drain";
        if (name === "Wand") group.visible = false;
      }
      jets.visible = (motion || delay>0) && lift===1 && [0,1,4].includes(i);
      info.textContent = description;
      target = new T.Vector3(...center);
      size = span;
      yaw = azimuth;
      pitch = elevation;
      zoom = 1;
      draw();
    }
    function tick(now) {
      const dt = Math.max(0, (now-last)/1000);
      last = now;
      if (!motion) delay = Math.max(0,delay-dt);
      const active = motion || delay>0;
      lift = reduced.matches ? Number(active) : Math.max(0,Math.min(1,lift+(active?1:-1)*dt*1.25));
      const fan = active && lift===1;
      if (!active && !lift) cleaning = Math.max(0,cleaning-dt);
      const lit = !active && !lift && cleaning>0;
      glow.intensity = lit ? 115000 : 0;
      windowPane.emissive.setHex(lit ? 0x643cff : 0);
      windowPane.opacity = lift && [1,8].includes(view) ? .15 : .38;
      emitter.emissive.setHex(lit ? 0x854aff : 0);
      groups.Door.position.y = lift*154;
      groups.Lift.scale.y = 1-lift*154/246;
      groups.Spool.rotation.x = -lift*154/21;
      jets.visible = fan && [0,1,4].includes(view);
      if (fan && !reduced.matches) {
        groups.Rotor.rotation.y += dt*13;
        jets.children.forEach((dash,i) => dash.position.y = 156-((now*.15+i*31)%110));
      }
      const step = motion ? (fan ? 1 : 0) : delay ? 2 : lift ? 3 : lit ? 4 : 5;
      const message = [
        "Opening · light off", "Drying · light off",
        "No motion · closing in "+Math.ceil(delay)+" s",
        "Closing · light off", "LEDs on · "+Math.ceil(cleaning)+" s left", "Ready · door closed"
      ][step];
      if (!stepsInCycle[step].hasAttribute("aria-current")) {
        flow.querySelector("[aria-current]")?.removeAttribute("aria-current");
        stepsInCycle[step].setAttribute("aria-current","step");
      }
      if (status.value !== message) status.value = message;
      if (message !== panel.dataset.state || !reduced.matches) draw();
      panel.dataset.state = message;
      if (delay || (!motion && (lift || cleaning)) || (motion && !reduced.matches)) frame = requestAnimationFrame(tick);
    }
    function run() {
      cancelAnimationFrame(frame);
      test.textContent = flow.hidden ? "Play demo" : motion ? "Remove hands" : "Simulate hands";
      last = performance.now();
      tick(last);
    }
    test.onclick = () => {
      flow.hidden = false;
      motion = !motion;
      delay = motion ? 0 : 2;
      if (!cleaning) cleaning = 8;
      run();
    };
    reset.onclick = () => {
      flow.hidden = true;
      motion = false;
      lift = delay = cleaning = 0;
      run();
    };
    function select(index) {
      view = order[index];
      inspect();
      if (canvas.getBoundingClientRect().top < 58 && matchMedia("(max-width:760px)").matches) {
        canvas.scrollIntoView({block:"start",behavior:reduced.matches ? "instant" : "smooth"});
      }
    }
    home.onclick = inspect;
    buttons.forEach((button,index) => {
      button.disabled = false;
      button.onclick = () => select(index);
    });
    prev.onclick = () => select(order.indexOf(view)-1);
    next.onclick = () => select((order.indexOf(view)+1)%order.length);
    function move(x,y,factor=1) {
      yaw += x;
      pitch = Math.max(-1.54,Math.min(1.54,pitch+y));
      zoom = Math.max(.55,Math.min(4,zoom*factor));
      draw();
    }
    minus.onclick = () => move(0,0,.8);
    plus.onclick = () => move(0,0,1.25);
    canvas.onkeydown = event => {
      const step = {ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.16],ArrowDown:[0,-.16],"+":[0,0,1.25],"-":[0,0,.8]}[event.key];
      if (step) { event.preventDefault(); move(...step); }
    };
    const hitTest = new T.Raycaster();
    const details = {Sensor:2,Door:3,Drive:3,Lift:3,Spool:3,Air:4,Duct:4,Rotor:4,Control:5,Support:5,LED:6,Wand:6,Drain:7};
    let startX, startY, previousX, previousY;
    canvas.onpointerdown = e => {
      startX = previousX = e.clientX;
      startY = previousY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = e => {
      if (!canvas.hasPointerCapture(e.pointerId)) return;
      move((previousX-e.clientX)*.009,(e.clientY-previousY)*.009);
      previousX = e.clientX;
      previousY = e.clientY;
    };
    canvas.onpointerup = e => {
      if (![1,8].includes(view) || Math.hypot(e.clientX-startX,e.clientY-startY)>5) return;
      const rect = canvas.getBoundingClientRect();
      hitTest.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera);
      const candidates = Object.keys(details).filter(name => groups[name].visible);
      const hits = hitTest.intersectObjects(candidates.map(name => groups[name]));
      const hit = hits.find(h => !h.object.material.transparent) || hits[0];
      if (hit) {
        view = details[candidates.find(name => groups[name] === hit.object.parent)];
        inspect();
      }
    };
    const resize = new ResizeObserver(() => {
      if (!canvas.clientWidth) return;
      renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
      draw();
    });
    resize.observe(canvas);
    release = () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      scene.traverse(o => o.geometry?.dispose());
      materials.forEach(m => m.dispose());
      reflections.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
    inspect();
    test.disabled = reset.disabled = false;
    reset.onclick();
  }).catch(error => {
    release();
    console.error(error);
    panel.textContent = "The 3D model couldn’t load. See the interior photograph and prototype demonstration above.";
  });
  return panel;
}

function appendProjectLink(copy, item) {
  const link = appendText(copy, "a", item.linkLabel || "View project ↗");
  link.href = item.url;
  link.className = "pill dark";
}

function openFromPage(key, trigger) {
  history.pushState({fromPortfolio:true, triggerId:trigger.id}, "", "#" + key);
  openBook(key, trigger);
}

function openBook(key, trigger) {
  const {item, card, cover} = library.get(key);
  if (card.isConnected) revealCover(card);
  returnFocus = trigger || (card.isConnected ? card : document.getElementById("projects"));
  reader.classList.toggle("aerospace-reader", item.slug === "aerospace");
  reader.classList.toggle("dryer-reader", item.slug === "hand-dryer");
  reader.classList.toggle("nora-reader", item.slug === "noras-games");
  const origin = trigger === card ? card.getBoundingClientRect() : null;
  const copy = reader.querySelector(".copy");
  copy.querySelector(".dryer")?.dispose();
  copy.replaceChildren();
  const opening = reader.querySelector(".opening");
  opening.replaceChildren();
  opening.hidden = !item.summary;
  if (item.summary) appendText(opening, "p", item.summary);
  if (item.description) appendText(copy, "p", item.description);
  for (const section of item.sections || []) {
    if (section.heading) appendText(copy, "h3", section.heading);
    if (section.text) appendText(copy, "p", section.text);
    if (section.illustration) {
      const illustration = section.illustration();
      copy.append(illustration);
      if (item.summary && section.demoLabel) {
        const shortcut = document.createElement("button");
        shortcut.textContent = section.demoLabel;
        illustration.tabIndex = -1;
        shortcut.onclick = () => {
          illustration.focus({preventScroll:true});
          reader.scrollTop += illustration.getBoundingClientRect().top - 72;
        };
        opening.append(shortcut);
      }
    }
    if (section.image) {
      const photo = new Image();
      photo.src = section.image;
      photo.alt = section.alt || "";
      copy.append(photo);
    }
    if (section.video) {
      const figure = document.createElement("figure");
      figure.className = "reader-video";
      figure.classList.toggle("portrait", section.portrait === true);
      const video = document.createElement("video");
      video.src = section.video;
      video.controls = true;
      video.playsInline = true;
      video.muted = section.autoplay === true;
      video.autoplay = section.autoplay === true;
      video.loop = section.autoplay === true;
      video.preload = "metadata";
      video.setAttribute("aria-label", section.videoLabel);
      figure.append(video);
      appendText(figure, "figcaption", section.caption);
      copy.append(figure);
    }
  }
  if (item.url) appendProjectLink(item.summary ? opening : copy, item);
  hinge.querySelector(".jacket")?.remove();
  hinge.prepend(cover.cloneNode(true));
  const ink = cover.style.getPropertyValue("--ink");
  reader.style.setProperty("--ink", ink);
  reader.style.setProperty("--liner", item.linerColor || ink);
  const art = hinge.querySelector(".liner-art");
  if (item.linerArt) art.setAttribute("href", "#" + item.linerArt);
  else art.removeAttribute("href");
  reader.querySelector("h2").textContent = item.title;
  reader.querySelector(".sheet small").textContent = item.subtitle || "Selected project";
  document.title = item.title + " — Julia DeLorenzo";
  reader.showModal();
  reader.scrollTop = 0;
  syncPage();
  const end = folio.getBoundingClientRect();
  if (origin && !reduced.matches) {
    const x = origin.left + origin.width/2 - end.left - end.width/2;
    const y = origin.top + origin.height/2 - end.top - end.height/2;
    folio.animate([{transform:"translate("+x+"px,"+y+"px) scale("+origin.width/end.width+")"}, {transform:"none"}],
      {duration:540,easing:"cubic-bezier(.2,.75,.25,1)"});
  }
}

// Grow the right-hand sheet into the reading surface before the text scrolls up.
function syncPage() {
  if (!reader.open) return;
  const t = Math.min(1,reader.scrollTop / (reader.clientHeight * .45));
  reader.style.setProperty("--progress",t);
  reader.querySelector(".satellite-scene")?.scrub();
}
reduced.addEventListener("change", syncPage);
reader.addEventListener("scroll",syncPage,{passive:true});
window.addEventListener("resize",syncPage);
reader.querySelector(".continue").onclick = () => {
  const opening = reader.querySelector(".copy > h3:first-child, .dryer-story .intro");
  const top = opening
    ? reader.scrollTop + opening.getBoundingClientRect().top - 86
    : reader.clientHeight * (reduced.matches ? .47 : 1.07);
  reader.scrollTo({top, behavior:reduced.matches ? "instant" : "smooth"});
};
const homeTitle = document.title;
function route() {
  const key = location.hash.slice(1);
  if (library.has(key)) return openBook(key, document.getElementById(history.state?.triggerId || ""));
  if (reader.open) {
    reader.querySelectorAll("video").forEach(video => video.pause());
    folio.getAnimations().forEach(animation => animation.cancel());
    reader.querySelector(".dryer")?.dispose();
    reader.close();
    document.title = homeTitle;
    const trigger = returnFocus;
    // Let fragment navigation finish before restoring focus.
    requestAnimationFrame(() => {
      if (reader.open) return;
      trigger.focus({preventScroll:true});
      trigger.scrollIntoView({block:"nearest", inline:"nearest", behavior:"instant"});
    });
  }
}
function closeBook() {
  if (history.state?.fromPortfolio) history.back();
  else {
    history.replaceState(null,"",location.pathname + location.search);
    route();
  }
}
reader.oncancel = e => {e.preventDefault();closeBook();};
reader.querySelector(".exit").onclick = reader.querySelector(".return").onclick = closeBook;
window.addEventListener("popstate",route);
const shelf = document.querySelector("#projects .shelf");
registerBooks(stories, "story");
const phoneShelf = matchMedia("(max-width:740px)");
const controls = document.querySelector(".shelf-controls");
const [previousBook, nextBook] = controls.querySelectorAll("button");
const position = controls.querySelector("output");
let currentBook;

function selectBook(card) {
  currentBook = card;
  const number = Array.from(shelf.children).indexOf(card) + 1;
  const label = `Book ${number} of ${shelf.childElementCount}`;
  if (position.textContent !== label) position.textContent = label;
  previousBook.setAttribute("aria-disabled", !card.previousElementSibling);
  nextBook.setAttribute("aria-disabled", !card.nextElementSibling);
}
function revealCover(card, animate = false) {
  if (!card) return;
  selectBook(card);
  if (!phoneShelf.matches) return;
  shelf.scrollTo({
    left: card.offsetLeft - (shelf.clientWidth - card.offsetWidth) / 2,
    behavior: animate && !reduced.matches ? "smooth" : "instant"
  });
}
previousBook.onclick = () => revealCover(currentBook.previousElementSibling, true);
nextBook.onclick = () => revealCover(currentBook.nextElementSibling, true);

// Wait for snapping to finish so intermediate covers don't undo a second tap.
function syncShelfPosition() {
  if (!phoneShelf.matches) return;
  const center = shelf.scrollLeft + shelf.clientWidth / 2;
  for (const card of shelf.children) {
    if (center < card.offsetLeft + card.offsetWidth) {
      if (card !== currentBook) selectBook(card);
      break;
    }
  }
}
if ("onscrollend" in shelf) shelf.addEventListener("scrollend", syncShelfPosition);
else {
  let settled;
  shelf.addEventListener("scroll", () => {
    clearTimeout(settled);
    settled = setTimeout(syncShelfPosition, 120);
  });
}
shelf.addEventListener("focusin", event => {
  if (event.target.matches(":focus-visible") && !reader.open) revealCover(event.target, true);
});
shelf.addEventListener("keydown", event => {
  if (!phoneShelf.matches || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const target = event.key === "ArrowLeft" ? currentBook.previousElementSibling : currentBook.nextElementSibling;
  if (target) {
    revealCover(target);
    target.focus({preventScroll:true});
  }
});
function arrangeShelf() {
  const featured = phoneShelf.matches
    ? ["aerospace", "noras-games", "hand-dryer"]
    : ["hand-dryer", "aerospace", "noras-games"];
  const focused = shelf.contains(document.activeElement) ? document.activeElement : null;
  shelf.prepend(...featured.map(slug => library.get("story/" + slug).card));
  Array.from(shelf.children).forEach((card, index) => {
    const number = card.querySelector(".imprint em");
    if (number) number.textContent = String(index + 1).padStart(2, "0");
  });
  if (focused) (currentBook || focused).focus({preventScroll:true});
  if (phoneShelf.matches) revealCover(currentBook || shelf.firstElementChild);
}
shelf.append(...registerBooks(projects, "project"));
arrangeShelf();
phoneShelf.addEventListener("change", arrangeShelf);
new ResizeObserver(() => revealCover(currentBook)).observe(shelf);
const aerospaceLink = document.querySelector("#aerospace-link");
aerospaceLink.onclick = event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  openFromPage(aerospaceLink.hash.slice(1), aerospaceLink);
};
route();
const menu = document.querySelector(".menu");
function expand(open) {
  menu.setAttribute("aria-expanded", open);
  document.querySelector("nav").classList.toggle("open", open);
}
menu.onclick = () => expand(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", e => { if (!menu.contains(e.target)) expand(false); });
document.querySelector("header").addEventListener("focusout", e => {
  if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    expand(false);
    menu.focus();
  }
});

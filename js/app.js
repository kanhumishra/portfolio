/* ==========================================================================
   AI ENGINEER PORTFOLIO — INTERACTIVE LOGIC
   Author: Kanhu Charan Mishra
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCursorGlow();
  initCardSpotlights();
  initMobileMenu();
  initHeaderScroll();
  initScrollSpy();
  initThemeToggle();
  initCanvasBackground();
  initTerminalMock();
  initAiLabCharts();
  initProjectFilters();
  initPcbSimulator();
  initTimelineToggle();
  initCopyCards();
  initModals();
  initScrollReveal();
  initSkillBars();
  initContactForm();
});

/* ==========================================================================
   1. CURSOR GLOW & CARD SPOTLIGHT TRACKING
   ========================================================================== */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow || window.matchMedia('(max-width: 768px)').matches) return;

  window.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

function initCardSpotlights() {
  const panels = document.querySelectorAll('.glass-panel');
  panels.forEach(panel => {
    panel.addEventListener('mousemove', (e) => {
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      panel.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });
}

/* ==========================================================================
   2. NAVIGATION: MOBILE MENU, HEADER SCROLL & SCROLL-SPY
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById('mobileMenuToggle');
  const menu = document.getElementById('navMenu');
  const links = document.querySelectorAll('.nav-link');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.innerHTML = isOpen ? '<i class="lucide-x"></i>' : '<i class="lucide-menu"></i>';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<i class="lucide-menu"></i>';
    });
  });
}

function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 36);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-38% 0px -55% 0px' });

  sections.forEach(sec => observer.observe(sec));
}

/* ==========================================================================
   3. THEME TOGGLE (OBSIDIAN INDIGO ↔ TITANIUM EMERALD)
   ========================================================================== */
function initThemeToggle() {
  const btn = document.getElementById('themeToggler');
  if (!btn) return;

  const getIcon = (theme) =>
    theme === 'emerald' ? '<i class="lucide-sparkles"></i>' : '<i class="lucide-cpu"></i>';

  const saved = localStorage.getItem('portfolio_theme') || 'obsidian';
  document.documentElement.setAttribute('data-theme', saved);
  btn.innerHTML = getIcon(saved);
  btn.title = saved === 'emerald' ? 'Switch to Obsidian Indigo' : 'Switch to Titanium Emerald';

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'emerald' ? 'obsidian' : 'emerald';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio_theme', next);
    btn.innerHTML = getIcon(next);
    btn.title = next === 'emerald' ? 'Switch to Obsidian Indigo' : 'Switch to Titanium Emerald';

    if (window.updateCanvasColors) window.updateCanvasColors(next);
    if (window.updateAiLabTheme) window.updateAiLabTheme(next);
    showToast(`Theme switched to ${next === 'emerald' ? 'Titanium Emerald' : 'Obsidian Indigo'}`);
  });
}

/* ==========================================================================
   4. NEURAL CONSTELLATION CANVAS BACKGROUND
   ========================================================================== */
function initCanvasBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  const particles = [];
  const getCount = () => Math.min(54, Math.floor((width * height) / 28000));
  const mouse = { x: null, y: null, radius: 150 };

  let palette = {
    node: 'rgba(129, 140, 248, 0.45)',
    accent: 'rgba(34, 211, 238, 0.45)',
    lineRgb: '129, 140, 248'
  };

  window.updateCanvasColors = (theme) => {
    if (theme === 'emerald') {
      palette = {
        node: 'rgba(52, 211, 153, 0.42)',
        accent: 'rgba(56, 189, 248, 0.42)',
        lineRgb: '52, 211, 153'
      };
    } else {
      palette = {
        node: 'rgba(129, 140, 248, 0.45)',
        accent: 'rgba(34, 211, 238, 0.45)',
        lineRgb: '129, 140, 248'
      };
    }
  };
  window.updateCanvasColors(document.documentElement.getAttribute('data-theme'));

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.32;
      this.vy = (Math.random() - 0.5) * 0.32;
      this.radius = Math.random() * 1.6 + 0.8;
      this.isAccent = Math.random() > 0.72;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 0.55;
          this.y += (dy / dist) * force * 0.55;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.isAccent ? palette.accent : palette.node;
      ctx.fill();
    }
  }

  function createParticles() {
    particles.length = 0;
    const count = getCount();
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function connectParticles() {
    const maxDist = 135;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < maxDist) {
          const alpha = ((maxDist - dist) / maxDist) * 0.14;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${palette.lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.update();
      p.draw();
    }
    connectParticles();
    requestAnimationFrame(animate);
  }

  createParticles();
  animate();
}

/* ==========================================================================
   5. HERO AI IDE TERMINAL (SAFE SYNTAX HIGHLIGHTING)
   ========================================================================== */
const terminalData = {
  'rag_engine.py': {
    code: `# RAG-Based Video Chatbot — LangChain + ChromaDB + Groq
from langchain_groq import ChatGroq
from core.vectore_store import build_vector_store, get_retriever

def build_rag_chain(transcript: str):
    vector_store = build_vector_store(transcript)  # all-MiniLM-L6-v2
    retriever = get_retriever(vector_store, k=4)
    llm = ChatGroq(model="openai/gpt-oss-120b", temperature=0.4)

    return (
        {"context": retriever | format_docs, "question": passthrough}
        | grounded_prompt
        | llm
        | StrOutputParser()
    )`,
    output: `$ python main.py --source youtube_url --lang hinglish
[INGEST]  yt-dlp downloaded & split into 10-min mono 16kHz chunks
[STT]     Sarvam AI (saaras:v2.5) translated Hinglish → English
[VECTOR]  ChromaDB indexed chunks (size=500, overlap=50)
[LLM]     Groq openai/gpt-oss-120b generated title, summary & actions
[RAG]     Top-k=4 grounded answer ready at POST /api/jobs/{id}/chat ✓`
  },
  'pegasus_seq2seq.py': {
    code: `# End-to-End NLP Text Summarizer — PEGASUS on SAMSum
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

class PredictionPipeline:
    def predict(self, dialogue: str) -> str:
        inputs = self.tokenizer(
            dialogue, max_length=1024, truncation=True, return_tensors="pt"
        ).to(self.device)
        summary_ids = self.model.generate(
            **inputs, num_beams=8, length_penalty=0.8, max_length=128
        )
        return self.tokenizer.decode(summary_ids[0], skip_special_tokens=True)`,
    output: `$ uvicorn app:app --host 0.0.0.0 --port 8080
[MODEL]   Loaded fine-tuned google/pegasus-cnn_dailymail (SAMSum)
[DECODE]  Beam search (num_beams=8, length_penalty=0.8, max_len=128)
[METRICS] ROUGE-1: 0.4205 | ROUGE-2: 0.1848
[METRICS] ROUGE-L: 0.3055 | ROUGE-Lsum: 0.3077
[API]     POST /predict → 200 OK (FastAPI service online) ✓`
  },
  'pcb_vision.py': {
    code: `# Smart PCB Defect Detection — YOLOv5 + OpenCV + FastAPI
import cv2
from fastapi import FastAPI
from pcb_vision import YOLOv5Engine

app = FastAPI(title="PCB Defect Classifier")
model = YOLOv5Engine(weights="best_model.pth")

@app.post("/inspect")
async def inspect_pcb(image_path: str):
    image = cv2.imread(image_path)
    detections = model.predict(image, conf_threshold=0.85)
    return {"anomalies": len(detections), "results": detections}`,
    output: `$ uvicorn api:app --reload
[MODEL]   YOLOv5 weights initialized (6 defect classes active)
[INPUT]   Frame shape: (1080, 1920, 3) · contour alignment OK
[DETECT]  'Short Circuit' (conf: 0.984) at [x:180, y:110, w:90, h:75]
[LATENCY] 14.2 ms simulated inference · Response 200 OK ✓`
  }
};

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightPython(raw) {
  const escaped = escapeHtml(raw);
  const tokenRegex = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(@\w+)|\b(from|import|def|class|return|async|await|in|for|if|else|True|False|None)\b|\b(\d+(?:\.\d+)?)\b|\b([a-zA-Z_]\w*)(?=\()/gm;
  return escaped.replace(tokenRegex, (match, cm, str, dec, kw, num, fn) => {
    if (cm) return `<span class="syn-cm">${cm}</span>`;
    if (str) return `<span class="syn-str">${str}</span>`;
    if (dec) return `<span class="syn-dec">${dec}</span>`;
    if (kw) return `<span class="syn-kw">${kw}</span>`;
    if (num) return `<span class="syn-num">${num}</span>`;
    if (fn) return `<span class="syn-fn">${fn}</span>`;
    return match;
  });
}

function initTerminalMock() {
  const tabs = document.querySelectorAll('.terminal-tab');
  const codeElem = document.getElementById('terminalCodeContent');
  const consoleElem = document.getElementById('terminalConsoleContent');
  const runBtn = document.getElementById('btnRunTerminalQuery');
  if (!codeElem || !consoleElem) return;

  let currentFile = 'rag_engine.py';
  codeElem.innerHTML = highlightPython(terminalData[currentFile].code);

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      currentFile = target.getAttribute('data-file');
      codeElem.innerHTML = highlightPython(terminalData[currentFile].code);
      consoleElem.textContent = "Click 'Run Pipeline' to preview simulated execution trace...";
    });
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      consoleElem.textContent = '> Initializing pipeline runtime...';
      runBtn.disabled = true;
      setTimeout(() => {
        consoleElem.textContent = terminalData[currentFile].output;
        runBtn.disabled = false;
      }, 360);
    });
  }
}

/* ==========================================================================
   6. INTERACTIVE AI EVALUATION & BENCHMARK LAB (CHART.JS)
   ========================================================================== */
let aiChartInstance = null;
let currentLabKey = 'rouge';

function getAccentColors() {
  const isEmerald = document.documentElement.getAttribute('data-theme') === 'emerald';
  return isEmerald
    ? { primary: '#34d399', primaryBg: 'rgba(52, 211, 153, 0.28)', secondary: '#38bdf8', secondaryBg: 'rgba(56, 189, 248, 0.28)', violet: '#2dd4bf', violetBg: 'rgba(45, 212, 191, 0.28)' }
    : { primary: '#818cf8', primaryBg: 'rgba(129, 140, 248, 0.30)', secondary: '#22d3ee', secondaryBg: 'rgba(34, 211, 238, 0.26)', violet: '#a78bfa', violetBg: 'rgba(167, 139, 250, 0.28)' };
}

function getAiLabConfig(key) {
  const c = getAccentColors();
  const configs = {
    rouge: {
      title: 'PEGASUS-SAMSum ROUGE Evaluation Scores',
      subtitle: 'Verified metrics from artifacts/model_evaluation/metrics.csv',
      type: 'bar',
      labels: ['ROUGE-1', 'ROUGE-Lsum', 'ROUGE-L', 'ROUGE-2'],
      datasets: [{
        label: 'Score (%)',
        data: [42.05, 30.77, 30.55, 18.48],
        backgroundColor: [c.primaryBg, c.violetBg, c.secondaryBg, 'rgba(52, 211, 153, 0.26)'],
        borderColor: [c.primary, c.violet, c.secondary, '#34d399'],
        borderWidth: 1.5,
        borderRadius: 8,
        maxBarThickness: 62
      }],
      maxY: 50,
      insights: [
        'Measured directly on the held-out SAMSum dialogue test split using HuggingFace evaluate + rouge_score.',
        'Fine-tuned google/pegasus-cnn_dailymail with gradient accumulation (16), weight decay (0.01), and 500 warmup steps.',
        'Inference uses beam search decoding (num_beams=8, length_penalty=0.8, max_length=128) for concise summaries.'
      ],
      kpi: [
        { lbl: 'ROUGE-1', val: '42.05%', hi: true },
        { lbl: 'ROUGE-L', val: '30.55%', hi: false },
        { lbl: 'Beams', val: '8', hi: false }
      ]
    },
    rag: {
      title: 'RAG Video Assistant — Pipeline Architecture Specs',
      subtitle: 'Key configuration parameters across audio, vector & LLM stages',
      type: 'bar',
      labels: ['Audio Chunk (s)', 'Map Split (chars)', 'Vector Chunk (chars)', 'Map Overlap', 'Vector Overlap', 'Sarvam Slice (s)'],
      datasets: [{
        label: 'Configured Size (Log Visual Scale — exact value in label)',
        data: [600, 3000, 500, 200, 50, 25],
        backgroundColor: c.secondaryBg,
        borderColor: c.secondary,
        borderWidth: 1.5,
        borderRadius: 8,
        maxBarThickness: 48
      }],
      maxY: 3400,
      insights: [
        'Audio ingestion normalizes media to mono 16kHz WAV via pydub/FFmpeg and splits long recordings into 10-min (600s) chunks.',
        'Hinglish routing automatically slices chunks into 25s pieces to stay safely under Sarvam AI sync STT-translate limits.',
        'Transcripts are split into 500-char segments (50-char overlap), embedded via all-MiniLM-L6-v2, and retrieved (k=4) from ChromaDB.'
      ],
      kpi: [
        { lbl: 'Embedding', val: 'MiniLM-L6', hi: false },
        { lbl: 'LLM Engine', val: 'GPT-OSS-120B', hi: true },
        { lbl: 'Top-K', val: '4 Chunks', hi: false }
      ]
    },
    pcb: {
      title: 'PCB Defect Detection — Class Coverage Profile',
      subtitle: 'Simulated inspection distribution across 6 manufacturing defect classes',
      type: 'bar',
      labels: ['Short Circuit', 'Mousebite', 'Missing Hole', 'Open Loop', 'Spur', 'Spurious Cu'],
      datasets: [{
        label: 'Sample Detections',
        data: [142, 98, 86, 64, 45, 32],
        backgroundColor: c.violetBg,
        borderColor: c.violet,
        borderWidth: 1.5,
        borderRadius: 8,
        maxBarThickness: 52
      }],
      maxY: 165,
      insights: [
        'Multi-class YOLOv5 + OpenCV contour inspection covers 6 distinct PCB surface anomalies end-to-end.',
        'Short circuits and mousebites represent the highest-priority defect categories in the simulated inspection run.',
        'Asynchronous FastAPI backend returns bounding coordinates and confidence scores to the Streamlit monitoring UI.'
      ],
      kpi: [
        { lbl: 'Classes', val: '6 Types', hi: true },
        { lbl: 'Backend', val: 'FastAPI', hi: false },
        { lbl: 'Vision Stack', val: 'YOLOv5', hi: false }
      ]
    }
  };
  return configs[key];
}

function initAiLabCharts() {
  const canvas = document.getElementById('liveChartCanvas');
  const titleElem = document.getElementById('currentChartTitle');
  const subElem = document.getElementById('currentChartSubtitle');
  const insightsElem = document.getElementById('insightsList');
  const kpiRow = document.getElementById('aiLabKpiRow');
  const buttons = document.querySelectorAll('.btn-chart-select');
  if (!canvas || typeof Chart === 'undefined') return;

  function renderChart(key) {
    currentLabKey = key;
    const cfg = getAiLabConfig(key);
    if (aiChartInstance) aiChartInstance.destroy();

    if (titleElem) titleElem.textContent = cfg.title;
    if (subElem) subElem.textContent = cfg.subtitle;
    if (insightsElem) {
      insightsElem.innerHTML = cfg.insights
        .map(item => `<li><i class="lucide-check-circle-2"></i><span>${item}</span></li>`)
        .join('');
    }
    if (kpiRow) {
      kpiRow.innerHTML = cfg.kpi
        .map(k => `
          <div class="kpi-mini-card">
            <span class="kpi-lbl">${k.lbl}</span>
            <span class="kpi-val${k.hi ? ' highlight' : ''}">${k.val}</span>
          </div>`)
        .join('');
    }

    aiChartInstance = new Chart(canvas, {
      type: cfg.type,
      data: { labels: cfg.labels, datasets: cfg.datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0c111d',
            borderColor: 'rgba(129, 140, 248, 0.45)',
            borderWidth: 1,
            titleColor: '#f8fafc',
            bodyColor: '#cbd5e1',
            padding: 10,
            titleFont: { family: 'JetBrains Mono', size: 11 },
            bodyFont: { family: 'Inter', size: 12 }
          }
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8', font: { family: 'JetBrains Mono', size: 10.5 } },
            grid: { display: false }
          },
          y: {
            beginAtZero: true,
            suggestedMax: cfg.maxY,
            ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 10.5 } },
            grid: { color: 'rgba(148, 163, 184, 0.08)' }
          }
        }
      }
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      buttons.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      renderChart(target.getAttribute('data-chart'));
    });
  });

  window.updateAiLabTheme = () => renderChart(currentLabKey);
  renderChart('rouge');
}

/* ==========================================================================
   7. AI PROJECT CATEGORY FILTERING
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      const filter = target.getAttribute('data-filter');

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        if (show) {
          card.style.display = 'flex';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = '';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            if (!target.classList.contains('active')) return;
            const currentFilter = target.getAttribute('data-filter');
            if (currentFilter !== 'all' && category !== currentFilter) {
              card.style.display = 'none';
            }
          }, 200);
        }
      });
    });
  });
}

/* ==========================================================================
   8. INTERACTIVE PCB DEFECT DETECTOR SIMULATOR
   ========================================================================== */
const pcbDefects = {
  short: {
    name: 'Short Circuit',
    confidence: '98.4%',
    coords: '[x: 180, y: 110, w: 90, h: 75]',
    latency: '14.2 ms',
    action: 'FLAGGED FOR MANUAL REVIEW',
    log: '[INFO] Image frame 1920x1080 received.\n[INFO] Contour template alignment done.\n[DETECT] Copper trace bridge found at sector B-4.\n[OUTPUT] Bounding box drawn with confidence 0.984.',
    bbox: { top: '22%', left: '25%', width: '110px', height: '80px', color: '#f43f5e' }
  },
  mousebite: {
    name: 'Mousebite Anomaly',
    confidence: '95.1%',
    coords: '[x: 310, y: 200, w: 60, h: 50]',
    latency: '12.8 ms',
    action: 'FLAGGED FOR ETCH RE-CHECK',
    log: '[INFO] Image frame received.\n[INFO] Edge roughness analysis in progress.\n[DETECT] Trace bite erosion found at pad connector C-2.\n[OUTPUT] Confidence score 0.951.',
    bbox: { top: '50%', left: '55%', width: '85px', height: '65px', color: '#f59e0b' }
  },
  hole: {
    name: 'Missing Hole',
    confidence: '99.2%',
    coords: '[x: 420, y: 80, w: 45, h: 45]',
    latency: '11.5 ms',
    action: 'REJECTED — MISSING DRILL',
    log: '[INFO] Drill pad verification routine.\n[DETECT] Missing via hole on layer 1.\n[OUTPUT] Severe defect flag triggered.',
    bbox: { top: '15%', left: '68%', width: '60px', height: '60px', color: '#f43f5e' }
  },
  open: {
    name: 'Open Circuit',
    confidence: '96.8%',
    coords: '[x: 120, y: 250, w: 100, h: 40]',
    latency: '13.9 ms',
    action: 'FLAGGED FOR RESOLDER',
    log: '[INFO] Trace continuity scan initialized.\n[DETECT] Line gap break detected on signal line 3.\n[OUTPUT] Open loop flag generated.',
    bbox: { top: '65%', left: '15%', width: '130px', height: '55px', color: '#a78bfa' }
  },
  spur: {
    name: 'Copper Spur',
    confidence: '92.6%',
    coords: '[x: 240, y: 160, w: 50, h: 50]',
    latency: '15.1 ms',
    action: 'MINOR ANOMALY LOGGED',
    log: '[INFO] Surface copper protrusion scan.\n[DETECT] Extra copper spur trace identified.\n[OUTPUT] Logged to inspection history.',
    bbox: { top: '35%', left: '42%', width: '70px', height: '70px', color: '#22d3ee' }
  }
};

function initPcbSimulator() {
  const defectBtns = document.querySelectorAll('.defect-btn');
  const bbox = document.getElementById('pcbBoundingBox');
  const label = document.getElementById('bboxLabel');
  const nameElem = document.getElementById('telDefectName');
  const confElem = document.getElementById('telConfidence');
  const coordsElem = document.getElementById('telCoords');
  const latElem = document.getElementById('telLatency');
  const actElem = document.getElementById('telAction');
  const logElem = document.getElementById('logOutput');
  if (!defectBtns.length || !bbox) return;

  defectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      defectBtns.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      const data = pcbDefects[target.getAttribute('data-defect')];
      if (!data) return;

      bbox.style.top = data.bbox.top;
      bbox.style.left = data.bbox.left;
      bbox.style.width = data.bbox.width;
      bbox.style.height = data.bbox.height;
      bbox.style.borderColor = data.bbox.color;
      bbox.style.background = `${data.bbox.color}24`;
      bbox.style.boxShadow = `0 0 22px ${data.bbox.color}55`;

      if (label) {
        label.textContent = `${data.name}: ${data.confidence}`;
        label.style.background = data.bbox.color;
        label.style.color = data.bbox.color === '#22d3ee' || data.bbox.color === '#f59e0b' ? '#05070c' : '#ffffff';
      }
      if (nameElem) nameElem.textContent = data.name;
      if (confElem) confElem.textContent = data.confidence;
      if (coordsElem) coordsElem.textContent = data.coords;
      if (latElem) latElem.textContent = data.latency;
      if (actElem) actElem.textContent = data.action;
      if (logElem) logElem.textContent = data.log;
    });
  });
}

/* ==========================================================================
   9. TIMELINE TOGGLE (AI ENGINEERING ↔ EDUCATION)
   ========================================================================== */
function initTimelineToggle() {
  const btns = document.querySelectorAll('.timeline-tab-btn');
  const items = document.querySelectorAll('.timeline-item');
  if (!btns.length || !items.length) return;

  const setActive = (type) => {
    items.forEach(item => {
      const show = item.getAttribute('data-type') === type;
      item.style.display = show ? 'block' : 'none';
      if (show) item.classList.add('revealed');
    });
  };

  setActive('experience');

  btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      btns.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget;
      target.classList.add('active');
      setActive(target.getAttribute('data-target'));
    });
  });
}

/* ==========================================================================
   10. TOAST & COPY CARDS
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="lucide-check-circle-2"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function initCopyCards() {
  document.querySelectorAll('.copyable-card').forEach(card => {
    card.addEventListener('click', () => {
      const value = card.getAttribute('data-copy');
      if (!value) return;
      navigator.clipboard.writeText(value)
        .then(() => showToast(`Copied "${value}" to clipboard`))
        .catch(() => showToast(value));
    });
  });
}

/* ==========================================================================
   11. PROJECT ARCHITECTURE & RESUME MODALS
   ========================================================================== */
const projectModalData = {
  rag: {
    cardId: 'projRagVideo',
    fallbackImg: 'image/RAG-Based-Video-Chatbot.png',
    imgAlt: 'RAG-Based Video Chatbot UI Showcase',
    title: 'RAG-Based Video Chatbot & Meeting Assistant',
    github: 'https://github.com/kanhumishra/RAG-Based-Video-Chatbot',
    body: `
      <h4><i class="lucide-workflow"></i> End-to-End Pipeline Flow</h4>
      <div class="pipeline-flow">
        <span class="pipeline-step">YouTube / Local Media</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">FFmpeg 16kHz Chunking</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">Whisper / Sarvam AI STT</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">ChromaDB Vector Store</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">LangChain + Groq RAG</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">FastAPI Async Jobs</span>
      </div>
      <h4><i class="lucide-cpu"></i> Architecture Highlights</h4>
      <ul>
        <li><strong>Dual-Engine Transcription:</strong> Routes English audio to local OpenAI Whisper (<code class="inline-code">small</code>) and Hinglish audio to Sarvam AI (<code class="inline-code">saaras:v2.5</code>) using 25-second windowed STT-to-English translation.</li>
        <li><strong>Map-Reduce Summarization &amp; Extraction:</strong> Uses LangChain LCEL chains backed by Groq (<code class="inline-code">openai/gpt-oss-120b</code>) to generate concise titles, executive summaries, owner-tagged action items, key decisions, and open questions.</li>
        <li><strong>Grounded Vector RAG:</strong> Splits transcripts into 500-char chunks (50-char overlap), embeds with <code class="inline-code">all-MiniLM-L6-v2</code> in persistent ChromaDB, and retrieves top-4 chunks with hallucination-safe system prompts.</li>
        <li><strong>Production API &amp; Docker:</strong> Serves <code class="inline-code">/api/process</code>, <code class="inline-code">/api/jobs/{id}</code>, and <code class="inline-code">/api/jobs/{id}/chat</code> via FastAPI background worker threads, containerized with <code class="inline-code">python:3.11-slim</code> + FFmpeg.</li>
      </ul>
    `
  },
  summarizer: {
    cardId: 'projSummarizer',
    fallbackImg: 'image/Text-Summarizer-using-NLP.jpg',
    imgAlt: 'NLP Text Summarizer PEGASUS UI Showcase',
    title: 'End-to-End NLP Text Summarizer (PEGASUS)',
    github: 'https://github.com/kanhumishra/Text-Summarizer-using-NLP',
    body: `
      <h4><i class="lucide-workflow"></i> 5-Stage Modular ML Pipeline</h4>
      <div class="pipeline-flow">
        <span class="pipeline-step">01. Data Ingestion</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">02. Validation</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">03. Tokenization</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">04. PEGASUS Fine-Tuning</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">05. ROUGE Eval</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">FastAPI / Docker</span>
      </div>
      <h4><i class="lucide-brain"></i> Model &amp; MLOps Architecture</h4>
      <ul>
        <li><strong>Transformer Fine-Tuning:</strong> Fine-tuned <code class="inline-code">google/pegasus-cnn_dailymail</code> on the SAMSum conversational dialogue dataset with YAML-configured hyperparameters (<code class="inline-code">gradient_accumulation_steps=16</code>, <code class="inline-code">weight_decay=0.01</code>, <code class="inline-code">warmup_steps=500</code>).</li>
        <li><strong>Verified Evaluation Metrics:</strong> Achieved <strong>ROUGE-1: 0.4205</strong>, <strong>ROUGE-2: 0.1848</strong>, <strong>ROUGE-L: 0.3055</strong>, and <strong>ROUGE-Lsum: 0.3077</strong> (recorded in <code class="inline-code">artifacts/model_evaluation/metrics.csv</code>).</li>
        <li><strong>Optimized Beam Decoding:</strong> Startup-cached model and tokenizer running on CUDA/CPU auto-detection with <code class="inline-code">num_beams=8</code>, <code class="inline-code">length_penalty=0.8</code>, and <code class="inline-code">max_length=128</code>.</li>
        <li><strong>Packaged Serving:</strong> Installable Python package (<code class="inline-code">setup.py</code>) exposing FastAPI endpoints (<code class="inline-code">/predict</code>, <code class="inline-code">/train</code>) and a web UI inside a Dockerized <code class="inline-code">python:3.11-slim</code> image.</li>
      </ul>
    `
  },
  pcb: {
    cardId: 'projPCB',
    fallbackImg: 'image/Smart-PCB-defect-detection-and-classification.png',
    imgAlt: 'Smart PCB Defect Detection and Classification',
    title: 'AI-Powered PCB Defect Detection & Classification',
    github: 'https://github.com/kanhumishra/Smart-PCB-defect-detection-and-classification',
    body: `
      <h4><i class="lucide-workflow"></i> Inspection Pipeline Flow</h4>
      <div class="pipeline-flow">
        <span class="pipeline-step">PCB Image Frame</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">OpenCV Alignment</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">YOLOv5 Inference</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">FastAPI REST</span>
        <span class="pipeline-arrow">→</span>
        <span class="pipeline-step">Streamlit Dashboard</span>
      </div>
      <h4><i class="lucide-scan-eye"></i> Technical Stack &amp; Capabilities</h4>
      <ul>
        <li><strong>OpenCV &amp; PyTorch:</strong> Grayscale preprocessing, contour template alignment, and custom YOLOv5 training pipeline.</li>
        <li><strong>6 Defect Classes:</strong> Short Circuit, Mousebite, Missing Hole, Open Circuit, Spur, and Spurious Copper.</li>
        <li><strong>FastAPI Microservice:</strong> Asynchronous REST API accepting image frames and returning bounding box coordinates and confidence JSON.</li>
        <li><strong>Streamlit UI:</strong> Real-time visual quality inspection dashboard with confidence overlays and anomaly logging.</li>
      </ul>
    `
  }
};

function initModals() {
  const resumeModal = document.getElementById('resumeModal');
  const projectModal = document.getElementById('projectModal');

  const openResume = () => resumeModal && resumeModal.classList.add('open');
  const closeResume = () => resumeModal && resumeModal.classList.remove('open');
  const closeProject = () => projectModal && projectModal.classList.remove('open');

  document.getElementById('heroResumeBtn')?.addEventListener('click', openResume);
  document.getElementById('headerResumeModalBtn')?.addEventListener('click', openResume);
  document.getElementById('closeResumeModal')?.addEventListener('click', closeResume);
  document.getElementById('btnPrintResume')?.addEventListener('click', () => window.print());

  document.querySelectorAll('.btn-open-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const data = projectModalData[e.currentTarget.getAttribute('data-project')];
      if (!data) return;
      const title = document.getElementById('modalProjectTitle');
      const body = document.getElementById('modalProjectBody');
      const link = document.getElementById('modalProjectGithubLink');
      const cardImg = document.querySelector(`#${data.cardId} .project-card-image img`);
      const resolvedSrc = cardImg?.getAttribute('src') || data.fallbackImg;

      if (title) title.innerHTML = `<i class="lucide-layers"></i> ${data.title}`;
      if (body) {
        body.innerHTML = `
          <div class="modal-project-img">
            <img src="${resolvedSrc}" alt="${data.imgAlt}">
          </div>
          ${data.body}
        `;
      }
      if (link) link.href = data.github;
      projectModal?.classList.add('open');
    });
  });

  document.getElementById('closeProjectModal')?.addEventListener('click', closeProject);
  document.getElementById('closeProjectModalFooter')?.addEventListener('click', closeProject);

  window.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResume();
    if (e.target === projectModal) closeProject();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResume();
      closeProject();
    }
  });
}

/* ==========================================================================
   12. SCROLL REVEAL & ANIMATED SKILL BARS
   ========================================================================== */
function initScrollReveal() {
  const elems = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    elems.forEach(el => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elems.forEach(el => observer.observe(el));
}

function initSkillBars() {
  const bars = document.querySelectorAll('.skill-progress[data-width]');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.getAttribute('data-width');
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.25 });

  bars.forEach(b => observer.observe(b));
}

/* ==========================================================================
   13. CONTACT FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message received! I will get back to you shortly.');
    form.reset();
  });
}

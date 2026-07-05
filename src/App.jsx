import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Boxes,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  GitCompareArrows,
  Route,
  Wrench,
} from "lucide-react";

const copy = {
  tr: {
    nav: {
      proof: "Sonuçlar",
      platform: "Platform",
      modules: "Modüller",
      cycle: "Döngü",
      pilot: "Pilot",
      contact: "Demo konuşalım",
    },
    hero: {
      eyebrow: "Yapay Zeka Destekli Üretim Planlama",
      title: "Gizli kapasitenizi açığa çıkarın.",
      text:
        "Rutinly APS; sipariş, rota, makine, vardiya, setup ve malzeme kısıtlarını birlikte değerlendirerek uygulanabilir üretim çizelgeleri oluşturur.",
      primary: "Pilot senaryo planla",
      secondary: "Benchmark sonuçları",
      proof: "Aynı kaynaklarla daha fazla üretim. Aynı üretim için daha kısa termin süresi.",
    },
    proof: {
      eyebrow: "Gerçek üretim verisiyle ölçülen sonuçlar",
      title: "Yeni makine değil, doğru planlama.",
      text:
        "İki müşteri fabrikasında ölçülen benchmark sonuçları, kazancın fabrikanın kısıtına göre şekillendiğini gösteriyor: kimi tesiste termin güveni, kimi tesiste serbest kapasite.",
      items: [
        {
          value: "%75 → %94",
          label: "OTIF gelişimi",
          note: "49 iş emri ve 71 operasyonda terminde teslimat artışı.",
        },
        {
          value: "+288 saat",
          label: "Serbest kapasite",
          note: "120 iş emri ve 513 operasyonda açığa çıkan darboğaz saati.",
        },
        {
          value: "23 sn",
          label: "Plan hazırlama",
          note: "500+ operasyonluk planı saniyeler içinde karşılaştırma.",
        },
        {
          value: "22 Ekim → 4 Ekim",
          label: "Plan bitişi öne çekildi",
          note: "Aynı fabrika ve aynı iş emirleriyle 18 gün daha erken bitiş.",
        },
      ],
    },
    platform: {
      eyebrow: "ERP/MES üzerine karar katmanı",
      title: "Ne üretileceğini değil, ne zaman ve hangi sırayla üretileceğini planlar.",
      text:
        "Rutinly APS, ERP veya MES'in yerine geçmez. Mevcut sistemlerdeki sipariş, stok, saha ve gerçekleşme verisini zaman, kapasite ve kısıt perspektifinden planlama kararına dönüştürür.",
      layers: [
        "ERP: sipariş, stok, satın alma ve ana veri",
        "MES: saha gerçekleşmeleri ve üretim kayıtları",
        "Rutinly APS: sonlu kapasite, optimizasyon ve senaryo kararı",
      ],
    },
    modules: {
      eyebrow: "Ürün kabiliyetleri",
      title: "Planı sadece çizelge olarak değil, karar sistemi olarak yönetin.",
      items: [
        {
          icon: CalendarClock,
          title: "Sonlu kapasite çizelgeleme",
          text: "Makine, iş merkezi, vardiya, operasyon süresi ve kaynak uygunluğuyla gerçekçi plan üretir.",
        },
        {
          icon: Route,
          title: "Kısıt bazlı optimizasyon",
          text: "Termin, setup, kaynak kullanımı, öncelik ve operasyon akışını birlikte değerlendirir.",
        },
        {
          icon: Boxes,
          title: "Malzeme uygunluğu",
          text: "Stok, tedarik ve malzeme uygunluk tarihlerini planlama girdisi olarak kullanır.",
        },
        {
          icon: Wrench,
          title: "Setup ve tooling",
          text: "Fikstür, kalıp, takım ve program geçişlerini planın uygulanabilirliğine dahil eder.",
        },
        {
          icon: GitCompareArrows,
          title: "What-if senaryolar",
          text: "Öncelik, kapasite, rota veya tarih değiştiğinde alternatif planları KPI ile karşılaştırır.",
        },
        {
          icon: BrainCircuit,
          title: "AI planlama asistanı",
          text: "Plan sağlığını, kaynak yükünü ve kritik karar alanlarını doğal dilde özetler.",
        },
      ],
    },
    fit: {
      eyebrow: "Kimler için?",
      title: "CNC yoğun, çok operasyonlu ve hassas üretim ekipleri için.",
      text:
        "Yüksek varyantlı, çok kaynaklı ve teslim tarihi baskısı olan tesislerde planlama kararlarını daha hızlı, ölçülebilir ve savunulabilir hale getirir.",
      items: ["Hassas talaşlı imalat", "Yüksek operasyon sayısı", "ERP/MES kullanan tesisler", "Vardiya ve bakım kısıtları"],
    },
    cycle: {
      eyebrow: "Planlama döngüsü",
      title: "Tek seferlik hesap değil, sürekli güncellenen karar akışı.",
      steps: [
        ["01", "Veri hazırlama", "Sipariş, rota, kaynak, takvim, malzeme ve gerçekleşme verileri alınır."],
        ["02", "Optimizasyon", "Planlama motoru operasyonları sonlu kapasite ve kısıtlar altında çizelgeler."],
        ["03", "Değerlendirme", "KPI, darboğaz, kapasite yükü ve malzeme etkileri incelenir."],
        ["04", "Karar", "Planlayıcı alternatifleri karşılaştırır ve uygun planı devreye alır."],
        ["05", "Geri besleme", "Saha gerçekleşmeleri plana yansır ve ihtiyaç halinde yeniden planlama yapılır."],
      ],
    },
    pilot: {
      eyebrow: "Pilot yaklaşım",
      title: "Önce kritik CNC grubu veya tek ürün ailesiyle değeri gösterelim.",
      text:
        "Anonim veriyle mevcut planı Rutinly APS çıktısı ile karşılaştırır; kapasite, termin güveni ve planlama süresindeki etkiyi birlikte ölçeriz.",
      cta: "info@pnd-labs.com",
    },
  },
  en: {
    nav: {
      proof: "Results",
      platform: "Platform",
      modules: "Modules",
      cycle: "Cycle",
      pilot: "Pilot",
      contact: "Book a demo",
    },
    hero: {
      eyebrow: "AI-powered production planning",
      title: "Unlock your hidden factory capacity.",
      text:
        "Rutinly APS creates feasible schedules by evaluating orders, routings, machines, shifts, setup and material constraints together.",
      primary: "Plan a pilot scenario",
      secondary: "Benchmark results",
      proof: "More output with the same resources. Shorter lead times for the same production load.",
    },
    proof: {
      eyebrow: "Measured on real production data",
      title: "Not a new machine. A smarter plan.",
      text:
        "Benchmark results from two customer factories show that value follows the plant constraint: due-date confidence in one case, released bottleneck capacity in another.",
      items: [
        {
          value: "75% → 94%",
          label: "OTIF improvement",
          note: "Due-date performance improvement across 49 work orders and 71 operations.",
        },
        {
          value: "+288 h",
          label: "Released capacity",
          note: "Bottleneck hours unlocked across 120 work orders and 513 operations.",
        },
        {
          value: "23 sec",
          label: "Plan generation",
          note: "A 500+ operation plan ready for comparison in seconds.",
        },
        {
          value: "Oct 22 → Oct 4",
          label: "Completion pulled forward",
          note: "Same factory and same order book, completed 18 days earlier.",
        },
      ],
    },
    platform: {
      eyebrow: "Decision layer on top of ERP/MES",
      title: "It plans when and in what sequence to produce.",
      text:
        "Rutinly APS does not replace ERP or MES. It turns orders, stock, shop-floor and execution data into planning decisions through time, capacity and constraints.",
      layers: [
        "ERP: orders, stock, purchasing and master data",
        "MES: shop-floor execution and production records",
        "Rutinly APS: finite capacity, optimization and scenario decisions",
      ],
    },
    modules: {
      eyebrow: "Product capabilities",
      title: "Run the plan as a decision system, not only a schedule.",
      items: [
        {
          icon: CalendarClock,
          title: "Finite capacity scheduling",
          text: "Creates realistic plans with machines, work centers, shifts, durations and resource availability.",
        },
        {
          icon: Route,
          title: "Constraint-based optimization",
          text: "Evaluates due dates, setup, resource utilization, priorities and routing flow together.",
        },
        {
          icon: Boxes,
          title: "Material availability",
          text: "Uses stock, supply and material availability dates as active planning inputs.",
        },
        {
          icon: Wrench,
          title: "Setup and tooling",
          text: "Includes fixtures, molds, tools and program changeovers in plan feasibility.",
        },
        {
          icon: GitCompareArrows,
          title: "What-if scenarios",
          text: "Compares alternative plans with KPI output when priorities, capacity, routes or dates change.",
        },
        {
          icon: BrainCircuit,
          title: "AI planning assistant",
          text: "Summarizes plan health, resource load and critical decision areas in natural language.",
        },
      ],
    },
    fit: {
      eyebrow: "Who is it for?",
      title: "Built for CNC-heavy, multi-operation precision manufacturers.",
      text:
        "It helps high-mix, multi-resource plants under due-date pressure make planning decisions faster, measurable and defensible.",
      items: ["Precision machining", "High operation count", "ERP/MES-enabled plants", "Shift and maintenance constraints"],
    },
    cycle: {
      eyebrow: "Planning cycle",
      title: "Not a one-time calculation. A continuously updated decision flow.",
      steps: [
        ["01", "Prepare data", "Orders, routings, resources, calendars, materials and execution data are collected."],
        ["02", "Optimize", "The planning engine schedules operations under finite capacity and constraints."],
        ["03", "Evaluate", "KPIs, bottlenecks, capacity load and material impact are reviewed."],
        ["04", "Decide", "Planners compare alternatives and release the right plan."],
        ["05", "Feed back", "Shop-floor execution updates the plan and triggers replanning when needed."],
      ],
    },
    pilot: {
      eyebrow: "Pilot approach",
      title: "Start with one critical CNC group or product family.",
      text:
        "Using anonymized data, we compare the current plan with Rutinly APS output and measure capacity, due-date confidence and planning time impact.",
      cta: "info@pnd-labs.com",
    },
  },
};

function App() {
  const [language, setLanguage] = useState("tr");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  const navItems = useMemo(
    () => [
      ["#proof", t.nav.proof],
      ["#platform", t.nav.platform],
      ["#modules", t.nav.modules],
      ["#cycle", t.nav.cycle],
      ["#pilot", t.nav.pilot],
    ],
    [t],
  );

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="PND Labs">
          <span className="brand-mark">PND</span>
          <span>PND Labs</span>
        </a>

        <nav className="nav-links" aria-label={language === "tr" ? "Ana navigasyon" : "Primary navigation"}>
          {navItems.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-menu">
            <button
              className="lang-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {language.toUpperCase()}
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {menuOpen && (
              <div className="lang-options" role="menu">
                <button type="button" role="menuitem" onClick={() => { setLanguage("en"); setMenuOpen(false); }}>
                  English
                </button>
                <button type="button" role="menuitem" onClick={() => { setLanguage("tr"); setMenuOpen(false); }}>
                  Türkçe
                </button>
              </div>
            )}
          </div>
          <a className="header-cta" href="#pilot">
            {t.nav.contact}
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/cnc-hero.jpg"
            aria-hidden="true"
          >
            <source src="/assets/rutinly-hero-video.mp4" type="video/mp4" />
          </video>
          <div className="hero-media" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="hero-text">{t.hero.text}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#pilot">
                {t.hero.primary}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href="#proof">
                {t.hero.secondary}
              </a>
            </div>
            <p className="hero-proof">{t.hero.proof}</p>
          </div>

          <div className="hero-dashboard" aria-label="Rutinly APS plan ozeti">
            <div className="dashboard-top">
              <span className="status-dot" />
              <strong>Rutinly APS</strong>
              <span>Live plan</span>
            </div>
            <div className="score-row">
              <span>Plan güven skoru</span>
              <strong>94%</strong>
            </div>
            <div className="machine-list">
              {["CNC-05", "5X-02", "CMM-QA"].map((label, index) => (
                <div key={label} className="machine-row">
                  <span>{label}</span>
                  <b style={{ "--w": `${76 + index * 7}%` }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section proof-section" id="proof">
          <div className="section-heading">
            <p className="eyebrow">{t.proof.eyebrow}</p>
            <h2>{t.proof.title}</h2>
            <p>{t.proof.text}</p>
          </div>
          <div className="proof-grid">
            {t.proof.items.map((item) => (
              <article className="proof-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section platform-section" id="platform">
          <div className="platform-copy">
            <p className="eyebrow">{t.platform.eyebrow}</p>
            <h2>{t.platform.title}</h2>
            <p>{t.platform.text}</p>
          </div>
          <div className="layer-stack" aria-label="Rutinly APS sistem katmanlari">
            {t.platform.layers.map((layer, index) => (
              <div className="layer-row" key={layer}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{layer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section fit-section" id="fit">
          <div>
            <p className="eyebrow">{t.fit.eyebrow}</p>
            <h2>{t.fit.title}</h2>
            <p>{t.fit.text}</p>
          </div>
          <div className="fit-tags">
            {t.fit.items.map((item) => (
              <span key={item}>
                <CheckCircle2 size={18} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="section modules-section" id="modules">
          <div className="section-heading">
            <p className="eyebrow">{t.modules.eyebrow}</p>
            <h2>{t.modules.title}</h2>
          </div>
          <div className="module-grid">
            {t.modules.items.map((item) => {
              const Icon = item.icon;
              return (
                <article className="module-card" key={item.title}>
                  <Icon size={28} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section cycle-section" id="cycle">
          <div className="section-heading">
            <p className="eyebrow">{t.cycle.eyebrow}</p>
            <h2>{t.cycle.title}</h2>
          </div>
          <div className="cycle-list">
            {t.cycle.steps.map(([number, title, text]) => (
              <article className="cycle-step" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pilot-section" id="pilot">
          <div>
            <p className="eyebrow">{t.pilot.eyebrow}</p>
            <h2>{t.pilot.title}</h2>
            <p>{t.pilot.text}</p>
          </div>
          <a className="btn btn-primary" href="mailto:info@pnd-labs.com">
            {t.pilot.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <strong>PND Labs</strong>
        <span>Rutinly APS - AI powered production planning</span>
      </footer>
    </div>
  );
}

export default App;

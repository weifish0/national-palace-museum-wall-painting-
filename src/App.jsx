import { useEffect } from 'react';
import {
  CircleDotDashed,
  Gem,
  Leaf,
  Mountain,
  PenLine,
  TrainFront,
  Waves,
} from 'lucide-react';
import mockPainting from '../assets/mock painting.png';
import posterImage from '../assets/poster.png';
import heroSectionImage from '../assets/hero-section.png';
import wallPaintingDraft from '../assets/wall painting draft.png';

const conceptCards = [
  {
    title: '歷史的流動',
    copy:
      '文物不再靜止於展櫃，而是隨著城市的節奏向外延展。青銅器、瓷器、玉石與山水意象，被轉化成牆面上的流線與節奏，讓歷史成為日常路徑的一部分。',
    icon: Waves,
  },
  {
    title: '工程的連結',
    copy:
      '捷運工程不只是交通建設，也是一段城市共同完成的時間。高架、軌道、施工機具與列車被轉化為畫面中的節奏，讓建設過程與文化記憶並置。',
    icon: Mountain,
  },
  {
    title: '城市的共融',
    copy:
      '作品在公共空間中呈現多元包容，使故宮文化、捷運工程與市民日常交會。日常通勤不只是移動，也能成為一次短暫而美好的文化相遇。',
    icon: TrainFront,
  },
];

const narrative = [
  ['源起', '遠山與雲霧開啟文化長卷，為捷運沿線的城市旅程揭開序幕。'],
  ['典藏', '青銅器、陶瓷與書畫意象浮現，呈現故宮典藏的時間厚度。'],
  ['工藝與營造', '施工平台、機具與工程線條進入畫面，讓建設進程成為公共記憶的一部分。'],
  ['軌道延伸', '高架與軌道向城市伸展，串聯文化、工程與日常動線。'],
  ['日常穿梭', '列車與行人景象交會，使捷運成為城市生活的連結介面。'],
  ['城市遠景', '台北天際線、山景與流線收束，指向未來的城市脈動。'],
];

const elements = [
  {
    title: '山水意境',
    copy:
      '山水建立東方空間感，也作為故宮文化段落的柔性開場。雲霧讓牆面不只是平面，而像一段正在展開的城市旅程。',
    icon: Mountain,
  },
  {
    title: '典藏器物',
    copy:
      '青銅器與陶瓷承載歷史厚度，紋樣可轉化為遠距可辨識的幾何節奏，讓古文明以現代方式進入街道。',
    icon: CircleDotDashed,
  },
  {
    title: '書畫筆韻',
    copy:
      '書畫線條不作為資訊文字，而是轉化成速度、氣韻與文化流動，呼應捷運行進的節奏。',
    icon: PenLine,
  },
  {
    title: '捷運工程',
    copy:
      '施工機具、工程架構與軌道延伸被轉譯為畫面節奏，呈現 CF690B 捷運外牆與城市建設的現場感。',
    icon: TrainFront,
  },
  {
    title: '城市脈動',
    copy:
      '天際線、摩天輪與通勤人群使畫面回到市民日常，讓公共藝術成為城市辨識與生活記憶的交會點。',
    icon: Waves,
  },
  {
    title: '永續共創',
    copy:
      '以柔和色彩與連續構圖降低長牆壓迫，使捷運建設、文化推廣與地方生活形成可共享的公共風景。',
    icon: Leaf,
  },
];

const wallSegments = [
  '山水啟程',
  '故宮文化',
  '典藏器物',
  '書畫筆韻',
  '工程起點',
  '捷運營造',
  '軌道延伸',
  '列車穿越',
  '日常穿梭',
  '城市生活',
  '城市遠景',
  '未來脈動',
];

const publicValues = [
  [
    '文化可親近',
    '讓故宮意象走出展廳，進入日常通勤路徑，使文化不再只存在於特定場館，而能在城市裡自然被遇見。',
  ],
  [
    '空間辨識度',
    '透過明亮而連續的視覺設計，提升外牆與街角的城市記憶點，使原本沉重的邊界轉化為具有辨識度的公共景觀。',
  ],
  [
    '行人友善',
    '以柔和色彩、大尺度圖形與流動構圖改善長牆壓迫感，讓行人經過時感受到開放、明亮與陪伴。',
  ],
  [
    '教育延伸',
    '作品以文物、山水、城市與數位光點作為入口，讓路過者自然接觸文化符號，產生對故宮、台北與歷史的好奇。',
  ],
];

const palette = [
  ['玉青', '#BFD8CF', '代表典藏、山水與城市綠意的清潤基調。'],
  ['霧藍', '#8FB8C9', '代表捷運流動、城市遠景與開放感。'],
  ['米白', '#F4F1E8', '作為雲霧、留白與牆面呼吸感的基底。'],
  ['淺金', '#E7C988', '象徵時間、光線與文化溫度。'],
  ['青綠', '#6E8F82', '承載古文明的重量與自然層次。'],
  ['霧灰', '#C8CED2', '平衡工程線條，使整體更穩重並適合公共空間。'],
];

function App() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
    );

    const showVisibleItems = () => {
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
          item.classList.add('is-visible');
        }
        observer.observe(item);
      });
    };

    requestAnimationFrame(showVisibleItems);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-rice text-ink">
      <SiteHeader />
      <Hero />
      <ProjectOverview />
      <VisualPreview />
      <Concept />
      <VisualNarrative />
      <KeyElements />
      <WallStrategy />
      <PublicValue />
      <ColorSystem />
      <Closing />
    </main>
  );
}

function VisualPreview() {
  return (
    <section id="visual-preview" className="section-wrap visual-preview-band">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:items-end">
          <SectionTitle title="視覺示意" subtitle="以海報總覽整合文化、工程與城市脈動" />
          <p className="reveal proposal-copy max-w-3xl lg:justify-self-end">
            新版提案以總覽海報建立審查閱讀順序，將設計理念、視覺敘事、主要元素、牆面配置與色彩系統整合為一張可快速理解的文化工程藍圖。
          </p>
        </div>

        <div className="mt-12 grid gap-6">
          <figure className="reveal image-feature poster-study">
            <div className="image-frame">
              <img src={posterImage} alt="《流動的故宮》台北捷運外牆彩繪提案總覽海報" loading="lazy" />
            </div>
            <figcaption>
              <span>提案總覽海報</span>
              以 CF690B 捷運外牆為場域，整合故宮文化、捷運工程與城市脈動，建立可供審查、溝通與後續深化的整體視覺語言。
            </figcaption>
          </figure>

          <figure className="reveal image-feature">
            <div className="image-frame scroll-composition">
              <img
                src={wallPaintingDraft}
                alt="《流動的故宮》彩繪長卷總構圖示意"
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>長卷總構圖</span>
              以山水、故宮建築、典藏器物、書畫筆韻、捷運工程與台北天際線串聯一段可步行閱讀的文化旅程。
            </figcaption>
          </figure>

          <figure className="reveal image-feature onsite-study" style={{ transitionDelay: '120ms' }}>
            <div className="image-frame">
              <img
                src={mockPainting}
                alt="台北捷運外牆彩繪現地模擬示意"
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>現地模擬</span>
              將彩繪置入街道尺度中觀察，使作品不只停留於圖像本身，也能與樹蔭、步行動線、轉角視線與城市日常共同成立。
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/45 bg-rice/78 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-serif text-lg font-semibold tracking-normal text-ink">
          流動的故宮
        </a>
        <div className="hidden items-center gap-8 text-sm text-ink/72 md:flex">
          <a href="#overview" className="nav-link">
            專案概述
          </a>
          <a href="#visual-preview" className="nav-link">
            視覺示意
          </a>
          <a href="#narrative" className="nav-link">
            視覺敘事
          </a>
          <a href="#wall" className="nav-link">
            牆面策略
          </a>
          <a href="#palette" className="nav-link">
            色彩系統
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section relative min-h-[92svh] overflow-hidden pt-24">
      <HeroOrnaments />
      <div className="relative z-10 mx-auto grid min-h-[calc(92svh-6rem)] max-w-7xl items-center gap-12 px-5 pb-16 md:grid-cols-[0.78fr_1.22fr] md:px-8">
        <div className="reveal max-w-3xl">
          <h1 className="hero-title font-serif text-[clamp(3.25rem,5vw,4rem)] font-semibold leading-[0.95] tracking-normal text-ink">
            《流動的故宮》
          </h1>
          <p className="mt-7 max-w-2xl text-[clamp(1.35rem,3vw,2.65rem)] font-light leading-tight text-bronze">
            從歷史走進城市的捷運外牆彩繪提案
          </p>
          <p className="mt-10 max-w-xl border-l border-gold/70 pl-6 font-serif text-2xl leading-relaxed text-ink/78 md:text-3xl">
            「讓典藏不只被凝視，也隨著城市的步伐流動。」
          </p>
          <p className="mt-10 max-w-fit border-y border-ink/10 py-4 text-sm tracking-[0.16em] text-ink/66">
            CF690B 捷運外牆｜約 34m｜公共藝術彩繪提案
          </p>
        </div>
        <div className="reveal hero-scroll-wrap" style={{ transitionDelay: '160ms' }}>
          <CulturalScroll />
        </div>
      </div>
    </section>
  );
}

function HeroOrnaments() {
  return (
    <div className="absolute inset-0">
      <div className="mist mist-a" />
      <div className="mist mist-b" />
      <div className="light-field" />
      <svg
        className="flow-lines"
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M-40 520 C 170 410, 260 590, 465 490 S 830 340, 1040 455 1295 560, 1480 408" />
        <path d="M-60 600 C 210 520, 330 655, 545 565 S 875 432, 1105 535 1280 650, 1500 500" />
        <path className="gold-line" d="M-80 380 C 170 300, 328 335, 520 280 S 880 170, 1110 245 1300 342, 1505 220" />
        <path className="gold-line thin" d="M-80 680 C 215 610, 382 710, 615 630 S 955 512, 1190 590 1340 618, 1510 530" />
      </svg>
    </div>
  );
}

function CulturalScroll() {
  return (
    <figure className="hero-preview-card">
      <img src={heroSectionImage} alt="《流動的故宮》台北捷運外牆彩繪提案總覽海報" />
    </figure>
  );
}

function ProjectOverview() {
  return (
    <section id="overview" className="section-wrap">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.36fr_0.64fr] md:px-8">
        <SectionTitle title="專案概述" subtitle="文化、工程與城市之間的過渡空間" />
        <div className="reveal">
          <p className="proposal-copy">
            本案以 CF690B 捷運外牆彩繪為載體，將故宮典藏的文化深度、捷運工程的時間進程與台北城市脈動整合為可親近的公共藝術。作品不是單純將文物排列於牆面，而是以流動線條串聯山水、器物、書畫、施工場景、軌道與城市遠景，使原本沉默的長牆成為一段可行走、可停留、可拍照、可感受的文化廊道。
          </p>
          <p className="mt-7 font-serif text-3xl leading-relaxed text-bronze md:text-4xl">
            這面牆將不只是街道邊界，而是故宮文化、捷運建設與市民日常之間的過渡空間。
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              ['牆面', 'CF690B'],
              ['總長', '約 34m'],
              ['比例', '35 / 35 / 30'],
            ].map(([label, value]) => (
              <div key={label} className="metric-card">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Concept() {
  return (
    <section className="section-wrap bg-white/38">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle title="設計理念" subtitle="以流動觀看歷史，以城市承接典藏" centered />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {conceptCards.map((item, index) => (
            <ConceptCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ConceptCard({ item, index }) {
  const Icon = item.icon;
  return (
    <article className="reveal art-card min-h-[320px]" style={{ transitionDelay: `${index * 90}ms` }}>
      <div className="icon-ring">
        <Icon size={30} strokeWidth={1.6} />
      </div>
      <h3 className="mt-8 font-serif text-3xl font-semibold text-ink">{item.title}</h3>
      <p className="mt-5 text-base leading-8 text-ink/68">{item.copy}</p>
      <div className="card-wave" />
    </article>
  );
}

function VisualNarrative() {
  return (
    <section id="narrative" className="section-wrap narrative-band">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle title="視覺敘事" subtitle="從左至右展開的城市文化長卷" />
        <div className="reveal mt-12 timeline-scroll pb-5">
          <div className="timeline-track">
            {narrative.map(([title, copy], index) => (
              <article key={title} className="timeline-item">
                <span className="timeline-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="timeline-dot" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="reveal mt-10">
          <MuralRibbon />
        </div>
      </div>
    </section>
  );
}

function MuralRibbon() {
  return (
    <figure className="mural-ribbon">
      <img src={wallPaintingDraft} alt="《流動的故宮》彩繪長卷總構圖示意" loading="lazy" />
    </figure>
  );
}

function KeyElements() {
  return (
    <section className="section-wrap">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle title="主要視覺元素" subtitle="以文化符號建立可辨識、可延展的公共語彙" centered />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {elements.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="reveal element-card" style={{ transitionDelay: `${index * 45}ms` }}>
                <Icon size={24} strokeWidth={1.7} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WallStrategy() {
  return (
    <section id="wall" className="section-wrap wall-band">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle title="牆面配置策略" subtitle="以 35 / 35 / 30 建立文化、工程與城市節奏" />
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <div className="reveal specification-card">
            <p>
              由於牆面尺度狹長，設計上以整體總構圖統整後再分段深化。新版海報將牆面閱讀比例設定為故宮文化 35%、捷運工程 35%、城市脈動 30%，讓文化敘事、施工現場與城市遠景形成清楚而連續的節奏。
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['故宮文化', '約 35%，以山水、宮殿、器物與書畫建立文化入口。'],
                ['捷運工程', '約 35%，以施工機具、工程平台與軌道延伸呈現建設進程。'],
                ['城市脈動', '約 30%，以列車、通勤人群與台北遠景收束公共記憶。'],
                ['總長', '約 34 公尺，適合以步行速度分段閱讀。'],
                ['基座建議', '底部保留低彩度基座，降低視覺干擾並增加牆面穩定感。'],
                ['銜接方式', '分段邊緣以雲霧、軌道、山勢與流線銜接，避免重要主體落在接縫處。'],
              ].map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal specification-card" style={{ transitionDelay: '120ms' }}>
            <p>
              典藏器物、捷運工程、列車與台北天際線等主視覺元素應落在完整段落中，確保施工與觀看效果。整體分段以閱讀節奏為主，讓牆面在步行速度下仍能保持連續性。
            </p>
            <div className="mt-8 wall-ratio" aria-label="故宮文化、捷運工程、城市脈動比例示意">
              <div className="ratio-part culture">
                <span>故宮文化</span>
                <strong>35%</strong>
              </div>
              <div className="ratio-part engineering">
                <span>捷運工程</span>
                <strong>35%</strong>
              </div>
              <div className="ratio-part city">
                <span>城市脈動</span>
                <strong>30%</strong>
              </div>
            </div>
            <div className="mt-8 wall-strip" aria-label="十二段牆面配置示意">
              {wallSegments.map((segment, index) => (
                <div key={segment} className="wall-segment">
                  <span>{index + 1}</span>
                  <strong>{segment}</strong>
                </div>
              ))}
            </div>
            <div className="mt-7 h-10 border-t border-ink/10 bg-gradient-to-r from-bronze/20 via-rice to-porcelain/20" />
          </div>
        </div>
      </div>
    </section>
  );
}

function PublicValue() {
  return (
    <section className="section-wrap">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle title="公共藝術價值" subtitle="從美化牆面，走向城市文化經驗的建立" centered />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {publicValues.map(([title, copy], index) => (
            <article key={title} className="reveal value-block" style={{ transitionDelay: `${index * 70}ms` }}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ColorSystem() {
  return (
    <section id="palette" className="section-wrap bg-white/36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTitle title="色彩系統" subtitle="明亮、穩重，讓文化符號適合進入公共空間" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {palette.map(([name, hex, meaning], index) => (
            <article key={name} className="reveal swatch-card" style={{ transitionDelay: `${index * 55}ms` }}>
              <div className="swatch" style={{ background: hex }} />
              <div>
                <h3>{name}</h3>
                <p>{meaning}</p>
                <span>{hex}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing-section relative overflow-hidden px-5 py-28 md:px-8 md:py-36">
      <HeroOrnaments />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <Gem className="mx-auto mb-8 text-gold" size={40} strokeWidth={1.3} />
        <h2 className="reveal font-serif text-[clamp(2.4rem,6vw,5.7rem)] font-semibold leading-tight text-ink">
          「這面牆，不只是被彩繪的牆；它將成為城市裡一段可以步行的博物館。」
        </h2>
        <p className="reveal mx-auto mt-9 max-w-3xl text-xl leading-9 text-ink/70 md:text-2xl">
          在捷運串連的城市中，遇見永恆的故宮之美。
        </p>
      </div>
    </section>
  );
}

function SectionTitle({ title, subtitle, centered = false }) {
  return (
    <div className={`reveal ${centered ? 'mx-auto max-w-3xl text-center' : ''}`}>
      <p className="section-kicker">{title}</p>
      <h2 className="mt-4 font-serif text-[clamp(2.25rem,4vw,4.65rem)] font-semibold leading-tight tracking-normal text-ink">
        {subtitle}
      </h2>
    </div>
  );
}

export default App;

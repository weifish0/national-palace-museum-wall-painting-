import { useEffect } from 'react';
import {
  CircleDotDashed,
  Gem,
  Landmark,
  Leaf,
  Mountain,
  PenLine,
  Sparkles,
  TrainFront,
  Waves,
} from 'lucide-react';
import mockPainting from '../assets/mock painting.png';
import wallPaintingDraft from '../assets/wall painting draft.png';

const conceptCards = [
  {
    title: '歷史的流動',
    copy:
      '文物不再靜止於展櫃，而是隨著城市的節奏向外延展。青銅器、瓷器、玉石與山水意象，被轉化成牆面上的流線與節奏，讓歷史成為日常路徑的一部分。',
    icon: Waves,
  },
  {
    title: '城市的長卷',
    copy:
      '狹長牆面被視為一卷當代山水。行人移動的步伐，成為觀看作品的時間軸；每一段畫面都是旅程中的一站，從山水、宮殿、文物，逐漸抵達台北城市與未來光景。',
    icon: Mountain,
  },
  {
    title: '通勤的美學',
    copy:
      '捷運的速度線被轉化為書法筆勢、雲霧軌跡與城市光流。日常通勤不只是移動，也能成為一次短暫而美好的文化相遇。',
    icon: TrainFront,
  },
];

const narrative = [
  ['台北山水入口', '遠山、雲霧與流動線條，為旅程揭開序幕。'],
  ['故宮啟程', '故宮建築輪廓從山水間浮現，象徵文化入口。'],
  ['青銅器時代', '青銅器紋樣帶出古文明的重量與時間感。'],
  ['書法流動', '抽象筆觸化為捷運速度線，使文字精神轉為城市動能。'],
  ['山水長卷', '宋代山水意象延展成河流、道路與城市節奏。'],
  ['青花瓷城市', '青花瓷紋路轉化為捷運路網與城市脈絡。'],
  ['捷運穿越故宮', '現代列車穿越文物、山水與城市，成為整體主視覺中心。'],
  ['翠玉白菜城市綠洲', '經典典藏轉化為玉綠色的城市生命力。'],
  ['台北天際線與未來光點', '城市、山景、河岸與數位光點收束，指向未來的文化延伸。'],
];

const elements = [
  {
    title: '山水與雲霧',
    copy:
      '山水建立東方空間感，也作為段落之間的柔性轉場。雲霧讓牆面不只是平面，而像一段正在展開的空間旅程。',
    icon: Mountain,
  },
  {
    title: '故宮建築輪廓',
    copy:
      '以輪廓與比例暗示故宮意象，不追求寫實複製，而是讓建築成為文化入口的象徵。',
    icon: Landmark,
  },
  {
    title: '青銅器紋樣',
    copy:
      '青銅器承載歷史厚度，紋樣可轉化為可遠距辨識的幾何節奏，讓古文明以現代方式進入街道。',
    icon: CircleDotDashed,
  },
  {
    title: '書法筆觸',
    copy:
      '不放可讀文字，避免資訊干擾。以抽象筆勢表現速度、氣韻與文化流動。',
    icon: PenLine,
  },
  {
    title: '青花瓷紋',
    copy:
      '藍白曲線連接城市道路、捷運路線與博物館記憶，使瓷器紋樣成為城市路網的一部分。',
    icon: Waves,
  },
  {
    title: '捷運列車與軌道線',
    copy:
      '捷運象徵台北的日常流動。畫面中的列車以抽象方式呈現，避免使用官方識別，但保留城市交通的速度感。',
    icon: TrainFront,
  },
  {
    title: '翠玉白菜',
    copy:
      '以玉綠形體轉化為城市綠洲，成為整體畫面中最具親和力與辨識度的視覺焦點。',
    icon: Leaf,
  },
  {
    title: '數位光點',
    copy:
      '象徵博物館知識的數位化、開放與未來延伸，讓古典文化與當代科技產生連結。',
    icon: Sparkles,
  },
];

const wallSegments = [
  '山水入口',
  '故宮啟程',
  '青銅器',
  '書法流動',
  '山水長卷',
  '青花瓷',
  '捷運穿越',
  '翠玉白菜',
  '城市生活',
  '捷運站意象',
  '台北城市',
  '數位博物館',
  '未來文化',
  '側牆收束',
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
  ['玉石綠', '#7FBFAE', '代表典藏、生命力與城市綠意。'],
  ['青花瓷藍', '#2E79A8', '代表記憶、流動與東方工藝的清澈感。'],
  ['米白', '#F8F4EA', '作為雲霧、留白與牆面呼吸感的基底。'],
  ['淡金', '#D7B76A', '象徵時間、光線與文化的溫度。'],
  ['青銅綠', '#557C6D', '承載古文明的重量與歷史層次。'],
  ['霧灰', '#D7DADD', '平衡牆面背景，使整體更穩重並適合公共空間。'],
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
          <SectionTitle title="視覺示意" subtitle="從總構圖到現地牆面，讓長卷進入城市" />
          <p className="reveal proposal-copy max-w-3xl lg:justify-self-end">
            兩張示意圖分別呈現作品的完整敘事長卷，以及彩繪落於街道現場後的觀看尺度。前者確認歷史、文物、捷運與城市之間的流動關係；後者回應行人視角、樹影、街廓與長牆本身的公共性。
          </p>
        </div>

        <div className="mt-12 grid gap-6">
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
              以山水、故宮建築、青銅器、書法、青花瓷、捷運列車、翠玉白菜與台北天際線串聯一段可步行閱讀的文化旅程。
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
      <div className="relative z-10 mx-auto grid min-h-[calc(92svh-6rem)] max-w-7xl items-center gap-12 px-5 pb-16 md:grid-cols-[0.92fr_1.08fr] md:px-8">
        <div className="reveal max-w-3xl">
          <h1 className="font-serif text-[clamp(4.15rem,10vw,9.3rem)] font-semibold leading-[0.95] tracking-normal text-ink">
            《流動的故宮》
          </h1>
          <p className="mt-7 max-w-2xl text-[clamp(1.35rem,3vw,2.65rem)] font-light leading-tight text-bronze">
            從歷史走進城市的捷運外牆彩繪提案
          </p>
          <p className="mt-10 max-w-xl border-l border-gold/70 pl-6 font-serif text-2xl leading-relaxed text-ink/78 md:text-3xl">
            「讓典藏不只被凝視，也隨著城市的步伐流動。」
          </p>
          <p className="mt-10 max-w-fit border-y border-ink/10 py-4 text-sm tracking-[0.16em] text-ink/66">
            台北捷運外牆｜約 34.9m × 2.4m｜公共藝術彩繪提案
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
    <div className="relative h-[370px] rounded-sm border border-white/65 bg-white/45 shadow-proposal backdrop-blur-sm md:h-[520px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 860 520" aria-hidden="true">
        <defs>
          <linearGradient id="scrollWave" x1="0" x2="1">
            <stop offset="0" stopColor="#7FBFAE" />
            <stop offset="0.52" stopColor="#2E79A8" />
            <stop offset="1" stopColor="#D7B76A" />
          </linearGradient>
          <linearGradient id="mountainFade" x1="0" x2="1">
            <stop offset="0" stopColor="#CFE6DF" stopOpacity="0.98" />
            <stop offset="1" stopColor="#557C6D" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M0 346 C 110 282, 186 354, 278 295 C 381 230, 452 338, 568 258 C 682 181, 750 284, 860 222 L860 520 L0 520 Z"
          fill="url(#mountainFade)"
          opacity=".48"
        />
        <path
          d="M52 326 C 126 247, 188 380, 260 288 C 327 204, 400 342, 488 251 C 588 147, 690 330, 818 182"
          fill="none"
          stroke="#173F3A"
          strokeWidth="2"
          opacity=".24"
        />
        <path
          d="M-6 326 C 108 254, 180 405, 318 332 C 475 250, 577 367, 718 300 C 778 272, 820 245, 884 252"
          fill="none"
          stroke="url(#scrollWave)"
          strokeWidth="7"
          strokeLinecap="round"
          opacity=".78"
        />
        <path
          d="M-14 376 C 104 324, 182 458, 322 389 C 466 318, 582 420, 706 364 C 782 329, 820 328, 875 341"
          fill="none"
          stroke="#D7B76A"
          strokeWidth="2"
          opacity=".82"
        />
        <g transform="translate(494 204)" opacity=".82">
          <rect x="0" y="80" width="204" height="42" rx="18" fill="#F8F4EA" stroke="#173F3A" strokeWidth="4" />
          <rect x="26" y="91" width="32" height="15" rx="3" fill="#2E79A8" opacity=".45" />
          <rect x="70" y="91" width="32" height="15" rx="3" fill="#2E79A8" opacity=".45" />
          <rect x="114" y="91" width="32" height="15" rx="3" fill="#2E79A8" opacity=".45" />
          <circle cx="48" cy="125" r="8" fill="#173F3A" />
          <circle cx="156" cy="125" r="8" fill="#173F3A" />
          <path d="M-35 136 H250" stroke="#173F3A" strokeWidth="4" strokeLinecap="round" opacity=".55" />
        </g>
        <g transform="translate(244 180)" opacity=".64">
          <path d="M0 132 H156 M20 132 V64 H136 V132 M44 64 V28 H112 V64 M74 28 V0" stroke="#557C6D" strokeWidth="5" fill="none" />
          <path d="M8 82 H148" stroke="#D7B76A" strokeWidth="3" />
        </g>
        <g transform="translate(606 84)" opacity=".48">
          <rect x="48" y="52" width="18" height="106" fill="#2E79A8" />
          <rect x="78" y="28" width="20" height="130" fill="#557C6D" />
          <rect x="110" y="70" width="14" height="88" fill="#7FBFAE" />
          <path d="M0 158 H162" stroke="#173F3A" strokeWidth="3" />
        </g>
        <circle cx="186" cy="352" r="42" fill="#7FBFAE" opacity=".3" />
        <path d="M180 310 C 138 338, 142 382, 183 404 C 230 382, 229 336, 180 310 Z" fill="#7FBFAE" opacity=".72" />
        {Array.from({ length: 30 }).map((_, index) => (
          <circle
            key={index}
            cx={92 + ((index * 67) % 710)}
            cy={76 + ((index * 43) % 260)}
            r={index % 4 === 0 ? 2.8 : 1.7}
            fill={index % 3 === 0 ? '#D7B76A' : '#2E79A8'}
            opacity=".52"
          />
        ))}
      </svg>
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-ink/10 pt-4 text-xs tracking-[0.18em] text-ink/55">
        <span>歷史</span>
        <span>城市</span>
        <span>未來</span>
      </div>
    </div>
  );
}

function ProjectOverview() {
  return (
    <section id="overview" className="section-wrap">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.36fr_0.64fr] md:px-8">
        <SectionTitle title="專案概述" subtitle="城市與博物館之間的過渡空間" />
        <div className="reveal">
          <p className="proposal-copy">
            本提案以台北捷運外牆為載體，將故宮典藏的文化深度轉譯為城市日常可親近的公共藝術。作品不是單純將文物排列於牆面，而是以流動線條串聯山水、器物、書法、城市與捷運速度，使原本沉默的長牆成為一段可行走、可停留、可拍照、可感受的文化廊道。
          </p>
          <p className="mt-7 font-serif text-3xl leading-relaxed text-bronze md:text-4xl">
            這面牆將不只是街道邊界，而是城市與博物館之間的過渡空間。
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              ['總長', '約 34.9m'],
              ['主牆', '約 32.5m'],
              ['高度', '約 2.4m'],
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
        <div className="reveal mt-12 overflow-x-auto pb-5">
          <div className="timeline-track min-w-[1120px]">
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
    <div className="mural-ribbon">
      <svg viewBox="0 0 1180 190" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 128 C 110 82, 156 150, 252 100 C 356 46, 446 138, 548 82 C 660 20, 742 120, 840 74 C 958 18, 1052 130, 1180 62 L1180 190 L0 190 Z" fill="#CFE6DF" opacity=".74" />
        <path d="M0 122 C 142 74, 220 154, 360 104 S 576 44, 720 94 S 958 158, 1180 76" fill="none" stroke="#2E79A8" strokeWidth="5" opacity=".62" />
        <path d="M0 147 C 132 94, 238 180, 376 132 S 610 72, 758 124 S 968 174, 1180 108" fill="none" stroke="#D7B76A" strokeWidth="2.4" opacity=".82" />
        <path d="M100 142 C 128 96, 168 80, 216 132" fill="none" stroke="#173F3A" strokeWidth="2.5" opacity=".22" />
        <path d="M448 130 C 500 84, 544 94, 612 140" fill="none" stroke="#173F3A" strokeWidth="2.5" opacity=".22" />
        <g transform="translate(655 74)" opacity=".72">
          <rect x="0" y="28" width="164" height="36" rx="15" fill="#F8F4EA" stroke="#173F3A" strokeWidth="3" />
          <path d="M20 39 H50 M68 39 H98 M116 39 H144" stroke="#2E79A8" strokeWidth="6" strokeLinecap="round" opacity=".45" />
        </g>
        <g transform="translate(300 76)" opacity=".72">
          <path d="M12 58 C-8 25, 18 0, 52 10 C 82 18, 88 48, 62 70 C 45 84, 24 77, 12 58 Z" fill="#557C6D" />
          <path d="M20 30 H64 M20 48 H64" stroke="#D7B76A" strokeWidth="2" opacity=".6" />
        </g>
        <g transform="translate(860 62)" opacity=".72">
          <path d="M58 8 C 10 28, 8 76, 56 102 C 106 76, 108 30, 58 8 Z" fill="#7FBFAE" />
          <path d="M58 16 C 44 44, 44 72, 58 96" stroke="#F8F4EA" strokeWidth="3" fill="none" opacity=".8" />
        </g>
      </svg>
    </div>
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
        <SectionTitle title="牆面配置策略" subtitle="以總構圖統整，分段校正、銜接與施工溝通" />
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <div className="reveal specification-card">
            <p>
              由於牆面尺度狹長，設計上建議先建立一張整體總構圖，再將牆面分段處理，方便設計校正、後期拼接與施工溝通。
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['主牆', '約 32.5m，可分為 13 段，每段約 2.5m。'],
                ['側牆', '約 2.4m，可作為轉角收尾。'],
                ['總高度', '約 2.4m。'],
                ['主要彩繪區', '約 2.0m。'],
                ['基座建議', '底部約 40cm 保留低彩度基座，降低視覺干擾並增加牆面穩定感。'],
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
              翠玉白菜、捷運列車、台北天際線等主視覺元素應落在完整段落中，確保施工與觀看效果。整體分段以閱讀節奏為主，讓牆面在步行速度下仍能保持連續性。
            </p>
            <div className="mt-8 wall-strip" aria-label="十四段牆面配置示意">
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
          《流動的故宮》希望讓歷史不再遙遠，讓每一次通勤、等待與經過，都成為與文化相遇的片刻。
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

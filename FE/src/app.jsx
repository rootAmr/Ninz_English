import {activePromotion} from './pricing.mjs';

const data = CATALOG_DATA;
const preview = INTERNAL_PREVIEW;
const currency = new Intl.NumberFormat('id-ID', {style: 'currency', currency: 'IDR', maximumFractionDigits: 0});

function ArrowRightIcon() {
  return (
    <svg className="icon icon-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3.5v9m0 0L4.5 9M8 12.5 11.5 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function MenuIcon({open}) {
  if (open) {
    return (
      <svg className="icon" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    );
  }
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 6h13M3.5 10h13M3.5 14h13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="icon icon-check" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" fillOpacity="0.14"/>
      <path d="M5 8.2 7 10.2 11.2 5.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function BookOpenIcon({size = 18}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14.5a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 0 2 20.5v-15Z" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14.5a1.5 1.5 0 0 1 1.5-1.5h6a2.5 2.5 0 0 1 2.5 2.5v-15Z" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ChatBubbleIcon({size = 20}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H9l-4.2 3.4A.5.5 0 0 1 4 19V6.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8.5 9h7M8.5 12h4.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"/>
    </svg>
  );
}

function GlobeIcon({size = 20}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.65"/>
      <ellipse cx="12" cy="12" rx="3.8" ry="9" stroke="currentColor" strokeWidth="1.65"/>
      <path d="M3.5 9.5h17M3.5 14.5h17" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"/>
    </svg>
  );
}

function ClipboardCheckIcon({size = 20}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="4.5" width="14" height="16.5" rx="2.5" stroke="currentColor" strokeWidth="1.65"/>
      <path d="M9 4.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1H9v-1Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round"/>
      <path d="m9 13 2 2 4-4" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function GraduationCapIcon({size = 20}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round"/>
      <path d="M6.5 11.5v4.6c0 1.4 2.5 2.9 5.5 2.9s5.5-1.5 5.5-2.9v-4.6" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M21.5 10v5.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"/>
    </svg>
  );
}

const programImages = {
  'general-english': {
    src: 'images/program-general-english.jpg',
    alt: 'Peserta mengikuti kelas bahasa Inggris online dengan headphone dan laptop'
  },
  ielts: {
    src: 'images/program-ielts.jpg',
    alt: 'Suasana belajar persiapan ujian IELTS dengan buku dan catatan di meja belajar'
  },
  toefl: {
    src: 'images/program-toefl.jpg',
    alt: 'Meja belajar terstruktur dengan laptop dan buku catatan untuk latihan TOEFL'
  },
  mentoring: {
    src: 'images/program-mentoring.jpg',
    alt: 'Buku catatan, pena, dan perangkat kerja untuk pendampingan esai beasiswa'
  }
};

const abroadVisuals = [
  {
    id: 'uk-london',
    src: 'images/abroad-london.jpg',
    alt: 'Menara Big Ben di London dengan langit biru cerah',
    city: 'London · UK',
    caption: 'Kesiapan studi & komunikasi global',
    tone: 'sky'
  },
  {
    id: 'uk-glasgow',
    src: 'images/abroad-glasgow.jpg',
    alt: 'Gedung universitas bersejarah dengan halaman rumput hijau di Skotlandia',
    city: 'Glasgow · UK',
    caption: 'Target kampus & program internasional',
    tone: 'teal'
  },
  {
    id: 'uk-campus',
    src: 'images/abroad-campus.jpg',
    alt: 'Pelajar berjalan di halaman kampus universitas luar negeri yang cerah',
    city: 'Oxford · UK',
    caption: 'Persiapan tes bahasa untuk studi lanjut',
    tone: 'coral'
  },
  {
    id: 'kr-seoul',
    src: 'images/abroad-seoul.jpg',
    alt: 'Pemandangan kota Seoul saat matahari terbenam berwarna merah muda dan biru',
    city: 'Seoul · Korea',
    caption: 'Inspirasi destinasi beasiswa luar negeri',
    tone: 'violet'
  }
];

const cefrLevels = [
  {
    id: 'a2-b1',
    cefr: 'A2 – B1',
    ielts: '4.0 – 5.0',
    startBand: 4.0,
    endBand: 5.0,
    title: 'Fondasi & Menengah Awal',
    summary: 'Membangun kosakata aktif, struktur kalimat inti, dan kepercayaan diri komunikasi sehari-hari.',
    context: 'Tahap penguatan dasar sebelum masuk materi persiapan tes intensif.',
    focus: 'Komunikasi dasar, tata bahasa inti, dan pemahaman bacaan ringan.',
    tone: 'sky'
  },
  {
    id: 'b2',
    cefr: 'B2',
    ielts: '5.5 – 6.5',
    startBand: 5.5,
    endBand: 6.5,
    title: 'Menengah Atas',
    summary: 'Memahami bacaan akademik dan menyampaikan gagasan terstruktur dalam diskusi maupun tulisan.',
    context: 'Rentang yang kerap menjadi syarat awal sejumlah program S1 dan pertukaran pelajar.',
    focus: 'Akurasi struktur kalimat, menulis esai terorganisasi, dan diskusi akademik.',
    tone: 'teal'
  },
  {
    id: 'c1',
    cefr: 'C1',
    ielts: '7.0 – 8.0',
    startBand: 7.0,
    endBand: 8.0,
    title: 'Mahir (Proficient)',
    summary: 'Mengolah argumen kompleks secara lancar, akurat, dan persuasif untuk kebutuhan akademik global.',
    context: 'Rentang kompetitif bagi mayoritas program pascasarjana dan beasiswa luar negeri.',
    focus: 'Analisis kritis, kohesi tulisan akademik, serta kelancaran berbicara spontan.',
    tone: 'coral'
  },
  {
    id: 'c2',
    cefr: 'C2',
    ielts: '8.5 – 9.0',
    startBand: 8.5,
    endBand: 9.0,
    title: 'Penguasaan Penuh',
    summary: 'Komunikasi tingkat lanjut dengan ketepatan nuansa bahasa pada riset maupun lingkungan profesional.',
    context: 'Standar penguasaan akademik tingkat lanjut dan profesional internasional.',
    focus: 'Presisi diksi, argumentasi bernuansa, dan pemahaman materi riset kompleks.',
    tone: 'violet'
  }
];

const learningSteps = [
  {
    id: 'step-1',
    num: '01',
    title: 'Konsultasi & Penentuan Program',
    summary: 'Sampaikan tujuan belajarmu—mulai dari percakapan umum, persiapan tes IELTS/TOEFL, hingga pendampingan dokumen beasiswa.',
    highlights: ['Pemilihan layanan sesuai kebutuhan', 'Konfirmasi jadwal dan ketersediaan kelas', 'Arah belajar lebih terfokus sejak awal'],
    image: 'images/program-general-english.jpg',
    imageAlt: 'Sesi konsultasi dan belajar online melalui laptop',
    tone: 'sky'
  },
  {
    id: 'step-2',
    num: '02',
    title: 'Kelas Privat 1-on-1 via Zoom',
    summary: 'Belajar langsung bersama tutor dalam format privat sehingga perhatian, tempo, dan latihan menyesuaikan progresmu.',
    highlights: ['Interaksi penuh satu-lawan-satu', 'Dilaksanakan secara online via Zoom', 'Jadwal fleksibel sesuai kesepakatan'],
    image: 'images/program-ielts.jpg',
    imageAlt: 'Fokus belajar dan mencatat materi persiapan ujian',
    tone: 'teal'
  },
  {
    id: 'step-3',
    num: '03',
    title: 'Persiapan Terarah Menuju Target',
    summary: 'Bangun kebiasaan latihan bertahap jauh sebelum tenggat pendaftaran kampus, tes resmi, atau seleksi beasiswa tiba.',
    highlights: ['Pendekatan terstruktur per keterampilan', 'Latihan soal dan umpan balik langsung', 'Siap melangkah ke peluang global'],
    image: 'images/abroad-campus.jpg',
    imageAlt: 'Suasana kampus universitas internasional yang cerah',
    tone: 'coral'
  }
];

const programSkills = {
  ielts: ['Listening', 'Reading', 'Writing', 'Speaking'],
  toefl: ['Listening', 'Reading', 'Grammar / Structure'],
  mentoring: ['Review Essay', 'Dokumen Beasiswa', 'Sesi 1-on-1']
};

function JourneyShowcase({hasContacts}) {
  const [stepId, setStepId] = React.useState('step-1');
  const active = learningSteps.find(s => s.id === stepId) ?? learningSteps[0];

  return (
    <section className="section-block journey-section" aria-label="Cara belajar di Ninz English">
      <div className="section-head">
        <span className="eyebrow eyebrow-journey"><ClockIcon size={14}/><span>Alur Belajar Privat</span></span>
        <h2>Belajar lebih terarah dalam <em>tiga langkah</em></h2>
        <p className="section-lead">Format kelas privat dirancang ringkas agar kamu bisa fokus pada target bahasa maupun rencana studi tanpa terikat jadwal kaku.</p>
      </div>

      <div className="journey-grid">
        <div className="journey-steps" role="group" aria-label="Pilih langkah belajar">
          {learningSteps.map(step => {
            const isActive = step.id === active.id;
            return (
              <button
                type="button"
                key={step.id}
                className={'journey-step step-' + step.tone}
                aria-pressed={isActive}
                onClick={() => setStepId(step.id)}
              >
                <span className="step-num">{step.num}</span>
                <span className="step-body">
                  <strong>{step.title}</strong>
                  <span>{step.summary}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className={'journey-preview step-' + active.tone} aria-live="polite">
          <div className="journey-media">
            <img src={active.image} alt={active.imageAlt} width="800" height="520" loading="lazy"/>
            <span className="journey-step-pill">Langkah {active.num}</span>
          </div>
          <div className="journey-preview-body">
            <h3>{active.title}</h3>
            <ul className="benefit-list">
              {active.highlights.map(item => (
                <li key={item}><CheckIcon/><span>{item}</span></li>
              ))}
            </ul>
            {hasContacts && (
              <a className="secondary-btn journey-cta" href="#kontak">
                <span>Mulai konsultasi</span>
                <ArrowRightIcon/>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const ieltsTicks = [4, 5, 6, 7, 8, 9];

function CefrIeltsChart({hasContacts}) {
  const [selectedId, setSelectedId] = React.useState('c1');
  const active = cefrLevels.find(item => item.id === selectedId) ?? cefrLevels[2];

  return (
    <div className="cefr-chart-card">
      <div className="chart-header">
        <div>
          <span className="chart-kicker">Grafik Kesetaraan Skala Internasional</span>
          <h3>Peta Level CEFR vs Rentang Skor IELTS (4.0 – 9.0)</h3>
        </div>
        <div className="chart-legend" aria-label="Legenda level">
          <span className="legend-item"><i className="legend-dot dot-sky"/>A2–B1</span>
          <span className="legend-item"><i className="legend-dot dot-teal"/>B2</span>
          <span className="legend-item"><i className="legend-dot dot-coral"/>C1</span>
          <span className="legend-item"><i className="legend-dot dot-violet"/>C2</span>
        </div>
      </div>

      <div className="chart-body" role="group" aria-label="Pilih level CEFR untuk melihat detail kesiapan">
        <div className="chart-axis-row" aria-hidden="true">
          <div className="chart-axis-spacer">Level CEFR</div>
          <div className="chart-axis-track">
            <span className="target-zone-tag">Zona Kompetitif Kampus &amp; Beasiswa (6.5+)</span>
            <div className="chart-ticks">
              {ieltsTicks.map(tick => (
                <span
                  key={tick}
                  className="axis-tick-label"
                  style={{left: ((tick - 4) / 5) * 100 + '%'}}
                >
                  {tick}.0
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-rows">
          <div className="chart-zone-overlay" aria-hidden="true">
            <div className="chart-axis-spacer"/>
            <div className="chart-zone-area">
              <div className="chart-target-zone"/>
              {ieltsTicks.map(tick => (
                <span
                  key={tick}
                  className="chart-gridline"
                  style={{left: ((tick - 4) / 5) * 100 + '%'}}
                />
              ))}
            </div>
          </div>

          {cefrLevels.map(item => {
            const leftPct = ((item.startBand - 4) / 5) * 100;
            const widthPct = ((item.endBand - item.startBand) / 5) * 100;
            const isActive = item.id === active.id;
            return (
              <button
                type="button"
                key={item.id}
                className={'chart-row chart-' + item.tone}
                aria-pressed={isActive}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="chart-row-label">
                  <span className="cefr-badge">{item.cefr}</span>
                  <span className="chart-row-meta">
                    <strong>{item.title}</strong>
                    <small>IELTS {item.ielts}</small>
                  </span>
                </span>
                <span className="chart-bar-track" aria-hidden="true">
                  <span
                    className="chart-bar-fill"
                    style={{left: leftPct + '%', width: widthPct + '%'}}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={'chart-inspector chart-' + active.tone} aria-live="polite">
        <div className="inspector-head">
          <div className="inspector-badges">
            <span className="cefr-badge">{active.cefr}</span>
            <span className="ielts-pill">IELTS {active.ielts}</span>
          </div>
          <h4>{active.title}</h4>
        </div>
        <div className="inspector-grid">
          <div className="inspector-item">
            <span className="inspector-label">Gambaran Kemampuan</span>
            <p>{active.summary}</p>
          </div>
          <div className="inspector-item">
            <span className="inspector-label">Fokus Latihan</span>
            <p>{active.focus}</p>
          </div>
          <div className="inspector-item">
            <span className="inspector-label">Relevansi Kebutuhan</span>
            <p>{active.context}</p>
          </div>
        </div>
      </div>

      <div className="urgency-bar">
        <div className="urgency-copy">
          <span className="urgency-icon" aria-hidden="true"><TrendingUpIcon size={20}/></span>
          <div>
            <h3>Jangan menunggu mendekati batas waktu pendaftaran</h3>
            <p>Grafik di atas merupakan acuan umum kesetaraan CEFR dan rentang band IELTS. Persyaratan skor resmi mengikuti ketentuan masing-masing universitas atau penyelenggara beasiswa.</p>
          </div>
        </div>
        <div className="urgency-actions">
          <a className="secondary-btn" href="#program">
            <span>Pilih program</span>
            <ArrowRightIcon/>
          </a>
          {hasContacts && (
            <a className="primary" href="#kontak">
              <span>Konsultasi target skor</span>
              <ArrowRightIcon/>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ProgramIcon({id, kind}) {
  if (id === 'general-english') return <ChatBubbleIcon size={20}/>;
  if (id === 'ielts') return <GlobeIcon size={20}/>;
  if (id === 'toefl') return <ClipboardCheckIcon size={20}/>;
  if (kind === 'mentoring' || id === 'mentoring') return <GraduationCapIcon size={20}/>;
  return <BookOpenIcon size={20}/>;
}

function VideoIcon({size = 15}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.75" width="10.5" height="10.5" rx="2.2" stroke="currentColor" strokeWidth="1.55"/>
      <path d="m13 8.5 4.5-2.5v8L13 11.5" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ClockIcon({size = 15}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.55"/>
      <path d="M10 6v4l2.75 1.75" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function CalendarIcon({size = 13}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="12.5" rx="2.2" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M6.5 2.75v3M13.5 2.75v3M3 8.25h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

function TagIcon({size = 13}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10.8 3H5.2A2.2 2.2 0 0 0 3 5.2v5.6c0 .6.23 1.15.65 1.56l4.9 4.9a2.2 2.2 0 0 0 3.1 0l5.6-5.6a2.2 2.2 0 0 0 0-3.1l-4.9-4.9A2.2 2.2 0 0 0 10.8 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      <circle cx="7" cy="7" r="1.1" fill="currentColor"/>
    </svg>
  );
}

function UsersIcon({size = 15}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9.5" cy="8.5" r="3.25" stroke="currentColor" strokeWidth="1.7"/>
      <path d="M3.5 19.5a6 6 0 0 1 12 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      <path d="M16.5 5.8a2.8 2.8 0 0 1 0 5.4M18 14.5a4.8 4.8 0 0 1 3.5 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  );
}

function AwardIcon({size = 15}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9.5" r="5.5" stroke="currentColor" strokeWidth="1.7"/>
      <path d="M8.8 14.2 7.5 21l4.5-2.3 4.5 2.3-1.3-6.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function HelpCircleIcon({size = 15}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7"/>
      <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.8c0 1.6-2.4 2.1-2.4 3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      <circle cx="12" cy="17.2" r="0.9" fill="currentColor"/>
    </svg>
  );
}

function MessageCircleIcon({size = 15}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20a8 8 0 1 0-6.9-4L4 20l4.1-1.1A7.95 7.95 0 0 0 12 20Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function TargetIcon({size = 15}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7"/>
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.7"/>
      <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
    </svg>
  );
}

function TrendingUpIcon({size = 18}) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m3 17 6-6 4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M15 7h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ContactIcon({url, id}) {
  if (url.startsWith('mailto:') || id === 'email') {
    return (
      <svg className="icon" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <path d="m3.5 5.5 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  if (url.includes('instagram.com') || id === 'instagram') {
    return (
      <svg className="icon" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor"/>
      </svg>
    );
  }
  return (
    <svg className="icon" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.75a7.25 7.25 0 0 0-6.25 10.92L2.75 17.25l3.7-.97A7.25 7.25 0 1 0 10 2.75Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  );
}

function initialsOf(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0].toUpperCase()).join('');
}

function BookCover() {
  const host = React.useRef(null);
  React.useEffect(() => {
    let disposed = false, cleanup;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    async function update() {
      cleanup?.();
      cleanup = null;
      if (media.matches || location.protocol === 'file:' || new URLSearchParams(location.search).has('poster')) return;
      try {
        const {mountScene} = await import('./scene.js');
        if (!disposed && !media.matches) cleanup = mountScene(host.current);
      } catch {
        /* Poster tetap tersedia ketika scene WebGL tidak dapat dimuat. */
      }
    }
    update();
    media.addEventListener('change', update);
    return () => {
      disposed = true;
      cleanup?.();
      media.removeEventListener('change', update);
    };
  }, []);

  return (
    <div ref={host} className="cover-stage" aria-hidden="true">
      <div className="poster-glow"/>
      <div className="book">
        <div className="book-spread">
          <div className="book-page book-page-left">
            <span className="page-rule page-rule-accent"/>
            <span className="page-rule"/>
            <span className="page-rule page-rule-short"/>
          </div>
          <div className="book-spine">
            <span className="book-ribbon"/>
          </div>
          <div className="book-page book-page-right">
            <span className="page-tag"/>
            <span className="page-rule"/>
            <span className="page-rule page-rule-short"/>
            <small>Ninz English</small>
            <strong>Notes<span>.</span></strong>
          </div>
        </div>
        <span className="poster-chip chip-ge"><ChatBubbleIcon size={15}/></span>
        <span className="poster-chip chip-ielts"><GlobeIcon size={15}/></span>
        <span className="poster-chip chip-toefl"><ClipboardCheckIcon size={15}/></span>
        <span className="poster-chip chip-mentor"><GraduationCapIcon size={15}/></span>
      </div>
    </div>
  );
}

function PackageCard({item, now}) {
  const promo = activePromotion(data.promos, item.id, now);
  const benefits = data.benefits.filter(b => b.packageIds.includes(item.id) || b.programIds.includes(item.programId));
  return (
    <div className={promo ? 'package package-promo' : 'package'}>
      <div className="package-head">
        <h4>{item.name}</h4>
        <p className="meeting-pill"><CalendarIcon/><span>{item.meetings} pertemuan</span></p>
      </div>
      <div className="package-price">
        {promo && (
          <>
            <span className="promo"><TagIcon/><span>Promo sampai {promo.end}</span></span>
            <del>{currency.format(item.price)}</del>
          </>
        )}
        <strong>{currency.format(promo?.price ?? item.price)}</strong>
      </div>
      {benefits.length > 0 && (
        <ul className="benefit-list">
          {benefits.map(b => (
            <li key={b.id}><CheckIcon/><span>{b.name}</span></li>
          ))}
        </ul>
      )}
      {data.contacts.length > 0 && (
        <a className="package-cta text-link" href="#kontak">
          <span>Konsultasi {item.name}</span>
          <ArrowRightIcon/>
        </a>
      )}
    </div>
  );
}

const destinations = [
  ['program', 'Program', data.programs],
  ['tutor', 'Tutor', data.tutors],
  ['tentang', 'Tentang', data.about],
  ['faq', 'FAQ', data.faq],
  ['kontak', 'Kontak', data.contacts]
].filter(([, , rows]) => rows.length);

function focusTarget(id) {
  const target = document.getElementById(id);
  if (target) {
    target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  }
}

function Header() {
  const [open, setOpen] = React.useState(false);
  const toggle = React.useRef(null);
  React.useEffect(() => {
    const close = e => {
      if (open && e.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#awal">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-text">Ninz<span> English</span></span>
        </a>
        {destinations.length > 0 && (
          <>
            <button
              className="menu-toggle"
              ref={toggle}
              aria-controls="menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <MenuIcon open={open}/>
              <span>{open ? 'Tutup menu' : 'Menu'}</span>
            </button>
            <nav id="menu" aria-label="Navigasi utama" className={open ? 'open' : ''}>
              {destinations.map(([id, title]) => (
                <a
                  key={id}
                  href={'#' + id}
                  className={id === 'kontak' ? 'nav-cta' : undefined}
                  onClick={() => {
                    setOpen(false);
                    requestAnimationFrame(() => focusTarget(id));
                  }}
                >
                  {title}
                </a>
              ))}
            </nav>
          </>
        )}
      </div>
    </header>
  );
}

function Catalog({program}) {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const packages = data.packages.filter(p => p.programId === program.id);
  const benefits = data.benefits.filter(b => b.programIds.includes(program.id));
  const mentor = data.tutors.find(t => t.programIds.includes(program.id));

  return (
    <section id="program" tabIndex="-1" className="section-block">
      <div className="section-head">
        <span className="eyebrow"><BookOpenIcon size={14}/><span>Katalog Layanan</span></span>
        <h2>Pilih program belajar</h2>
        <p className="section-lead">Bandingkan fokus materi, jumlah pertemuan, dan jalur konsultasi untuk setiap program.</p>
      </div>

      <div className="program-grid">
        {data.programs.map((p, index) => {
          const media = programImages[p.id];
          return (
            <a
              className="program-card"
              data-theme={p.id}
              key={p.id}
              href={'#detail-' + p.id}
              aria-current={program.id === p.id ? 'true' : undefined}
              onClick={() => requestAnimationFrame(() => focusTarget('detail-' + p.id))}
            >
              {media && (
                <div className="program-media">
                  <img
                    className="program-thumb"
                    src={media.src}
                    alt={media.alt}
                    width="800"
                    height="520"
                    loading="lazy"
                  />
                  <span className="program-media-badge">
                    {p.kind === 'mentoring' ? 'Pendampingan' : 'Kursus Privat'}
                  </span>
                </div>
              )}
              <div className="program-card-body">
                <div className="program-card-top">
                  <span className="program-icon-box" aria-hidden="true">
                    <ProgramIcon id={p.id} kind={p.kind}/>
                  </span>
                  {!media && (
                    <span className="program-kind">{p.kind === 'mentoring' ? 'Pendampingan' : 'Kursus Privat'}</span>
                  )}
                  <span className="program-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span className="program-action">
                  <span>{p.kind === 'mentoring' ? 'Lihat pendampingan' : 'Lihat kelas'}</span>
                  <ArrowRightIcon/>
                </span>
              </div>
            </a>
          );
        })}
      </div>

      <article id={'detail-' + program.id} key={program.id} data-theme={program.id} className="detail-panel" tabIndex="-1">
        <div className="detail-header">
          <div className="detail-title-group">
            <span className="detail-icon-box" aria-hidden="true">
              <ProgramIcon id={program.id} kind={program.kind}/>
            </span>
            <div>
              <span className="detail-badge">
                {program.kind === 'mentoring' ? 'Pendampingan 1-on-1' : 'Program Kursus'}
              </span>
              <h3>{program.name}</h3>
              <p className="detail-desc">{program.description}</p>
              {programSkills[program.id] && (
                <div className="detail-skills" aria-label="Cakupan materi">
                  {programSkills[program.id].map(skill => (
                    <span className="skill-chip" key={skill}>{skill}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="detail-meta">
            <span className="meta-chip"><VideoIcon/>{program.delivery}</span>
            <span className="meta-chip"><ClockIcon/>{program.schedule}</span>
          </div>
        </div>

        {benefits.length > 0 && (
          <ul className="benefit-list detail-benefits">
            {benefits.map(b => (
              <li key={b.id}><CheckIcon/><span>{b.name}</span></li>
            ))}
          </ul>
        )}

        {program.kind === 'course' && packages.length > 0 && (
          <div className="packages-block">
            <div className="packages-header">
              <h4>Pilihan paket</h4>
              {preview && <p className="note">Harga acuan untuk review internal. Promo menunggu konfirmasi periode.</p>}
            </div>
            <div className="packages">
              {packages.map(item => (
                <PackageCard key={item.id} item={item} now={now}/>
              ))}
            </div>
          </div>
        )}

        {(program.kind === 'mentoring' || packages.length === 0) && (
          <div className="detail-actions">
            {program.kind === 'mentoring' && mentor && (
              <a className="secondary-btn" href={'#profil-' + mentor.id}>
                <GraduationCapIcon size={17}/>
                <span>Kenali {mentor.name}</span>
                <ArrowRightIcon/>
              </a>
            )}
            {data.contacts.length > 0 && (
              <a href="#kontak" className="text-link cta-inline">
                <MessageCircleIcon size={16}/>
                <span>Konsultasi {program.name}</span>
                <ArrowRightIcon/>
              </a>
            )}
          </div>
        )}
      </article>
    </section>
  );
}

function App() {
  const [selected, select] = React.useState(data.programs[0]?.id);
  React.useEffect(() => {
    function navigate() {
      const id = location.hash.slice(1);
      const p = data.programs.find(row => 'detail-' + row.id === id);
      if (p) select(p.id);
      if (id) requestAnimationFrame(() => focusTarget(id));
    }
    navigate();
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  const program = data.programs.find(p => p.id === selected);
  const programNames = new Map(data.programs.map(p => [p.id, p.name]));

  return (
    <>
      <Header/>
      <main>
        <section className="hero-band">
          <section className="hero" id="awal" tabIndex="-1">
            <div className="hero-copy">
              {preview && (
                <div className="hero-badges">
                  <small className="preview-pill">Preview internal · Konten draft</small>
                </div>
              )}
              <h1>
                {program ? (
                  <>Belajar bahasa Inggris <em>secara privat.</em></>
                ) : (
                  'Ninz English'
                )}
              </h1>
              <p className="hero-lead">
                {program
                  ? 'Temukan program belajar dan pendampingan yang sesuai dengan tujuanmu.'
                  : 'Informasi layanan sedang disiapkan.'}
              </p>
              {(program || data.contacts.length > 0) && (
                <div className="hero-actions">
                  {program && (
                    <a className="primary" href="#program">
                      <span>Lihat program</span>
                      <ArrowDownIcon/>
                    </a>
                  )}
                  {data.contacts.length > 0 && (
                    <a className="secondary" href="#kontak">
                      <span>Hubungi kami</span>
                      <ArrowRightIcon/>
                    </a>
                  )}
                </div>
              )}
              {program && (
                <ul className="hero-highlights" aria-label="Ringkasan layanan">
                  <li><BookOpenIcon size={16}/><span>{data.programs.length} layanan belajar</span></li>
                  <li><VideoIcon size={16}/><span>Kelas privat via {program.delivery}</span></li>
                  <li><ClockIcon size={16}/><span>Jadwal fleksibel</span></li>
                </ul>
              )}
            </div>
            <BookCover/>
          </section>
        </section>

        {program && (
          <div className="ribbon-strip" aria-label="Ringkasan format kelas">
            <div className="ribbon-inner">
              <span><BookOpenIcon size={15}/> General English · IELTS · TOEFL · Scholarship Mentoring</span>
              <span><VideoIcon size={15}/> Privat 1-on-1 via {program.delivery}</span>
              <span><ClockIcon size={15}/> Jadwal Fleksibel</span>
            </div>
          </div>
        )}

        {program && <Catalog program={program}/>}

        {program && <JourneyShowcase hasContacts={data.contacts.length > 0}/>}

        {program && (
          <section className="section-block global-section" aria-label="Nuansa studi luar negeri">
            <div className="section-inner">
              <div className="section-head">
                <span className="eyebrow eyebrow-global"><GlobeIcon size={14}/><span>Wawasan Global</span></span>
                <h2>Buka peluang belajar hingga ke <em>luar negeri</em></h2>
                <p className="section-lead">Bekali kemampuan bahasa Inggris dan kesiapan dokumen untuk melangkah ke lingkungan akademik maupun karier internasional.</p>
              </div>
              <div className="abroad-bento">
                {abroadVisuals.map((item, idx) => (
                  <figure className={'abroad-card abroad-' + item.tone + ' abroad-slot-' + idx} key={item.id}>
                    <div className="abroad-media">
                      <img src={item.src} alt={item.alt} width="800" height="520" loading="lazy"/>
                      <span className="abroad-city">{item.city}</span>
                    </div>
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {program && (
          <section id="standar-skor" tabIndex="-1" className="section-block benchmark-section" aria-label="Standar CEFR dan Skor IELTS">
            <div className="section-head">
              <span className="eyebrow eyebrow-urgency"><TargetIcon size={14}/><span>Skala CEFR &amp; Target IELTS</span></span>
              <h2>Kenali posisi CEFR dan target skor IELTS <em>sebelum tenggat</em> pendaftaran</h2>
              <p className="section-lead">Kenaikan level kemampuan bahasa membutuhkan latihan bertahap. Lihat peta kesetaraan CEFR ke skor IELTS di bawah untuk merencanakan persiapan lebih awal.</p>
            </div>

            <CefrIeltsChart hasContacts={data.contacts.length > 0}/>
          </section>
        )}

        {data.tutors.length > 0 && (
          <section id="tutor" tabIndex="-1" className="section-block">
            <div className="section-head">
              <span className="eyebrow"><UsersIcon size={14}/><span>Tim Pengajar</span></span>
              <h2>Tutor dan mentor</h2>
            </div>
            <div className="profiles">
              {data.tutors.map((t, index) => {
                const details = data.profileDetails.filter(x => x.tutorId === t.id);
                const photo = details.find(x => x.kind === 'photo');
                const others = details.filter(x => x.kind !== 'photo');
                return (
                  <div className={'profile-card profile-tone-' + (index % 3)} key={t.id} tabIndex="-1" id={'profil-' + t.id}>
                    <div className="profile-top">
                      {photo ? (
                        <img src={photo.value} alt={t.name} width="240" height="240" loading="lazy"/>
                      ) : (
                        <div className="tutor-avatar" aria-hidden="true">{initialsOf(t.name)}</div>
                      )}
                      <div>
                        <h3>{t.name}</h3>
                        <p className="tutor-role">{t.role}</p>
                      </div>
                    </div>
                    {t.programIds.length > 0 && (
                      <div className="tutor-programs">
                        {t.programIds.map(pid => (
                          <span key={pid} className="tutor-tag">
                            <GraduationCapIcon size={13}/>
                            <span>{programNames.get(pid) ?? pid}</span>
                          </span>
                        ))}
                      </div>
                    )}
                    {others.map(x => (
                      <p key={x.id} className={'profile-' + x.kind}>{x.value}</p>
                    ))}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {data.about.length > 0 && (
          <section id="tentang" tabIndex="-1" className="section-block">
            <div className="section-head">
              <span className="eyebrow"><AwardIcon size={14}/><span>Profil Lembaga</span></span>
              <h2>Tentang Ninz English</h2>
            </div>
            <div className="about-card">
              {data.about.map(a => (
                <p key={a.id}>{a.text}</p>
              ))}
            </div>
          </section>
        )}

        {data.faq.length > 0 && (
          <section id="faq" tabIndex="-1" className="section-block">
            <div className="section-head">
              <span className="eyebrow"><HelpCircleIcon size={14}/><span>Informasi Tambahan</span></span>
              <h2>Pertanyaan umum</h2>
            </div>
            <div className="faq-list">
              {[...data.faq]
                .sort((a, b) => a.order - b.order)
                .map(f => (
                  <details key={f.id}>
                    <summary>{f.question}</summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
            </div>
          </section>
        )}

        {data.contacts.length > 0 && (
          <section id="kontak" tabIndex="-1" className="section-block contact-section">
            <div className="contact-panel">
              <div className="contact-watermark" aria-hidden="true">
                <GraduationCapIcon size={140}/>
              </div>
              <div className="contact-copy">
                <span className="eyebrow eyebrow-light"><MessageCircleIcon size={14}/><span>Konsultasi &amp; Pendaftaran</span></span>
                <h2>Hubungi Ninz English</h2>
                <p className="contact-lead">
                  {preview
                    ? 'Kanal konsultasi dalam review PIC.'
                    : 'Pilih kanal resmi berikut untuk bertanya mengenai kelas atau pendampingan.'}
                </p>
              </div>
              <div className="contact-actions">
                {data.contacts.map(c => {
                  const external = c.url.startsWith('https://');
                  return (
                    <a
                      className="contact-btn text-link"
                      key={c.id}
                      href={c.url}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                    >
                      <ContactIcon url={c.url} id={c.id}/>
                      <span>{c.label}</span>
                      <ArrowRightIcon/>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#awal" className="brand">
              <span className="brand-mark" aria-hidden="true">N</span>
              <span className="brand-text">Ninz<span> English</span></span>
            </a>
            <p className="footer-copy">© {new Date().getFullYear()} Ninz English. Seluruh hak cipta dilindungi.</p>
          </div>
          <div className="footer-links">
            {destinations.length > 0 && (
              <nav aria-label="Navigasi footer">
                {destinations.map(([id, title]) => (
                  <a key={id} href={'#' + id}>{title}</a>
                ))}
              </nav>
            )}
            {data.contacts.length > 0 && (
              <div className="footer-contacts">
                {data.contacts.map(c => {
                  const external = c.url.startsWith('https://');
                  return (
                    <a
                      key={c.id}
                      href={c.url}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                    >
                      {c.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

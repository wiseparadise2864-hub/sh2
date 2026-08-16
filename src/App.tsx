import { useState, useEffect } from 'react'

// ── decorative helpers ────────────────────────────────────────────────────────

function Stars() {
  const stars = [
    { x: '8%', y: '12%', size: 18, delay: 0 },
    { x: '82%', y: '8%', size: 14, delay: 0.6 },
    { x: '91%', y: '28%', size: 22, delay: 1.1 },
    { x: '5%', y: '45%', size: 12, delay: 0.3 },
    { x: '75%', y: '55%', size: 16, delay: 1.8 },
    { x: '20%', y: '70%', size: 10, delay: 0.9 },
    { x: '60%', y: '20%', size: 14, delay: 0.4 },
    { x: '45%', y: '88%', size: 18, delay: 1.5 },
    { x: '88%', y: '72%', size: 12, delay: 0.7 },
  ]
  return (
    <>
      {stars.map((s, i) => (
        <div
          key={i}
          className="star absolute pointer-events-none"
          style={{
            left: s.x,
            top: s.y,
            animationDelay: `${s.delay}s`,
            animationDuration: `${1.8 + s.delay * 0.4}s`,
          }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5Z"
              fill="white"
            />
          </svg>
        </div>
      ))}
    </>
  )
}

function Cityscape() {
  return (
    <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: 160 }}>
      <svg viewBox="0 0 1200 160" preserveAspectRatio="xMidYMax slice" className="w-full h-full">
        {/* Buildings layer back */}
        <rect x="0" y="60" width="80" height="100" fill="#0A0E45" />
        <rect x="90" y="40" width="60" height="120" fill="#0C1050" />
        <rect x="160" y="70" width="90" height="90" fill="#080C3A" />
        <rect x="260" y="30" width="50" height="130" fill="#0E1255" />
        <rect x="320" y="55" width="100" height="105" fill="#0A0E45" />
        <rect x="430" y="25" width="65" height="135" fill="#0D1250" />
        <rect x="505" y="50" width="85" height="110" fill="#0B0F48" />
        <rect x="600" y="35" width="55" height="125" fill="#0E1355" />
        <rect x="665" y="65" width="95" height="95" fill="#090D42" />
        <rect x="770" y="20" width="70" height="140" fill="#0C1150" />
        <rect x="850" y="50" width="80" height="110" fill="#0A0E45" />
        <rect x="940" y="40" width="60" height="120" fill="#0D1250" />
        <rect x="1010" y="60" width="100" height="100" fill="#080C3A" />
        <rect x="1120" y="30" width="80" height="130" fill="#0E1355" />

        {/* Window lights */}
        {[
          [15, 75], [25, 95], [40, 75], [55, 95],
          [100, 55], [115, 75], [100, 95],
          [170, 80], [195, 80], [170, 100],
          [270, 45], [270, 65], [285, 55],
          [335, 65], [360, 65], [390, 65], [335, 85],
          [440, 40], [455, 55], [440, 70],
          [515, 60], [545, 75], [515, 90],
          [610, 50], [625, 65], [610, 80],
          [675, 75], [700, 75], [725, 90],
          [780, 35], [795, 50], [780, 65], [795, 80],
          [860, 65], [885, 65], [860, 85],
          [950, 55], [965, 70], [950, 90],
          [1020, 75], [1050, 75], [1080, 75],
          [1130, 45], [1145, 60], [1160, 45],
        ].map(([x, y], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={7}
            height={9}
            fill={i % 4 === 0 ? '#FF9FE5' : i % 4 === 1 ? '#FFE566' : i % 4 === 2 ? '#7DD4FF' : '#AAFFAA'}
            opacity={0.7 + (i % 3) * 0.1}
          />
        ))}
      </svg>
    </div>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(8,12,56,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(77,186,255,0.15)' : 'none',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <span
          className="text-base tracking-widest"
          style={{ fontFamily: 'Black Han Sans', color: '#FFE033', letterSpacing: '0.14em', fontSize: '1.1rem' }}
        >
          👓 노안경
        </span>
        <a
          href="#apply"
          className="text-xs px-5 py-2 rounded transition-all duration-200 hover:opacity-90"
          style={{
            fontFamily: 'Jua',
            background: '#FF3EB5',
            color: '#fff',
            boxShadow: '0 0 12px rgba(255,62,181,0.5)',
            letterSpacing: '0.05em',
          }}
        >
          신청하기 ✦
        </a>
      </div>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function HeroSection() {
  const [blurOff, setBlurOff] = useState(false)

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0E3A 0%, #0D1450 60%, #131A60 100%)' }}
    >
      <Stars />
      <Cityscape />

      {/* Crescent moon */}
      <div className="absolute top-16 right-10 pointer-events-none float-anim" style={{ animationDelay: '0.5s' }}>
        <svg width="60" height="60" viewBox="0 0 60 60">
          <path d="M40 10 A20 20 0 1 1 40 50 A14 14 0 1 0 40 10Z" fill="#FFE033" opacity="0.9" />
        </svg>
      </div>

      {/* Starburst badge */}
      <div
        className="absolute float-anim"
        style={{ top: '10%', left: '5%', animationDelay: '0.2s' }}
      >
        <div
          className="starburst flex flex-col items-center justify-center text-center"
          style={{
            width: 96,
            height: 96,
            background: '#FFE033',
            color: '#CC0000',
            fontFamily: 'Black Han Sans',
            fontSize: '0.85rem',
            lineHeight: 1.3,
          }}
        >
          신입<br />모집중!!
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto" style={{ paddingBottom: '120px' }}>
        {/* subtitle */}
        <p
          className="mb-4 yellow-text-shadow"
          style={{ fontFamily: 'Jua', fontSize: '1.1rem', color: '#FFE033', letterSpacing: '0.05em' }}
        >
          ✦ 첫인상은 잠시 OFF! ✦ 이야기부터 시작해요 :) ✦
        </p>

        {/* Main title */}
        <h1
          className="retro-text-shadow mb-2 leading-none"
          style={{
            fontFamily: 'Black Han Sans',
            fontSize: 'clamp(4rem, 16vw, 8rem)',
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
            WebkitTextStroke: '2px rgba(255,255,255,0.2)',
          }}
        >
          노안경
        </h1>

        {/* Googly eyes */}
        <div className="flex justify-center gap-3 mb-3 -mt-2">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="flex items-center justify-center rounded-full"
              style={{
                width: 36,
                height: 36,
                background: 'white',
                border: '2px solid #333',
                boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
              }}
            >
              <div
                className="rounded-full"
                style={{ width: 12, height: 12, background: '#111', marginLeft: i === 0 ? '4px' : '-4px', marginTop: '4px' }}
              />
            </div>
          ))}
        </div>

        {/* Sub label */}
        <p
          className="mb-2"
          style={{
            fontFamily: 'Black Han Sans',
            fontSize: 'clamp(1.8rem, 6vw, 3rem)',
            color: '#FF3EB5',
            textShadow: '3px 3px 0 rgba(0,0,0,0.5), 0 0 20px rgba(255,62,181,0.6)',
          }}
        >
          대학생 대화모임
        </p>

        <p
          className="mb-10"
          style={{ fontFamily: 'Jua', fontSize: '1.05rem', color: '#4DBAFF', opacity: 0.9 }}
        >
          안경을 벗고, 새로운 사람을 만나는 2주 프로젝트!
        </p>

        {/* Speech bubble badge */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {['혼자 신청 OK! 👤', '낯가림 OK! 🙈', '안경 없어도 OK! 👓'].map((t, i) => (
            <div
              key={i}
              className="relative px-5 py-2.5 rounded-full"
              style={{
                background: i === 0 ? '#FF3EB5' : i === 1 ? '#FFE033' : '#4DBAFF',
                color: i === 1 ? '#111' : '#fff',
                fontFamily: 'Jua',
                fontSize: '0.9rem',
                boxShadow: i === 0
                  ? '0 0 16px rgba(255,62,181,0.6)'
                  : i === 1
                  ? '0 0 16px rgba(255,224,51,0.5)'
                  : '0 0 16px rgba(77,186,255,0.5)',
              }}
            >
              {t}
            </div>
          ))}
        </div>

        {/* Blur reveal */}
        <div
          className="mx-auto max-w-sm p-4 rounded-xl cursor-pointer select-none mb-10 transition-all duration-500"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
          onMouseEnter={() => setBlurOff(true)}
          onMouseLeave={() => setBlurOff(false)}
        >
          <p
            className="text-xs mb-1 opacity-50"
            style={{ fontFamily: 'Noto Sans KR', color: '#fff' }}
          >
            hover하면 보여요 👇
          </p>
          <p
            className="transition-all duration-500"
            style={{
              fontFamily: 'Jua',
              fontSize: '1rem',
              color: '#FFE033',
              filter: blurOff ? 'blur(0)' : 'blur(6px)',
            }}
          >
            "안경을 벗는 순간, 대화가 달라졌어요" ✨
          </p>
        </div>

        {/* CTA */}
        <a
          href="#apply"
          className="inline-block px-10 py-4 text-base transition-all duration-200 hover:scale-105"
          style={{
            fontFamily: 'Black Han Sans',
            background: 'linear-gradient(135deg, #FF3EB5, #FF80CF)',
            color: '#fff',
            borderRadius: '4px',
            boxShadow: '4px 4px 0 rgba(0,0,0,0.4), 0 0 30px rgba(255,62,181,0.5)',
            letterSpacing: '0.05em',
          }}
        >
          신청하기 →
        </a>
      </div>
    </section>
  )
}

// ── Windows 98 dialog ─────────────────────────────────────────────────────────

function Win98Dialog({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="win98-window rounded-none" style={{ background: '#C0C0C0' }}>
      <div
        className="win98-titlebar flex items-center justify-between px-2 py-1"
        style={{ minHeight: 28 }}
      >
        <span style={{ fontFamily: 'Noto Sans KR', fontSize: '0.78rem', color: '#fff', fontWeight: 500 }}>
          {title}
        </span>
        <div className="flex gap-1">
          {['_', '□', '×'].map((c, i) => (
            <div
              key={i}
              className="flex items-center justify-center"
              style={{
                width: 16,
                height: 14,
                background: '#C0C0C0',
                border: '1px solid #888',
                boxShadow: 'inset -1px -1px 0 #444, inset 1px 1px 0 #fff',
                fontSize: '0.55rem',
                color: '#000',
                cursor: 'default',
                userSelect: 'none',
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: '#EDE8D8', padding: '16px 20px' }}>
        {children}
      </div>
    </div>
  )
}

// ── About section ─────────────────────────────────────────────────────────────

function AboutSection() {
  const items = [
    "얼굴보다 '목소리와 이야기'에 집중하는 대화 모임!",
    "눈치를 조금 내려놓고 편안하게 이야기해요!",
    "새로운 사람들과 소중한 추억을 만들어요!",
  ]

  return (
    <section className="py-24 px-6" style={{ background: '#0D1450' }} id="concept">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p
            className="yellow-text-shadow"
            style={{ fontFamily: 'Jua', fontSize: '0.9rem', color: '#FFE033', letterSpacing: '0.1em' }}
          >
            ✦ ✦ ✦
          </p>
          <h2
            className="mt-3"
            style={{ fontFamily: 'Black Han Sans', fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', color: '#fff' }}
          >
            노안경은 이런 모임이에요!
          </h2>
        </div>

        <Win98Dialog title="노안경은 이런 모임이에요!">
          <div className="space-y-4">
            {items.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className="flex-shrink-0 mt-0.5"
                  style={{ width: 20, height: 20 }}
                >
                  <svg viewBox="0 0 20 20" fill="none">
                    <rect x="1" y="1" width="18" height="18" fill="white" stroke="#888" strokeWidth="1.5" />
                    <rect x="2" y="2" width="16" height="16" fill="#EDE8D8" />
                    <path d="M4 10 L8 14 L16 6" stroke="#CC0000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p style={{ fontFamily: 'Noto Sans KR', fontSize: '0.95rem', color: '#2C2417', lineHeight: 1.7, fontWeight: 400 }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-4">
            <div style={{ fontSize: '2rem' }}>😊</div>
          </div>
        </Win98Dialog>
      </div>
    </section>
  )
}

// ── Pain section ──────────────────────────────────────────────────────────────

function PainSection() {
  const quotes = [
    '"내가 방금 이상하게 말했나?"',
    '"상대 표정이 왜 저렇지?"',
    '"괜히 말했나...?"',
  ]

  return (
    <section className="py-24 px-6" style={{ background: '#080C38' }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2
            style={{ fontFamily: 'Black Han Sans', fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', color: '#4DBAFF' }}
          >
            알아요, 그 기분
          </h2>
          <p
            className="mt-3 opacity-60"
            style={{ fontFamily: 'Noto Sans KR', fontSize: '0.9rem', color: '#fff', fontWeight: 300 }}
          >
            사람들과 이야기하다 보면, 정작 대화보다 눈치를 살피느라 지칠 때가 있잖아요.
          </p>
        </div>

        <div className="space-y-4">
          {quotes.map((q, i) => (
            <div
              key={i}
              className="px-6 py-4 flex items-center gap-4"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(77,186,255,0.2)',
                borderLeft: '3px solid #FF3EB5',
              }}
            >
              <span style={{ color: '#FF3EB5', fontFamily: 'Black Han Sans', fontSize: '1.2rem' }}>💬</span>
              <p style={{ fontFamily: 'Jua', fontSize: '1rem', color: '#fff', lineHeight: 1.6 }}>
                {q}
              </p>
            </div>
          ))}
        </div>

        <div
          className="mt-12 p-6 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(255,62,181,0.12), rgba(77,186,255,0.12))',
            border: '1px solid rgba(255,62,181,0.25)',
          }}
        >
          <p
            style={{ fontFamily: 'Jua', fontSize: '1.1rem', color: '#FFE033', lineHeight: 1.8 }}
          >
            그래서 노안경에서는 조금 다르게 만나봅니다 :)
          </p>
        </div>
      </div>
    </section>
  )
}

// ── Methods section ───────────────────────────────────────────────────────────

function MethodsSection() {
  const methods = [
    {
      icon: '👓',
      title: '안경을 벗거나',
      desc: '시야가 살짝 흐려지면\n표정보다 목소리가 더 잘 들려요',
      color: '#FFE033',
      textColor: '#111',
    },
    {
      icon: '🙈',
      title: '눈을 감거나',
      desc: '눈을 감으면 상상력이 열리고\n더 솔직하게 이야기하게 돼요',
      color: '#FF3EB5',
      textColor: '#fff',
    },
    {
      icon: '☁️',
      title: '시야를 편하게 가린 채',
      desc: '각자에게 맞는 방법으로\n편안한 거리를 찾아가요',
      color: '#4DBAFF',
      textColor: '#fff',
    },
  ]

  return (
    <section className="py-24 px-6" style={{ background: '#0D1450' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2
            style={{ fontFamily: 'Black Han Sans', fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', color: '#fff' }}
          >
            이렇게 만나요
          </h2>
          <p className="mt-2 opacity-50" style={{ fontFamily: 'Noto Sans KR', fontSize: '0.85rem', color: '#fff' }}>
            상대의 표정보다 목소리와 이야기에 집중해요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {methods.map((m, i) => (
            <div
              key={i}
              className="p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: `2px solid ${m.color}`,
                boxShadow: `4px 4px 0 ${m.color}44`,
              }}
            >
              <div style={{ fontSize: '2.4rem' }}>{m.icon}</div>
              <h3
                style={{
                  fontFamily: 'Black Han Sans',
                  fontSize: '1.1rem',
                  color: m.color,
                }}
              >
                {m.title}
              </h3>
              <p
                className="whitespace-pre-line opacity-75"
                style={{ fontFamily: 'Noto Sans KR', fontSize: '0.88rem', color: '#fff', fontWeight: 300, lineHeight: 1.75 }}
              >
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Story section ─────────────────────────────────────────────────────────────

function StorySection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: '#080C38' }}>
      {/* bg decoration */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,62,181,0.08) 0%, transparent 70%)',
          top: '10%',
          right: '-5%',
        }}
      />

      <div className="max-w-2xl mx-auto">
        <Win98Dialog title="왜 만들었냐면요.txt — 메모장">
          <div className="space-y-3" style={{ fontFamily: 'Noto Sans KR', fontSize: '0.95rem', color: '#2C2417', lineHeight: 1.9, fontWeight: 300 }}>
            <p>안경을 벗는 순간,</p>
            <p>평소보다 눈치는 조금 덜 보고</p>
            <p>처음 만난 사람과도 의외로</p>
            <p style={{ fontWeight: 700, color: '#CC0000' }}>편하게 웃고 이야기하게 될지도 몰라요.</p>
            <div style={{ borderTop: '1px solid #999', paddingTop: 12, marginTop: 12 }}>
              <p>지인들과 먼저 해봤는데 생각보다 반응이 좋아서</p>
              <p>이번에는 새로운 사람들과 함께해 보려고 합니다 :)</p>
            </div>
          </div>
        </Win98Dialog>
      </div>
    </section>
  )
}

// ── Testimonials ──────────────────────────────────────────────────────────────

function TestimonialsSection() {
  const quotes = [
    { text: "처음엔 어색할 것 같았는데 오히려 더 집중해서 들었어요.", name: "문과 22학번", emoji: "🌸" },
    { text: "표정 볼 때보다 더 솔직하게 말하게 되더라고요.", name: "공대 23학번", emoji: "⚡" },
    { text: "낯선 사람인데도 이상하게 편했어요.", name: "경영 21학번", emoji: "🌙" },
  ]
  return (
    <section className="py-24 px-6" style={{ background: '#0D1450' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 style={{ fontFamily: 'Black Han Sans', fontSize: 'clamp(1.4rem, 3.5vw, 2rem)', color: '#FFE033' }}>
            ✦ 미리 해본 사람들의 말 ✦
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quotes.map((q, i) => (
            <div
              key={i}
              className="p-6 flex flex-col gap-4"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,224,51,0.2)',
                boxShadow: '3px 3px 0 rgba(255,224,51,0.15)',
              }}
            >
              <span style={{ fontSize: '1.8rem' }}>{q.emoji}</span>
              <p
                style={{ fontFamily: 'Jua', fontSize: '0.95rem', color: '#fff', lineHeight: 1.8, flexGrow: 1 }}
              >
                "{q.text}"
              </p>
              <p
                className="opacity-40"
                style={{ fontFamily: 'Noto Sans KR', fontSize: '0.78rem', color: '#FFE033' }}
              >
                — {q.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Apply ─────────────────────────────────────────────────────────────────────

function ApplySection() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', school: '', intro: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="apply" className="py-24 px-6" style={{ background: '#080C38' }}>
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <div
            className="inline-block mb-4 px-5 py-2"
            style={{
              fontFamily: 'Black Han Sans',
              background: '#FF3EB5',
              color: '#fff',
              fontSize: '0.9rem',
              boxShadow: '4px 4px 0 rgba(0,0,0,0.4)',
              letterSpacing: '0.05em',
            }}
          >
            신규 멤버 모집 중 !!
          </div>
          <h2
            className="mt-4"
            style={{
              fontFamily: 'Black Han Sans',
              fontSize: 'clamp(1.7rem, 4vw, 2.5rem)',
              color: '#fff',
            }}
          >
            새로운 사람들과<br />함께해 보실래요?
          </h2>
          <p
            className="mt-3 opacity-50"
            style={{ fontFamily: 'Noto Sans KR', fontSize: '0.88rem', color: '#fff', fontWeight: 300 }}
          >
            낯가리는 분들도, 모임이 어색한 분들도 환영해요 :)
          </p>
        </div>

        {!submitted ? (
          <Win98Dialog title="신청서.exe">
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: 'name', label: '이름 (닉네임도 괜찮아요)', placeholder: '편한 이름으로 :)' },
                { key: 'school', label: '학교 / 학번', placeholder: '○○대학교 23학번' },
              ].map((field) => (
                <div key={field.key}>
                  <label
                    className="block mb-1.5"
                    style={{ fontFamily: 'Noto Sans KR', fontSize: '0.8rem', color: '#333', fontWeight: 500 }}
                  >
                    {field.label}
                  </label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full px-3 py-2 outline-none"
                    style={{
                      fontFamily: 'Noto Sans KR',
                      fontSize: '0.88rem',
                      background: '#fff',
                      border: '2px solid #888',
                      boxShadow: 'inset 1px 1px 3px rgba(0,0,0,0.15)',
                      color: '#222',
                    }}
                  />
                </div>
              ))}
              <div>
                <label
                  className="block mb-1.5"
                  style={{ fontFamily: 'Noto Sans KR', fontSize: '0.8rem', color: '#333', fontWeight: 500 }}
                >
                  간단한 자기소개 (선택)
                </label>
                <textarea
                  rows={4}
                  placeholder="관심 갖게 된 이유나 간단한 소개를 적어주세요"
                  value={form.intro}
                  onChange={(e) => setForm({ ...form, intro: e.target.value })}
                  className="w-full px-3 py-2 outline-none resize-none"
                  style={{
                    fontFamily: 'Noto Sans KR',
                    fontSize: '0.88rem',
                    background: '#fff',
                    border: '2px solid #888',
                    boxShadow: 'inset 1px 1px 3px rgba(0,0,0,0.15)',
                    color: '#222',
                  }}
                />
              </div>
              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-8 py-2.5 transition-all duration-150 hover:opacity-90 active:translate-y-0.5"
                  style={{
                    fontFamily: 'Black Han Sans',
                    background: '#1a52c4',
                    color: '#fff',
                    border: '2px solid #888',
                    boxShadow: 'inset -1px -1px 0 #0a2a70, inset 1px 1px 0 #6a9af0, 3px 3px 0 rgba(0,0,0,0.3)',
                    letterSpacing: '0.05em',
                  }}
                >
                  확인
                </button>
              </div>
            </form>
          </Win98Dialog>
        ) : (
          <Win98Dialog title="신청 완료! 🎉">
            <div className="text-center py-6">
              <p style={{ fontSize: '3rem', marginBottom: 12 }}>😊</p>
              <p style={{ fontFamily: 'Black Han Sans', fontSize: '1.3rem', color: '#1a52c4', marginBottom: 8 }}>
                신청해 주셔서 감사해요!
              </p>
              <p style={{ fontFamily: 'Noto Sans KR', fontSize: '0.88rem', color: '#444', lineHeight: 1.8, fontWeight: 300 }}>
                곧 연락드릴게요.<br />안경을 벗고 만날 날이 기대됩니다 ✨
              </p>
              <div className="flex justify-center mt-6">
                <div
                  className="px-8 py-2"
                  style={{
                    fontFamily: 'Black Han Sans',
                    background: '#C0C0C0',
                    color: '#000',
                    border: '2px solid #888',
                    boxShadow: 'inset -1px -1px 0 #444, inset 1px 1px 0 #fff',
                    fontSize: '0.9rem',
                    cursor: 'default',
                  }}
                >
                  확인
                </div>
              </div>
            </div>
          </Win98Dialog>
        )}
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="py-10 px-6 text-center"
      style={{
        background: '#04071F',
        borderTop: '1px solid rgba(77,186,255,0.1)',
      }}
    >
      <p
        style={{ fontFamily: 'Black Han Sans', color: '#FFE033', fontSize: '1rem', letterSpacing: '0.1em', marginBottom: 6 }}
      >
        👓 노안경
      </p>
      <p
        className="opacity-25"
        style={{ fontFamily: 'Noto Sans KR', fontSize: '0.75rem', color: '#fff', fontWeight: 300 }}
      >
        대학생 대화모임 · 신규 멤버 모집 중
      </p>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <HeroSection />
      <AboutSection />
      <PainSection />
      <MethodsSection />
      <StorySection />
      <TestimonialsSection />
      <ApplySection />
      <Footer />
    </div>
  )
}

'use client'

import { useContext, useEffect, useRef, useState } from 'react'
import { ThemeContext } from './theme'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Research />
      <Publications />
      <Patents />
      <Experience />
      <CV />
      <Contact />
      <Footer />
    </main>
  )
}

function Navbar() {
  const { dark, toggleDark } = useContext(ThemeContext)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      let current = ''
      sections.forEach((s) => {
        const el = s as HTMLElement
        if (window.scrollY >= el.offsetTop - 150 && window.scrollY < el.offsetTop + el.offsetHeight - 150) {
          current = el.id
        }
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '#research', label: 'Research' },
    { href: '#publications', label: 'Publications' },
    { href: '#patents', label: 'Patents' },
    { href: '#experience', label: 'Experience' },
    { href: '#cv', label: 'CV' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--nav-bg)] backdrop-blur-xl border-b border-[var(--border-color)] transition-colors duration-500">
      <div className="max-w-[1100px] mx-auto px-6 h-[70px] flex items-center justify-between">
        <a href="#hero" className="text-2xl font-extrabold tracking-tight gradient-text">尹平<span className="text-[#6D28D9]">.</span></a>
        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}
                className={`relative text-sm font-medium transition-colors duration-300 py-1 ${
                  activeSection === l.href.slice(1) ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}>
                {l.label}
                <span className={`absolute -bottom-[2px] left-0 h-[2px] bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] transition-all duration-300 rounded-full ${
                  activeSection === l.href.slice(1) ? 'w-full' : 'w-0'
                }`} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button onClick={toggleDark}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-300">
            {dark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            )}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-[5px] p-2" aria-label="Menu">
            <span className={`block w-6 h-[2px] bg-[var(--text-primary)] rounded transition-all ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-6 h-[2px] bg-[var(--text-primary)] rounded transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-[2px] bg-[var(--text-primary)] rounded transition-all ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-[var(--nav-bg)] backdrop-blur-xl border-b border-[var(--border-color)] px-6 py-4">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.unobserve(el) }
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`transition-all duration-[0.7s] ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'} ${className}`}>
      {children}
    </div>
  )
}

function SectionHeader({ num, title }: { num: string; title: string }) {
  return (
    <div className="text-center mb-16">
      <span className="text-xs font-bold tracking-[3px] text-[#1E3A8A] dark:text-[#8B7BFF]">{num}</span>
      <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-bold tracking-tight mt-3 mb-4">{title}</h2>
      <div className="w-10 h-[3px] mx-auto rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9]" />
    </div>
  )
}

function Hero() {
  useEffect(() => {
    const container = document.getElementById('hero-particles')
    if (!container || window.innerWidth < 768) return
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div')
      const s = Math.random() * 3 + 1
      p.style.cssText = `position:absolute;width:${s}px;height:${s}px;background:#1E3A8A;border-radius:50%;left:${Math.random()*100}%;top:${Math.random()*100}%;opacity:0.15;animation:float ${Math.random()*20+15}s ease-in-out ${Math.random()*10}s infinite;pointer-events:none;`
      container.appendChild(p)
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-[120px] pb-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-50%] right-[-30%] w-[80%] h-[80%] bg-gradient-to-br from-[#1E3A8A]/10 to-transparent dark:from-[#6D28D9]/15 rounded-full blur-3xl" />
        <div id="hero-particles" className="absolute inset-0" />
      </div>
      <div className="relative z-10 text-center max-w-[750px]">
        <Reveal><p className="text-sm font-semibold tracking-[3px] text-[#1E3A8A] dark:text-[#8B7BFF] mb-2 uppercase">Hello, I&apos;m</p></Reveal>
        <Reveal><h1 className="text-[clamp(3rem,8vw,5.5rem)] font-extrabold tracking-[-3px] leading-[1.05] gradient-text mb-4">尹平</h1></Reveal>
        <Reveal><p className="text-[clamp(1.1rem,2.5vw,1.5rem)] font-semibold text-[var(--text-primary)] mb-2">PhD Candidate in MEMS</p></Reveal>
        <Reveal><p className="text-base text-[var(--text-secondary)] mb-8">北京理工大学 集成电路与电子学院 / 重庆微电子研究院</p></Reveal>
        <Reveal>
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {['MEMS', 'Integrated Microsystems', 'Micro Sensors', 'Microfabrication', 'Piezoelectric MEMS'].map((t) => (
              <span key={t} className="px-[18px] py-[6px] text-sm font-medium rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-all duration-300 hover:border-[#1E3A8A] hover:text-[#1E3A8A] dark:hover:border-[#8B7BFF] dark:hover:text-[#8B7BFF] hover:-translate-y-px">{t}</span>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#research" className="inline-flex items-center gap-2 px-8 py-[14px] rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] shadow-[0_4px_15px_rgba(30,58,138,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(30,58,138,0.4)] transition-all duration-[0.4s]">Explore Research</a>
            <a href="#contact" className="inline-flex items-center gap-2 px-8 py-[14px] rounded-full text-sm font-semibold border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--text-primary)] hover:-translate-y-0.5 transition-all duration-[0.4s]">Get in Touch</a>
          </div>
        </Reveal>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-medium tracking-[2px] uppercase text-[var(--text-tertiary)]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[var(--text-tertiary)] to-transparent animate-pulse" />
      </div>
    </section>
  )
}

const researchItems = [
  { icon: 'MEMS', title: 'MEMS', desc: 'Design, fabrication, and characterization of Micro-Electro-Mechanical Systems for sensing and actuation applications.' },
  { icon: 'Microsys', title: 'Integrated Microsystems', desc: 'Integration of microdevices, circuits, and systems for intelligent sensing, signal processing, and system-level solutions.' },
  { icon: 'Sensor', title: 'Micro Sensors', desc: 'Development of micro-scale physical and chemical sensors including pressure, flow, inertial, and acoustic sensors.' },
  { icon: 'Fab', title: 'Microfabrication', desc: 'Advanced micro-nano fabrication processes including laser micromachining, thin-film deposition, lithography, and etching.' },
  { icon: 'Piezo', title: 'Piezoelectric MEMS', desc: 'Piezoelectric MEMS devices including ultrasonic transducers (PMUT), energy harvesters, and actuators.' },
  { icon: 'RF', title: 'Antenna & RF', desc: 'Low-profile broadband antennas, ferrite-loaded antennas, RF circuits, and electromagnetic metamaterials for wireless systems.' },
]

const iconSVG: Record<string, JSX.Element> = {
  MEMS: <svg key="mems" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  Microsys: <svg key="ms" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
  Sensor: <svg key="sensor" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Fab: <svg key="fab" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  Piezo: <svg key="piezo" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  RF: <svg key="rf" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
}

function Research() {
  return (
    <section id="research" className="section-padding">
      <div className="section-container">
        <Reveal><SectionHeader num="01" title="Research Interests" /></Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchItems.map((item, i) => (
            <Reveal key={item.title}>
              <div className="group bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-8 card-hover cursor-default">
                <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-[var(--bg-secondary)] text-[#1E3A8A] dark:text-[#8B7BFF] mb-5 group-hover:bg-gradient-to-r group-hover:from-[#1E3A8A] group-hover:to-[#6D28D9] group-hover:text-white transition-all duration-300">
                  {iconSVG[item.icon]}
                </div>
                <h3 className="text-lg font-bold mb-3 tracking-tight">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const publications = [
  { id: 1, authors: <><strong>Ping Yin</strong> and Z. Zheng</>, title: '"Low-profile and wideband unidirectional antenna with ferrite loading for UHF applications"', journal: <em>IEEE Transactions on Antennas and Propagation</em>, vol: '70, no. 11, pp. 10338-10346, Nov. 2022.', badge: 'SCI, IF=6, 中科院1区Top' },
  { id: 2, authors: <><strong>Ping Yin</strong> and Z. Zheng</>, title: '"Low-profile and broadband ferrite-loaded antenna for VHF/UHF applications"', journal: <em>International Applied Computational Electromagnetics Society (ACES-China) Symposium</em>, vol: '2021.', badge: 'EI, 国际会议' },
  { id: 3, authors: <><strong>尹平</strong>, 郑宗良</>, title: '"基于铁氧体加载的低剖面宽带天线及阵列"', journal: '2021年全国微波毫米波会议', vol: '南京, 2021, pp. 485-487.', badge: '学术会议' },
]

function Publications() {
  return (
    <section id="publications" className="section-padding bg-[var(--bg-secondary)]">
      <div className="section-container">
        <Reveal><SectionHeader num="02" title="Publications" /></Reveal>
        <Reveal>
          <div className="max-w-[720px] mx-auto">
            {publications.map((p) => (
              <div key={p.id} className="flex gap-4 py-6 border-b border-[var(--border-color)] last:border-0 transition-all duration-300 hover:pl-2">
                <span className="text-sm font-semibold text-[#1E3A8A] dark:text-[#8B7BFF] shrink-0 min-w-[32px]">[{p.id}]</span>
                <div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.authors}</p>
                  <p className="text-[15px] font-semibold text-[var(--text-primary)] mt-1 leading-snug">{p.title}</p>
                  <p className="text-sm text-[var(--text-secondary)] italic mt-1 leading-relaxed">{p.journal}, {p.vol}</p>
                  <span className="inline-block text-xs font-medium text-[#1E3A8A] dark:text-[#8B7BFF] bg-[#1E3A8A]/10 dark:bg-[#6D28D9]/15 px-2.5 py-[2px] rounded-full mt-1.5">{p.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const patents = [
  { id: 1, title: '一种磁介质加载的低剖面高性能宽带天线', authors: '郑宗良，尹平', badge: '发明专利，已授权，ZL202111502733.1' },
  { id: 2, title: '一种基于UHF RFID技术的呼吸温度监测口罩', authors: '郑宗良，尹平，吴旭', badge: '发明专利，已公开，CN111931892A' },
  { id: 3, title: '一种可拆卸式呼吸检测口罩', authors: '郑宗良，尹平，吴旭', badge: '实用新型专利，已授权，ZL202022095815.6' },
  { id: 4, title: '辐射单元、天线装置、壳体及电子设备', authors: '尹平', badge: '发明专利，已公开，CN119181955A' },
  { id: 5, title: '降低对天线辐射影响的结构、电子设备的后盖及电子设备', authors: '尹平，钟锈祥，沙成江', badge: '实用新型专利，已授权，ZL202323241984.6' },
  { id: 6, title: '天线模组及终端设备', authors: '尹平，王宇，沙成江', badge: '实用新型专利，已授权，ZL202323241706.0' },
]

function Patents() {
  return (
    <section id="patents" className="section-padding">
      <div className="section-container">
        <Reveal><SectionHeader num="03" title="Patents" /></Reveal>
        <Reveal>
          <div className="max-w-[720px] mx-auto">
            {patents.map((p) => (
              <div key={p.id} className="flex gap-4 py-5 border-b border-[var(--border-color)] last:border-0 transition-all duration-300 hover:pl-2">
                <span className="text-sm font-semibold text-[#1E3A8A] dark:text-[#8B7BFF] shrink-0 min-w-[32px]">[{p.id}]</span>
                <div>
                  <p className="text-[15px] font-semibold text-[var(--text-primary)] leading-snug">{p.title}</p>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">{p.authors}</p>
                  <span className="inline-block text-xs font-medium text-[#1E3A8A] dark:text-[#8B7BFF] bg-[#1E3A8A]/10 dark:bg-[#6D28D9]/15 px-2.5 py-[2px] rounded-full mt-1.5">{p.badge}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const experiences = [
  { date: '2026.1 — Present', title: 'PhD Candidate in MEMS', sub: '北京理工大学 集成电路与电子学院 / 重庆微电子研究院 | 导师：谢会开 教授', desc: '研究方向：MEMS、集成微系统、传感器。从事微纳传感器设计与系统集成研究。' },
  { date: '2024.6 — 2025.12', title: 'MEMS器件研发/工艺工程师', sub: '北京大学 微米纳米加工技术国家重点实验室 | 合作导师：卢奕鹏', desc: 'Piezoelectric MEMS器件设计与微加工工艺研发，超声MEMS系统集成与应用。' },
  { date: '2022.8 — 2024.5', title: '硬件研发工程师', sub: '深圳小米通讯技术有限公司 手机部-天线部', desc: '负责Redmi K系列手机天线研发、调试与量产优化。' },
  { date: '2019.9 — 2022.6', title: '硕士 集成电路工程', sub: '西南交通大学 信息科学与技术学院 | 导师：郑宗良', desc: '研究方向：天线与射频器件、电磁超材料、无线传感与通信系统。' },
  { date: '2015.9 — 2019.6', title: '学士 微电子科学与工程', sub: '重庆文理学院 电子电气工程学院 | 导师：阮海波', desc: '微电子科学与工程专业基础学习与研究启蒙。' },
]

function Experience() {
  return (
    <section id="experience" className="section-padding bg-[var(--bg-secondary)]">
      <div className="section-container">
        <Reveal><SectionHeader num="04" title="Experience" /></Reveal>
        <div className="max-w-[700px] mx-auto relative pl-10 before:content-[''] before:absolute before:left-[15px] before:top-0 before:bottom-0 before:w-[2px] before:bg-[var(--border-color)]">
          {experiences.map((e, i) => (
            <Reveal key={i}>
              <div className="relative mb-12 last:mb-0">
                <div className="absolute -left-[32px] top-[6px] w-[14px] h-[14px] rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] border-[3px] border-[var(--bg-primary)] z-10" />
                <span className="inline-block text-xs font-semibold tracking-wide text-[#1E3A8A] dark:text-[#8B7BFF] mb-2">{e.date}</span>
                <h3 className="text-lg font-bold mb-1 tracking-tight">{e.title}</h3>
                <p className="text-sm font-medium text-[#1E3A8A] dark:text-[#8B7BFF] mb-2.5">{e.sub}</p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{e.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CV() {
  return (
    <section id="cv" className="section-padding">
      <div className="section-container">
        <Reveal><SectionHeader num="05" title="Curriculum Vitae" /></Reveal>
        <div className="max-w-[600px] mx-auto flex flex-col gap-8">
          <Reveal>
            <div className="py-8 px-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl">
              <h3 className="text-lg font-bold text-center mb-5">Honors &amp; Awards</h3>
              <ul className="flex flex-col gap-3">
                {[
                  '2020年 研究生国家奖学金（国家级）',
                  '第十四届及十五届中国研究生电子设计竞赛 全国一等奖（国家级）',
                  '全国最佳论文奖（国家级）',
                  '2018年 本科国家励志奖学金（省部级）',
                  '四川省优秀大学毕业生（省部级）',
                ].map((a, i) => (
                  <li key={i} className="text-sm text-[var(--text-secondary)] py-2.5 px-4 bg-[var(--bg-secondary)] rounded-lg border-l-[3px] border-[#1E3A8A] dark:border-[#8B7BFF] leading-relaxed">{a}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section-padding bg-[var(--bg-secondary)]">
      <div className="section-container">
        <Reveal><SectionHeader num="06" title="Contact" /></Reveal>
        <Reveal>
          <div className="max-w-[500px] mx-auto flex flex-col gap-7">
            <div className="flex gap-4 items-start">
              <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[#1E3A8A] dark:text-[#8B7BFF]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide uppercase text-[var(--text-tertiary)] mb-1">Email</p>
                <p className="text-sm font-medium text-[var(--text-primary)]">yinping@cimems.com</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-11 h-11 shrink-0 flex items-center justify-center rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] text-[#1E3A8A] dark:text-[#8B7BFF]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide uppercase text-[var(--text-tertiary)] mb-1">Location</p>
                <p className="text-sm font-medium text-[var(--text-primary)]">北京理工大学重庆微电子研究院</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-8 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="max-w-[1100px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-sm text-[var(--text-tertiary)]">&copy; 2026 尹平. All rights reserved.</p>
        <p className="text-sm text-[var(--text-tertiary)]">Built with care</p>
      </div>
    </footer>
  )
}

import Head from 'next/head';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX, FiPlus, FiMinus, FiBox, FiCpu, FiCode, FiLayers, FiPause, FiPlay, FiCheck, FiCopy, FiRotateCcw } from 'react-icons/fi';
import { caseStudies } from '../data/portfolio';
import DecodeText from '../components/DecodeText';
import AmbientBackground from '../components/AmbientBackground';

const ModelViewer = dynamic(() => import('../components/ModelViewer'), { ssr: false, loading: () => <p className="model-loading">Preparing 3D viewer…</p> });
const base = '/NextJSCursor';
const email = 'dfurbinasierra@gmail.com';
const categories = ['All work', 'AI & software', 'Robotics'];
const projectTypes = ['Computer vision / Physical design', 'Artificial intelligence / Backend', 'Automation / Education', 'Data engineering / Finance', 'Robotics / Mechanical design'];
const experience = [
  { date: 'Apr 2024 — Present', role: 'Instructional Design Assistant', company: 'Ensign College', place: 'Salt Lake City, Utah', text: 'Developed and maintained learning tools with JavaScript, HTML, and CSS. Debugged production code and improved reliability across 100+ deployed components.' },
  { date: 'Aug 2023 — Apr 2024', role: 'Math Instructional Design Assistant', company: 'Brigham Young University', place: 'Provo, Utah', text: 'Built web-based applications and reusable Python modules to improve scalability and reduce development time.' },
  { date: 'Sept 2022 — Dec 2022', role: 'Python Developer', company: 'Asfaltics', place: 'Bogotá, Colombia', text: 'Built a Python GUI integrating OAK-D cameras and GPS for AI-driven road inspection. Developed data pipelines and resolved multithreading issues for synchronized camera inputs.' },
];
const skillGroups = [
  { icon: FiCpu, name: 'Intelligent systems', text: 'From context to useful responses.', skills: ['Python', 'LangChain', 'OpenAI API', 'RAG', 'Computer vision'] },
  { icon: FiCode, name: 'Software that connects', text: 'Interfaces, APIs, and the systems between.', skills: ['JavaScript', 'React', 'Next.js', 'FastAPI', 'Flask', 'SQL', 'MongoDB'] },
  { icon: FiBox, name: 'Built to work', text: 'Engineering across digital and physical.', skills: ['Docker', 'AWS', 'GitHub Actions', 'Git', 'Postman', 'Fusion 360', 'Inventor', 'AutoCAD'] },
];

function Reveal({ children, className = '', ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top > window.innerHeight) element.classList.add('reveal-pending');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.remove('reveal-pending'); observer.disconnect(); }
    }, { threshold: 0.08 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} {...props}>{children}</div>;
}

function ProjectVisual({ index }) {
  if (index === 0) return <div className="project-visual scene-visual" aria-hidden="true">
    <span className="visual-label">IMAGE → DEPTH → DIMENSION</span>
    <div className="paper-scene"><div className="scene-layer layer-back"><span className="scene-sun" /></div><div className="scene-layer layer-middle" /><div className="scene-layer layer-front" /><div className="scene-outline" /></div>
    <span className="visual-caption">A new perspective on every layer.</span>
  </div>;
  if (index === 1) return <div className="project-visual assistant-visual" aria-hidden="true"><span className="visual-label">CONTEXT-AWARE ARCHITECTURE</span><div className="assistant-orbit"><span className="orbit-node node-a">Context</span><span className="orbit-node node-b">Retrieve</span><span className="orbit-node node-c">Respond</span><div className="core-icon"><FiCpu /></div><div className="orbit-track" /></div><div className="signal-bars">{Array.from({length: 25}, (_, i) => <i key={i} style={{'--i':i, '--height':`${14 + ((i * 17) % 35)}px`}} />)}</div></div>;
  if (index === 2) return <div className="project-visual qa-visual" aria-hidden="true"><span className="visual-label">A MORE THOUGHTFUL REVIEW LOOP</span><div className="qa-sheet"><div className="sheet-header"><FiLayers /><span>Course quality workflow</span></div>{['Collect course content', 'Validate against rules', 'Generate useful feedback'].map((s,i)=><div className="qa-row" key={s}><span className="qa-check" style={{'--i':i}}><FiCheck /></span><span>{s}</span><i /></div>)}</div><span className="visual-caption">Less repetition. More clarity.</span></div>;
  if (index === 3) return <div className="project-visual data-visual" aria-hidden="true"><span className="visual-label">FROM RAW DATA TO STRUCTURE</span><div className="data-flow"><span>Financial<br/>sources</span><div className="flow-line"/><div className="data-core"><FiCode /></div><div className="flow-line"/><span>Structured<br/>analysis</span></div><div className="data-grid">{[30,54,42,72,58,90,65,82,100,76,94,120].map((height,i)=><i key={i} style={{'--height':`${height}px`,'--i':i}}/>)}</div><span className="diagram-note">Workflow illustration · not market data</span></div>;
  return <div className="project-visual robot-visual" aria-hidden="true"><span className="visual-label">MECHANICS MEETS AUTOMATION</span><div className="robot-drawing"><div className="robot-hopper"/><div className="robot-lift"/><div className="robot-body"><span>DU / ROBOTICS</span></div><i className="wheel wheel-left"/><i className="wheel wheel-right"/><div className="robot-guide"/></div><span className="visual-caption">Mobility. Lift. Distribution.</span></div>;
}

function ProjectCard({ study, index }) {
  const [loaded, setLoaded] = useState(false);
  const previewRef = useRef(null);
  const detailsRef = useRef(null);
  const previousLoaded = useRef(false);
  useEffect(() => {
    if (loaded) previewRef.current?.focus();
    else if (previousLoaded.current) detailsRef.current?.querySelector(detailsRef.current.open ? '.model-button' : 'summary')?.focus();
    previousLoaded.current = loaded;
  }, [loaded]);
  return <Reveal className={`project-card project-${index}`}>
    <ProjectVisual index={index}/>
    <div className="project-body"><p className="eyebrow">{projectTypes[index]}</p><h3>{study.title}</h3><p className="project-summary">{study.summary}</p><div className="tags">{study.metrics.map(tag=><span key={tag}>{tag}</span>)}</div>
      <details ref={detailsRef} className="case-details" onToggle={e => { if (!e.currentTarget.open) setLoaded(false); }}>
        <summary aria-label={`Explore ${study.title}`}><span>Explore the project</span><FiPlus className="detail-plus"/><FiMinus className="detail-minus"/></summary>
        <div className="case-content">{[['The challenge',study.problem],['My approach',study.solution],['The outcome',study.result]].map(([title,text])=><div className="case-block" key={title}><h4>{title}</h4><p>{text}</p></div>)}<p className="tech-list">{study.technologies.join(' · ')}</p>
          {study.modelPath && <div className="model-section">{loaded ? <><div ref={previewRef} className="model-frame" tabIndex={-1} aria-label="Interactive 3D preview"><ModelViewer path={study.modelPath} rotation={study.modelRotation}/></div><p className="model-help">Drag to rotate, or use the controls.</p><button type="button" className="text-button" onClick={()=>setLoaded(false)}>Close 3D preview</button></> : <button type="button" className="button button-secondary model-button" onClick={()=>setLoaded(true)}><FiBox/> Load 3D preview <span className="download-size">{index === 4 ? '15.5 MB' : '2.4 MB'}</span></button>}</div>}
        </div>
      </details>
    </div>
  </Reveal>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All work');
  const [motionPaused, setMotionPaused] = useState(false);
  const [decodeReplay, setDecodeReplay] = useState(0);
  const [pageHidden, setPageHidden] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [active, setActive] = useState('');
  const progressRef = useRef(null);
  const copyTimer = useRef(null);
  const navRef = useRef(null);
  useEffect(() => {
    try { setMotionPaused(localStorage.getItem('portfolio-motion') === 'paused'); } catch {}
    const updateVisibility = () => setPageHidden(document.hidden);
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    const updateProgress = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, {passive:true});
    window.addEventListener('resize', updateProgress);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => { if(entry.isIntersecting) setActive(entry.target.id); });
    }, {rootMargin: '-20% 0px -55% 0px'}) : null;
    document.querySelectorAll('main > section[id]').forEach(section=>observer?.observe(section));
    return () => { window.removeEventListener('scroll', updateProgress); window.removeEventListener('resize', updateProgress); document.removeEventListener('visibilitychange', updateVisibility); observer?.disconnect(); clearTimeout(copyTimer.current); };
  }, []);
  useEffect(() => {
    const close = e => { if(e.key==='Escape') { setMenuOpen(false); navRef.current?.focus(); } };
    if(menuOpen) document.getElementById('main-navigation')?.querySelector('a')?.focus();
    if(menuOpen) window.addEventListener('keydown',close);
    return () => window.removeEventListener('keydown',close);
  }, [menuOpen]);
  function toggleMotion() {
    setMotionPaused(value => { try { localStorage.setItem('portfolio-motion', value ? 'playing' : 'paused'); } catch {} return !value; });
  }
  function replayIntro() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('top')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setDecodeReplay(value => value + 1);
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); setCopyError(false); clearTimeout(copyTimer.current); copyTimer.current=setTimeout(()=>setCopied(false),2500); }
    catch { setCopyError(true); }
  }
  function tiltPortrait(e) {
    if (motionPaused || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    const rect=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--tilt-x',`${((e.clientY-rect.top)/rect.height-.5)*-7}deg`);
    e.currentTarget.style.setProperty('--tilt-y',`${((e.clientX-rect.left)/rect.width-.5)*7}deg`);
  }
  const visible = caseStudies.map((study,index)=>({study,index})).filter(({index})=>filter==='All work'||(filter==='Robotics'?index===4:index!==4));
  return <div className="portfolio" data-motion={motionPaused?'paused':'playing'} data-page-hidden={pageHidden}>
    <Head><title>Daniel Urbina — AI Developer & Software Engineer</title><meta name="description" content="Daniel Urbina builds AI tools, automation systems, and software products. Explore projects in computer vision, real-time AI, and robotics."/><meta name="theme-color" content="#050816"/><link rel="canonical" href="https://urbinadan.github.io/NextJSCursor/"/><meta property="og:type" content="website"/><meta property="og:title" content="Daniel Urbina — Engineering ideas into intelligent systems."/><meta property="og:description" content="AI development, software engineering, and a mechanical engineer’s perspective. Explore Daniel’s selected work."/><meta property="og:url" content="https://urbinadan.github.io/NextJSCursor/"/><meta property="og:image" content="https://urbinadan.github.io/NextJSCursor/profile.png"/><meta name="twitter:card" content="summary"/></Head>
    <a className="skip-link" href="#main">Skip to content</a>
    <AmbientBackground />
    <header className="site-header"><div className="header-inner"><a className="brand" href="#top" aria-label="Daniel Urbina, back to top" onClick={()=>setDecodeReplay(value=>value+1)}><span className="brand-mark">du<span>.</span></span><span className="brand-name"><DecodeText text="Daniel Urbina" japanese="ダニエル・ウルビナ" paused={motionPaused} replayKey={decodeReplay} delay={250} duration={1450}/></span></a><nav id="main-navigation" aria-label="Main navigation" className={menuOpen?'main-nav is-open':'main-nav'}>{[['projects','Work'],['about','About'],['experience','Experience'],['contact','Contact']].map(([id,label])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="mobile-design-link" href={`${base}/graphic-design.html`}>Creative work</a></nav><div className="header-actions"><button type="button" className="motion-toggle" onClick={toggleMotion} aria-pressed={motionPaused} aria-label={motionPaused?'Resume decorative animations':'Pause decorative animations'}>{motionPaused?<FiPlay/>:<FiPause/>}<span>Motion {motionPaused?'off':'on'}</span></button><a className="header-contact" href={`mailto:${email}`}>Let’s talk <FiMail/></a><button ref={navRef} type="button" className="menu-toggle" aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<FiX/>:<FiMenu/>}</button></div></div><div ref={progressRef} className="scroll-progress"/></header>
    <main id="main">
      <section id="top" className="hero section-shell"><div className="hero-copy"><div className="hero-intro"><span className="intro-line"/><DecodeText text="AI developer & multidisciplinary engineer" japanese="AIカイハツシャ・ソフトウェアコウガク・キカイコウガク" paused={motionPaused} replayKey={decodeReplay} delay={350} duration={1900}/></div><h1>Engineering ideas into <em><DecodeText text="intelligent" japanese="インテリジェント" paused={motionPaused} replayKey={decodeReplay} delay={500} duration={1800}/></em> systems<span className="accent">.</span></h1><p className="hero-description">I’m Daniel. I combine a mechanical engineer’s mindset with software and AI to build things that solve real problems.</p><div className="hero-buttons"><a className="button button-primary" href="#projects">Explore my work <FiLayers/></a><a className="button button-plain" href="#about">A little about me</a></div><div className="hero-caption"><span><span className="caption-japanese" lang="ja" aria-hidden="true">創造</span>Code. Connect. Create.</span><span>Based in Utah · Built with curiosity</span></div><button type="button" className="decode-replay" onClick={replayIntro} disabled={motionPaused} aria-label="Replay intro decoding animation"><FiRotateCcw/><span>Replay intro</span><span className="replay-japanese" lang="ja" aria-hidden="true">再生</span></button></div>
      <div className="hero-art"><div className="orbital orbital-one"/><div className="orbital orbital-two"/><div className="portrait-shell" onPointerMove={tiltPortrait} onPointerLeave={e=>{e.currentTarget.style.setProperty('--tilt-x','0deg');e.currentTarget.style.setProperty('--tilt-y','0deg');}}><div className="portrait-topline"><span>THE PERSON BEHIND THE CODE</span><FiPlus/></div><img className="portrait" src={`${base}/profile.webp`} width="800" height="800" alt="Daniel Urbina smiling with a city skyline behind him" fetchPriority="high"/><span className="portrait-stamp" lang="ja" aria-hidden="true"><span>創</span><span>造</span></span><div className="portrait-overlay"><span>Daniel Urbina</span><span>Engineer. Builder. Explorer.</span></div></div><div className="floating-label label-ai"><FiCpu/><span>Intelligence<br/><strong>with intention.</strong></span></div><div className="floating-label label-engineering"><FiBox/><span>Digital thinking.<br/><strong>Real-world impact.</strong></span></div><span className="art-coordinate">SOFTWARE × AI × ENGINEERING</span></div>
      </section>
      <div className="expertise-strip"><div className="section-shell strip-inner"><span>Bridging disciplines</span><span>Artificial intelligence</span><i/><span>Full-stack development</span><i/><span>Mechanical engineering</span><span className="strip-symbol">✳</span></div></div>
      <section id="projects" className="section-shell work-section"><Reveal className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Ideas made <em>real.</em></h2></div><p>A collection of systems that connect intelligent software with practical problems.</p></Reveal><div id="case-studies" className="project-toolbar"><div className="filters" role="group" aria-label="Filter projects">{categories.map(category=><button type="button" key={category} aria-pressed={filter===category} className={filter===category?'filter is-active':'filter'} onClick={()=>setFilter(category)}>{category}</button>)}</div><p className="project-count" role="status">{visible.length} {visible.length===1?'project':'projects'}</p></div><div className="project-grid">{visible.map(({study,index})=><ProjectCard key={study.title} study={study} index={index}/>)}</div><Reveal className="creative-link"><div><span className="eyebrow">Beyond the code</span><p>There’s a creative side, too.</p></div><a className="button button-secondary" href={`${base}/graphic-design.html`}>Explore design & media <FiLayers/></a></Reveal></section>
      <section id="about" className="about-section"><div className="section-shell"><Reveal className="about-grid"><div><p className="eyebrow">A little about me</p><h2>Two disciplines.<br/>One curious <em>mind.</em></h2><div className="discipline-art" aria-hidden="true"><div>Engineering</div><span>×</span><div>Intelligence</div></div></div><div className="about-copy"><p className="large-copy">I like understanding how things work.<br/>And then making them work better.</p><p>My background in mechanical engineering taught me to think in systems. Studying software engineering gave me a new way to build them.</p><p>Today, I bring those perspectives together through AI assistants, computer vision pipelines, automation tools, and backend APIs. I’m interested in the point where a technical idea becomes something useful.</p><div className="about-facts"><div><strong>100<span>+</span></strong><span>Deployed learning<br/>components improved</span></div><div><strong>5</strong><span>Featured projects across<br/>software, AI, and robotics</span></div></div></div></Reveal><Reveal className="skills-section" id="skills"><div className="small-heading"><h3>My working toolkit</h3><span>Different tools. Connected thinking.</span></div><div className="skill-grid">{skillGroups.map(({icon:Icon,name,text,skills})=><div className="skill-group" key={name}><Icon className="skill-icon"/><h4>{name}</h4><p>{text}</p><div className="tags">{skills.map(skill=><span key={skill}>{skill}</span>)}</div></div>)}</div></Reveal></div></section>
      <section id="experience" className="section-shell experience-section"><Reveal className="section-heading"><div><p className="eyebrow">The path so far</p><h2>Learning by <em>building.</em></h2></div><p>From physical systems to the software people use every day.</p></Reveal><div className="experience-list">{experience.map(item=><Reveal className="experience-row" key={item.company}><div className="experience-date"><span className="timeline-dot"/>{item.date}</div><div><h3>{item.role}</h3><p className="company">{item.company}<span> / {item.place}</span></p><p>{item.text}</p></div></Reveal>)}</div><Reveal className="education" id="education"><p className="eyebrow">Foundations</p><div className="education-grid"><div><span className="education-date">Expected 2026</span><h3>B.S. Software Engineering</h3><p>Ensign College · Salt Lake City, Utah</p></div><div><span className="education-date">2022</span><h3>B.S. Mechanical Engineering</h3><p>National University of Colombia · Bogotá, Colombia</p></div></div></Reveal></section>
      <section id="contact" className="contact-section"><div className="contact-orbit" aria-hidden="true"/><Reveal className="section-shell contact-inner"><p className="eyebrow">Have something in mind?</p><h2>Let’s build something<br/><em>that matters.</em></h2><p>I’m open to opportunities in AI, software engineering,<br className="desktop-break"/> automation, and technical internships.</p><a className="button button-primary contact-button" href={`mailto:${email}`}>Start a conversation <FiMail/></a><div className="email-row"><a href={`mailto:${email}`}>{email}</a><button type="button" className="copy-button" onClick={copyEmail} aria-label="Copy email address">{copied?<FiCheck/>:<FiCopy/>}</button><span className="copy-status" role="status">{copied?'Copied!':copyError?'Please select and copy the email.':''}</span></div><div className="social-links"><a href="https://github.com/UrbinaDan" target="_blank" rel="noopener noreferrer"><FiGithub/> GitHub</a><a href="https://www.linkedin.com/in/daniel-urbina-sierra" target="_blank" rel="noopener noreferrer"><FiLinkedin/> LinkedIn</a></div></Reveal></section>
    </main><footer className="site-footer section-shell"><a className="brand-mark" href="#top" aria-label="Back to top">du<span>.</span></a><p>© 2026 Daniel Urbina</p><p>Built with curiosity. Made to keep evolving.</p><a href="#top">Back to top</a></footer>
  </div>;
}


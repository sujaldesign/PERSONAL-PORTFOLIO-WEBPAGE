import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ToolkitSection from "./sections/ToolkitSection";
import {
  ArrowDown, ArrowUpRight, ArrowUp, Github, Menu, X,
  Users, Brain, Aperture, Braces, Monitor, Figma, ChevronRight, Mail, Instagram, Phone
} from "lucide-react";

const links = [
  { label: "Home", href: "#home", number: "01" },
  { label: "About", href: "#about", number: "02" },
  { label: "Skills", href: "#skills", number: "03" },
  { label: "Projects", href: "#projects", number: "04" },
  { label: "Journey", href: "#experience", number: "05" },
  { label: "Contact", href: "#contact", number: "06" },
];

const reveal = {
  hidden: { opacity: 0, y: 24, filter: "blur(5px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, detail, index }) {
  return (
    <div className="section-heading">
      <div className="heading-meta"><span className="eyebrow">{eyebrow}</span>{index && <span className="heading-index">{index} / 06</span>}</div>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </div>
  );
}

function MagneticLink({ href, children, className = "" }) {
  return <a className={className} href={href}>{children}</a>;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [journeyOpen, setJourneyOpen] = useState(0);

  useEffect(() => {
    const revealSite = window.setTimeout(() => setIsLoading(false), 1450);
    return () => window.clearTimeout(revealSite);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-38% 0px -48% 0px", threshold: 0 });
    links.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      document.documentElement.style.setProperty("--pointer-x", event.clientX + "px");
      document.documentElement.style.setProperty("--pointer-y", event.clientY + "px");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const goTo = (href) => {
    setMenuOpen(false);
    setActive(href.slice(1));
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="site-shell">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="portfolio-loader"
            role="status"
            aria-live="polite"
            aria-label="Loading portfolio"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          >
            <motion.div
              className="loader-content"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="loader-mark monogram-mark loader-monogram" aria-hidden="true"><span className="monogram-s">S</span><span className="monogram-l">L</span><i /></div>
              <p className="loader-name">SUJAL LOHAKARE</p>
              <p className="loader-message">A thoughtful experience is taking shape.</p>
              <div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.25, ease: "easeInOut" }} /></div>
              <div className="loader-foot"><span>PORTFOLIO / 2027</span><span>PLEASE WAIT</span></div>
            </motion.div>
            <span className="loader-orbit loader-orbit-one" aria-hidden="true" />
            <span className="loader-orbit loader-orbit-two" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="ambient-pointer" aria-hidden="true" />

      <header className={`topbar ${menuOpen ? "menu-open" : ""}`}>
        <a className="brand" href="#home" onClick={() => setActive("home")} aria-label="Sujal Lohakare home">
          <span className="brand-mark monogram-mark" aria-hidden="true"><span className="monogram-s">S</span><span className="monogram-l">L</span></span><span className="brand-name">SUJAL LOHAKARE</span>
        </a>
        <nav id="primary-navigation" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {links.map((link) => {
            const selected = active === link.href.slice(1);
            return (
              <a key={link.href} className={selected ? "nav-link active" : "nav-link"} href={link.href}
                aria-current={selected ? "page" : undefined}
                onClick={() => { setActive(link.href.slice(1)); setMenuOpen(false); }}>
                <span className="nav-label">{link.label}</span>
              </a>
            );
          })}
          <a className="nav-cta" href="#contact" onClick={() => { setActive("contact"); setMenuOpen(false); }}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <div className="topbar-tools">
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
            <div className="availability"><span className="status-dot" /><span>AVAILABLE FOR OPPORTUNITIES</span><span className="availability-divider">/</span><span>COMPUTER ENGINEERING</span></div>
            <p className="hero-kicker">DESIGN MINDED. DEVELOPMENT DRIVEN.</p>
            <h1>Making digital<br /><span>feel effortless.</span></h1>
            <p className="hero-description">I’m Sujal — a computer engineering student exploring the space between thoughtful interface design and purposeful frontend development.</p>
            <div className="hero-actions">
              <MagneticLink href="#contact" className="button button-primary">Start a conversation <ArrowUpRight size={16} /></MagneticLink>
              <a className="text-link" href="#about">Discover more <ArrowDown size={15} /></a>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .15, ease: [.22, 1, .36, 1] }}>
            <div className="visual-glow" />
            <div className="visual-grid" />
            <motion.div className="portrait-cutout-wrap" whileHover={{ y: -7, scale: 1.025 }} transition={{ type: "spring", stiffness: 170, damping: 18 }}>
              <div className="portrait-aura" />
              <img className="portrait-cutout" src="/profile-cutout.png" alt="Sujal Lohakare" />
              <span className="portrait-caption"><span>SUJAL LOHAKARE</span><span>DESIGN MINDED · DEVELOPMENT DRIVEN</span></span>
            </motion.div>
            <motion.div className="orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} />
            <motion.div className="orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }} />
            <motion.div className="floating-note note-code" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}><Braces size={15} /><span>build with intent</span></motion.div>
            <motion.div className="floating-note note-design" animate={{ y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><Figma size={15} /><span>design with clarity</span></motion.div>
          </motion.div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity meets<br />craft.</>} index="02" />
          <motion.div className="about-content" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }}>
            <p className="about-lead">I enjoy turning ideas into useful, well-crafted digital products.</p>
            <div className="about-body"><p>I’m a Computer Engineering student at SPPU, driven by curiosity and a passion for creating meaningful digital experiences. I enjoy bringing technology and creativity together, exploring how products work and shaping how they feel through intuitive interfaces and thoughtful design. Beyond development, I’m drawn to visual storytelling, creative thinking and the small details that make an experience memorable. I believe great digital products aren’t just built to function; they’re crafted to connect, inspire and leave an impression.</p><a className="inline-link" href="https://github.com/sujaldesign" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15} /></a></div>
          </motion.div>
          <div className="principles core-competencies">
            <div className="core-heading"><span className="eyebrow">BEYOND THE CODE</span><h2>Core competencies<span>.</span></h2><p>The strengths and perspectives I bring to the way I work.</p></div>
            <motion.div className="principle" whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 240, damping: 18 }}><span className="principle-icon"><Users size={18} /></span><span className="eyebrow">01 — PEOPLE & INITIATIVE</span><h3>Leadership</h3><p>Taking initiative, bringing people together and helping turn shared ideas into meaningful progress.</p><span className="principle-index">01</span></motion.div>
            <motion.div className="principle" whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 240, damping: 18 }}><span className="principle-icon"><Brain size={18} /></span><span className="eyebrow">02 — REASONING</span><h3>Analytical thinking</h3><p>Looking beyond the obvious, connecting details and approaching challenges with a clear, considered mindset.</p><span className="principle-index">02</span></motion.div>
            <motion.div className="principle" whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 240, damping: 18 }}><span className="principle-icon"><Aperture size={18} /></span><span className="eyebrow">03 — OBSERVATION & IMAGINATION</span><h3>Creative vision</h3><p>Noticing the details others might miss, capturing meaningful moments and seeing creative possibilities in everyday scenes.</p><span className="principle-index">03</span></motion.div>
          </div>
        </section>

        

        <ToolkitSection />

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Built with<br />intent.</>} detail="A selection of products and experiments exploring data, communities and meaningful digital experiences." index="04" />
          <div className="project-grid">
            {[
              { number:"01", type:"BANKING CUSTOMER ANALYTICS", title:"Ledgerly", note:"A full-stack analytics workspace for customer profiles, transaction activity and portfolio-level insights. Includes account-scoped workspaces, CSV import/export, RFM-style segmentation and heuristic anomaly review.", stack:["React","Node.js","Express","PostgreSQL","Prisma"], code:"ANALYTICS / 001", mark:"L.", status:"LIVE APPLICATION", href:"https://github.com/sujaldesign/LEDGERLY", live:"https://ledgerly-pi-kohl.vercel.app/", accent:"ledgerly" },
              { number:"02", type:"COMMUNITY & CITY COORDINATION", title:"CIVITAS", note:"A cross-platform community coordination concept for web and mobile, bringing together communities, public posts, private meetups, opt-in location sharing and route-aware check-ins. Currently under active development.", stack:["React","TypeScript","Node.js","Socket.IO","Prisma","Expo"], code:"COMMUNITY / 002", mark:"C.", status:"IN DEVELOPMENT", href:"https://github.com/sujaldesign/CIVITAS", accent:"civitas" },
              { number:"03", type:"MEMORIES-FIRST SOCIAL PLATFORM", title:"LUMO", note:"A private social experience centred on capturing and revisiting meaningful moments, with search, save and like interactions. Its chat foundation adds authenticated conversations, groups and invitation flows; durable media and realtime delivery remain in progress.", stack:["Next.js","React","TypeScript","PostgreSQL","Prisma"], code:"SOCIAL / 003", mark:"L.", status:"IN DEVELOPMENT", href:"https://github.com/sujaldesign/LUMO", accent:"lumo" },
            ].map((project) => <motion.article className={`project-card ${project.accent}`} key={project.number}
              onMouseMove={(event) => {
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
                const rect = event.currentTarget.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                event.currentTarget.style.setProperty("--tilt-x", ((.5-y)*11).toFixed(2)+"deg");
                event.currentTarget.style.setProperty("--tilt-y", ((x-.5)*14).toFixed(2)+"deg");
                event.currentTarget.style.setProperty("--shine-x",(x*100).toFixed(1)+"%");
                event.currentTarget.style.setProperty("--shine-y",(y*100).toFixed(1)+"%");
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.setProperty("--tilt-x","0deg");
                event.currentTarget.style.setProperty("--tilt-y","0deg");
                event.currentTarget.style.setProperty("--shine-x","50%");
                event.currentTarget.style.setProperty("--shine-y","50%");
              }}
              whileInView={{opacity:1}} initial={{opacity:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:Number(project.number)*.08}}>
              <div className="project-card-inner">
                <div className={`project-card-art ${project.accent}-art`} aria-label={`${project.title} project image placeholder`}><span className="project-art-orbit orbit-a"/><span className="project-art-orbit orbit-b"/><span className="project-art-number">{project.mark}</span><span className="project-art-cross">↗</span><span className="project-art-caption">{project.code}</span></div>
                <div className="project-card-meta"><span>{project.type}</span><span>{project.number} / 03</span></div>
                <h3>{project.title}</h3>
                <p>{project.note}</p>
                <div className="project-tech">{project.stack.map((tech)=><span key={tech}>{tech}</span>)}</div>
                <div className="project-card-foot"><span className="project-status"><i/> {project.status}</span><div className="project-links">{project.live && <a className="project-live-link" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live application`} title="Live application"><Monitor size={15}/></a>}<a className="project-github-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} GitHub repository`} title="View source on GitHub"><Github size={15}/><span>GitHub</span><ArrowUpRight size={13}/></a></div></div>
              </div>
            </motion.article>)}
          </div>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <SectionHeading eyebrow="EXPERIENCE & EDUCATION" title="The journey so far." detail="A few milestones shaping how I think, build and learn." index="05" />
          <div className="timeline">
            {[
              { label: "INTERNSHIP", title: "Frontend Web Developer Intern", org: "CodTech IT Solutions", body: "Worked on frontend development tasks focused on interactive web experiences, responsive layouts and practical UI implementation.", detail: "Focused on translating interface requirements into responsive, usable web experiences." },
              { label: "UNDERGRADUATE", title: "B.E. — Computer Engineering", org: "Savitribai Phule Pune University", body: "Currently pursuing undergraduate studies with an interest in software development and user-focused technology.", detail: "Building a strong foundation in programming, engineering concepts and product thinking." },
              { label: "HIGHER SECONDARY · 2022", title: "HSC — 12th Standard", org: "Madhyamik Ashram Shala, Gherdi Mangalweda", body: "Completed higher secondary education with 82.33%.", detail: "Year of completion: 2022 · Score: 82.33%." },
              { label: "SECONDARY · 2020", title: "SSC — 10th Standard", org: "J. M. Rathi English School and Junior College, Roha", body: "Completed secondary education with 87.00%.", detail: "Year of completion: 2020 · Score: 87.00%." },
            ].map((item, index) => <motion.article className={journeyOpen === index ? "timeline-item expanded" : "timeline-item"} key={item.label} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }}>
              <span className="timeline-date">{item.label}</span>
              <button className="timeline-main" onClick={() => setJourneyOpen(journeyOpen === index ? -1 : index)} aria-expanded={journeyOpen === index}>
                <span><h3>{item.title}</h3><span className="timeline-org">{item.org}</span><span className="timeline-summary">{item.body}</span></span>
                <span className="timeline-arrow"><ChevronRight size={17} /></span>
              </button>
              <AnimatePresence>{journeyOpen === index && <motion.p className="timeline-detail" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{item.detail}</motion.p>}</AnimatePresence>
            </motion.article>)}
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <motion.div className="contact-panel" initial="hidden" whileInView="visible" variants={reveal} viewport={{ once: true, amount: .3 }}>
            <div className="contact-orbit" />
            <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
            <span className="contact-index">06 — LET’S CONNECT</span>
            <h2>Good ideas<br /><span>start somewhere.</span></h2>
            <p>Open to connecting, collaborating and learning through interesting ideas.</p>
            <div className="contact-actions"><a className="button button-primary" href="https://www.linkedin.com/in/sujal-lohakare/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><a className="button button-quiet" href="https://github.com/sujaldesign" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16} /></a></div>
            <div className="contact-details" aria-label="Direct contact details">
              <a className="contact-detail" href="https://mail.google.com/mail/?view=cm&fs=1&to=workwithsujal07%40gmail.com" target="_blank" rel="noreferrer"><Mail size={16} /><span><small>EMAIL</small>workwithsujal07@gmail.com</span><ArrowUpRight size={14} /></a>
              <a className="contact-detail" href="https://www.instagram.com/xd_sujall_/" target="_blank" rel="noreferrer"><Instagram size={16} /><span><small>INSTAGRAM</small>@xd_sujall_</span><ArrowUpRight size={14} /></a>
              <a className="contact-detail" href="tel:+919272506246"><Phone size={16} /><span><small>PHONE</small>+91 92725 06246</span><ArrowUpRight size={14} /></a>
            </div>
            <div className="contact-bottom"><span>HAVE A GREAT IDEA? LET’S TALK.</span><span><span className="status-dot" /> OPEN TO CONNECTIONS</span></div>
          </motion.div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark monogram-mark" aria-hidden="true"><span className="monogram-s">S</span><span className="monogram-l">L</span></span><span>SUJAL LOHAKARE</span></a><span>© {new Date().getFullYear()} SUJAL LOHAKARE</span></footer>

      <AnimatePresence>
        {progress > .12 && <motion.button className="back-top" onClick={() => goTo("#home")} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} aria-label="Back to top"><ArrowUp size={17} /></motion.button>}
      </AnimatePresence>
    </div>
  );
}

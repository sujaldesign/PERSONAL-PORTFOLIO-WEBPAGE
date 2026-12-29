import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, Code2, Palette, Layers3, Sparkles } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const skills = ["HTML & CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "MySQL", "Java", "C / C++", "Flutter", "Firebase", "Git & GitHub", "Figma"];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, detail }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{detail && <p>{detail}</p>}</div>;
}

export default function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    links.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateNavigation = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;

      if (currentY < 24) {
        setNavVisible(true);
      } else if (Math.abs(delta) > 6) {
        setNavVisible(delta < 0);
      }

      lastScrollY = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavigation);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className={navVisible || menuOpen ? "topbar is-visible" : "topbar is-hidden"}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sujal Lohakare home"><span className="brand-mark">S.</span><span>SUJAL LOHAKARE</span></a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {links.map((link) => {
            const selected = active === link.href.slice(1);
            return <a key={link.href} className={selected ? "nav-link active" : "nav-link"} href={link.href} aria-current={selected ? "page" : undefined} onClick={() => { setActive(link.href.slice(1)); closeMenu(); }}>
              {selected && <motion.span className="nav-active-indicator" layoutId="nav-active-indicator" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="nav-label">{link.label}</span>
            </a>;
          })}
          <a className="nav-cta" href="#contact" onClick={() => { setActive("contact"); closeMenu(); }}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
            <div className="availability"><span className="status-dot" /> Computer Engineering student · Frontend developer</div>
            <p className="hero-kicker">DESIGN MINDED. DEVELOPMENT DRIVEN.</p>
            <h1>Building thoughtful<br /><span>digital experiences.</span></h1>
            <p className="hero-description">I’m Sujal — a computer engineering student interested in frontend development and crafting clean, intuitive interfaces.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Get in touch <ArrowUpRight size={16} /></a><a className="text-link" href="#about">Explore portfolio <ArrowDown size={15} /></a></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="visual-glow" />
            <div className="portrait-frame"><img src="/profile.jpg" alt="Portrait of Sujal Lohakare" onError={(e) => { e.currentTarget.style.display = "none"; }} /><div className="portrait-fallback">SL</div></div>
            <div className="visual-caption"><span></span><span>OPEN TO OPPORTUNITIES</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </motion.div>
          <div className="hero-index"><span>01 / 05</span><span>SCROLL TO EXPLORE</span></div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity meets<br />craft.</>} />
          <motion.div className="about-content" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
            <p className="about-lead">I enjoy turning ideas into useful, well-crafted digital products.</p>
            <div className="about-body"><p>I’m currently pursuing Computer Engineering at SPPU. My interests sit at the intersection of frontend development and interface design — understanding how a product works, then shaping how it feels to use.</p><p>I value clean structure, purposeful details and experiences that remain simple without feeling ordinary.</p><a className="inline-link" href="https://github.com/sujaldesign" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15} /></a></div>
          </motion.div>
          <div className="principles">
            <div className="principle"><span className="principle-icon"><Code2 size={18} /></span><span className="eyebrow">01 — DEVELOPMENT</span><h3>Clean implementation</h3><p>Responsive interfaces built with clarity, consistency and maintainability in mind.</p></div>
            <div className="principle"><span className="principle-icon"><Palette size={18} /></span><span className="eyebrow">02 — DESIGN</span><h3>Intentional UI</h3><p>Thoughtful layouts, visual hierarchy and details that make products easier to use.</p></div>
            <div className="principle"><span className="principle-icon"><Layers3 size={18} /></span><span className="eyebrow">03 — LEARNING</span><h3>Always evolving</h3><p>Exploring tools and approaches while strengthening the fundamentals.</p></div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <SectionHeading eyebrow="TOOLS & TECHNOLOGIES" title="My toolkit." detail="A growing set of technologies I use to design, build and bring ideas to life." />
          <motion.div className="skill-grid" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {skills.map((skill, index) => <div className="skill-item" key={skill}><span className="skill-number">{String(index + 1).padStart(2, "0")}</span><span>{skill}</span><ArrowUpRight size={14} /></div>)}
          </motion.div>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <SectionHeading eyebrow="EXPERIENCE & EDUCATION" title="The journey so far." />
          <div className="timeline">
            <motion.article className="timeline-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}><span className="timeline-date">INTERNSHIP</span><div><h3>Frontend Web Developer Intern</h3><p className="timeline-org">CodTech IT Solutions</p><p>Worked on frontend development tasks focused on interactive web experiences, responsive layouts and practical UI implementation.</p></div><span className="timeline-arrow"><ArrowUpRight size={17} /></span></motion.article>
            <motion.article className="timeline-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}><span className="timeline-date">EDUCATION</span><div><h3>B.E. — Computer Engineering</h3><p className="timeline-org">Savitribai Phule Pune University</p><p>Currently pursuing undergraduate studies with an interest in software development and user-focused technology.</p></div><span className="timeline-arrow"><Sparkles size={17} /></span></motion.article>
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel"><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let’s make<br /><span>it meaningful.</span></h2><p>Open to connecting, collaborating and learning through interesting ideas.</p><div className="contact-actions"><a className="button button-primary" href="https://www.linkedin.com/in/sujal-lohakare/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a><a className="button button-quiet" href="https://github.com/sujaldesign" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a></div></div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">S.</span><span>SUJAL LOHAKARE</span></a><span>Designed with intention. Built with care.</span><span>© {new Date().getFullYear()} SUJAL LOHAKARE</span></footer>
    </div>
  );
}
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, X } from "lucide-react";
import "./toolkit-archive.css";

const toolkitGroups = [
  { number: "01", title: "Frontend Development", detail: "Building responsive, accessible and interactive web experiences.", items: ["HTML5", "CSS3", "JavaScript"] },
  { number: "02", title: "Backend & Databases", detail: "Creating application logic, APIs and structured data systems.", items: ["Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "Prisma ORM"] },
  { number: "03", title: "Programming Languages", detail: "Languages used across software development and engineering coursework.", items: ["C", "C++", "Java", "Python"] },
  { number: "04", title: "Mobile & UI/UX Design", detail: "Cross-platform app development and interface design.", items: ["Flutter", "Figma"] },
  { number: "05", title: "Developer Tools & Deployment", detail: "Tools for version control, development workflow and deployment.", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

export default function ToolkitSection() {
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = useMemo(() => ["All", ...toolkitGroups.map((group) => group.title)], []);
  const toggleSkill = (skill) => {
    setSelectedSkills((current) => current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]);
  };

  return (
    <section className="skills section-wrap section-block" id="skills">
      <div className="section-heading">
        <div className="heading-meta"><span className="eyebrow">TOOLS & TECHNOLOGIES</span><span className="heading-index">03 / 06</span></div>
        <h2>A considered<br />toolkit.</h2>
        <p>Explore the technologies and tools I use. Select any skill to build your own shortlist.</p>
      </div>
      <div className="toolkit-selector">
        <div className="toolkit-selector-top">
          <div><span className="toolkit-selector-label">SELECT SKILLS</span><p>Choose one or more technologies</p></div>
          <span className="toolkit-selection-count">{selectedSkills.length} selected</span>
        </div>
        <div className="toolkit-filters" role="group" aria-label="Filter skills by category">
          {categories.map((category) => (
            <button type="button" key={category} className={`toolkit-filter ${activeCategory === category ? "is-active" : ""}`} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category === "All" ? "All skills" : category}</button>
          ))}
        </div>
      </div>
      <div className="toolkit-list">
        {toolkitGroups.filter((group) => activeCategory === "All" || activeCategory === group.title).map((group) => (
          <motion.article className="toolkit-group" key={group.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .45 }}>
            <span className="toolkit-number">{group.number}</span>
            <div className="toolkit-group-copy"><h3>{group.title}</h3><p>{group.detail}</p></div>
            <div className="toolkit-items">{group.items.map((item) => {
              const selected = selectedSkills.includes(item);
              return <button type="button" className={`toolkit-item ${selected ? "is-selected" : ""}`} key={item} aria-pressed={selected} onClick={() => toggleSkill(item)}>{selected && <Check size={12} strokeWidth={2.5} />}{item}</button>;
            })}</div>
          </motion.article>
        ))}
      </div>
      {selectedSkills.length > 0 && (
        <motion.div className="toolkit-selection" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <div className="toolkit-selection-heading"><span>Your selected skills</span><button type="button" onClick={() => setSelectedSkills([])}><X size={13} /> Clear selection</button></div>
          <div className="toolkit-selected-list">{selectedSkills.map((skill) => <span className="toolkit-selected-chip" key={skill}>{skill}<button type="button" aria-label={`Remove ${skill}`} onClick={() => toggleSkill(skill)}><X size={12} /></button></span>)}</div>
        </motion.div>
      )}
      <p className="skill-note"><Sparkles size={14} /> A growing toolkit, shaped by every project.</p>
    </section>
  );
}

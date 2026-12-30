import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import "./toolkit-archive.css";

const toolkitGroups = [
  { number: "01", title: "Frontend Development", detail: "Building responsive interfaces and bringing interactions to life.", items: ["HTML5", "CSS3", "JavaScript", "Framer Motion"] },
  { number: "02", title: "Backend & Databases", detail: "Developing application logic and working with structured and document data.", items: ["Node.js", "MongoDB", "MySQL", "PostgreSQL"] },
  { number: "03", title: "Programming Languages", detail: "Languages used across software development and engineering.", items: ["C++", "Java", "Python", "Dart"] },
  { number: "04", title: "Mobile Development", detail: "Building cross-platform mobile experiences.", items: ["Flutter"] },
  { number: "05", title: "UI/UX & Product Design", detail: "Designing thoughtful interfaces and exploring user-centred experiences.", items: ["Figma", "FigJam", "Wireframing", "UI Design", "UX Research"] },
  { number: "06", title: "AI & Machine Learning", detail: "Exploring intelligent applications and language-model-powered experiences.", items: ["Machine Learning", "Generative AI", "Prompt Engineering", "LLM Integration"] },
];

export default function ToolkitSection() {
  return (
    <section className="skills section-wrap section-block" id="skills">
      <div className="section-heading">
        <div className="heading-meta"><span className="eyebrow">TOOLS & TECHNOLOGIES</span><span className="heading-index">03 / 06</span></div>
        <h2>A considered<br />toolkit.</h2>
        <p>The technologies, languages and design disciplines I use to turn ideas into useful digital experiences.</p>
      </div>
      <div className="toolkit-list">
        {toolkitGroups.map((group) => (
          <motion.article className="toolkit-group" key={group.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .55, delay: Number(group.number) * .055 }}>
            <span className="toolkit-number">{group.number}</span>
            <div className="toolkit-group-copy"><h3>{group.title}</h3><p>{group.detail}</p></div>
            <div className="toolkit-items">{group.items.map((item) => <span className="toolkit-item" key={item}>{item}</span>)}</div>
          </motion.article>
        ))}
      </div>
      <p className="skill-note"><Sparkles size={14} /> A growing toolkit, shaped by every project.</p>
    </section>
  );
}

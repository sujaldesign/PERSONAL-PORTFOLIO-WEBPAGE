import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import "./toolkit-archive.css";

const toolkitGroups = [
  { title: "Frontend Development", detail: "Building responsive interfaces and bringing interactions to life.", items: ["HTML5", "CSS3", "JavaScript", "Framer Motion"] },
  { title: "Backend & Databases", detail: "Developing application logic and working with relational databases.", items: ["Node.js", "MySQL", "PostgreSQL"] },
  { title: "Programming Languages", detail: "Languages used across software development and engineering.", items: ["C++", "Java", "Python", "Dart"] },
  { title: "Mobile Development", detail: "Building cross-platform mobile experiences.", items: ["Flutter"] },
  { title: "UI/UX & Product Design", detail: "Designing thoughtful interfaces and exploring user-centred experiences.", items: ["Figma", "FigJam", "Wireframing", "UI Design", "UX Research"] },
  { title: "AI & Machine Learning", detail: "Exploring intelligent applications and language-model-powered experiences.", items: ["Machine Learning", "Generative AI", "Prompt Engineering", "LLM Integration"] },
];

export default function ToolkitSection() {
  return (
    <section className="skills section-wrap section-block" id="skills">
      <div className="section-heading">
        <div className="heading-meta"><span className="eyebrow">TOOLS & TECHNOLOGIES</span></div>
        <h2>A considered<br />toolkit.</h2>
        <p>The technologies, languages and design disciplines I use to turn ideas into useful digital experiences.</p>
      </div>
      <div className="toolkit-list">
        {toolkitGroups.map((group) => (
          <motion.article className="toolkit-group" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .55, delay: .08 }}>
            <div className="toolkit-group-copy"><h3>{group.title}</h3><p>{group.detail}</p></div>
            <div className="toolkit-items">{group.items.map((item) => <span className="toolkit-item" key={item}>{item}</span>)}</div>
          </motion.article>
        ))}
      </div>
      <p className="skill-note"><Sparkles size={14} /> A growing toolkit, shaped by every project.</p>
    </section>
  );
}

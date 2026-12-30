import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import "./toolkit-archive.css";

const toolkitGroups = [
  { number: "01", title: "Frontend Development", detail: "Building responsive, accessible and interactive web experiences.", items: ["HTML5", "CSS3", "JavaScript"] },
  { number: "02", title: "Backend & Databases", detail: "Creating application logic, APIs and structured data systems.", items: ["Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "Prisma ORM"] },
  { number: "03", title: "Programming Languages", detail: "Languages used across software development and engineering coursework.", items: ["C", "C++", "Java", "Python"] },
  { number: "04", title: "Mobile & UI/UX Design", detail: "Cross-platform app development and interface design.", items: ["Flutter", "Figma"] },
  { number: "05", title: "Developer Tools & Deployment", detail: "Tools for version control, development workflow and deployment.", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

export default function ToolkitSection() {
  return (
    <section className="skills section-wrap section-block" id="skills">
      <div className="section-heading">
        <div className="heading-meta"><span className="eyebrow">TOOLS & TECHNOLOGIES</span><span className="heading-index">03 / 06</span></div>
        <h2>A considered<br />toolkit.</h2>
        <p>The technologies and tools I use to turn ideas into useful digital experiences.</p>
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

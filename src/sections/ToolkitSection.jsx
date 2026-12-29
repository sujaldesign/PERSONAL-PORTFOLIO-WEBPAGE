import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import "./toolkit-archive.css";

export const toolkitGroups = [
  { number: "01", title: "Frontend & Frameworks", detail: "Building responsive, considered web interfaces.", items: ["HTML5", "CSS3", "JavaScript", "Next.js"] },
  { number: "02", title: "Backend & Data", detail: "Application logic, APIs and data foundations.", items: ["Node.js", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "Prisma ORM"] },
  { number: "03", title: "Programming Languages", detail: "Core languages used across coursework and development.", items: ["C", "C++", "Java", "Python", "Dart"] },
  { number: "04", title: "Mobile & Interface Design", detail: "Cross-platform development and shaping user experiences.", items: ["Flutter", "Figma", "FigJam", "UI Design", "Wireframing"] },
  { number: "05", title: "Workflow & Deployment", detail: "Tools for collaboration, development and shipping.", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

export default function ToolkitSection() {
  return (
    <section className="skills section-wrap section-block" id="skills">
          <SectionHeading eyebrow="TOOLS & TECHNOLOGIES" title={<>A considered<br />toolkit.</>} detail="The technologies and tools I use to turn ideas into useful digital experiences." index="03" />
          <div className="toolkit-list">
            {toolkitGroups.map((group) => (
              <motion.article className="toolkit-group" key={group.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .55, delay: Number(group.number) * .055 }}>
                <span className="toolkit-number">{group.number}</span>
                <div className="toolkit-group-copy">
                  <h3>{group.title}</h3>
                  <p>{group.detail}</p>
                </div>
                <div className="toolkit-items">
                  {group.items.map((item) => <span className="toolkit-item" key={item}>{item}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
          <p className="skill-note"><Sparkles size={14} /> A growing toolkit, shaped by every project.</p>
        </section>
  );
}

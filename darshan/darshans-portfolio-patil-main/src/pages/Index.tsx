import { motion } from "framer-motion";
import { Mail, Code, Palette, Globe, Gamepad2, MapPin, UtensilsCrossed, Video } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5 }
  }),
};

const skills = [
  { name: "HTML", level: 85 },
  { name: "CSS", level: 75 },
  { name: "C Programming", level: 70 },
  { name: "Python", level: 65 },
  { name: "JavaScript", level: 45 },
  { name: "Responsive Design", level: 70 },
];

const projects = [
  {
    title: "Portfolio Website",
    desc: "A personal website to showcase skills, projects, and achievements.",
    tech: ["HTML", "CSS"],
    features: ["Responsive layout", "Simple UI design", "Organized sections"],
  },
  {
    title: "C Programming Mini App",
    desc: "A console-based application using C programming language.",
    tech: ["C"],
    features: ["User input handling", "Logical calculations", "Structured design"],
  },
  {
    title: "UI Design Practice",
    desc: "Sample website layouts for modern UI design and responsive layouts.",
    tech: ["HTML", "CSS", "Figma"],
    features: ["Modern layouts", "Responsive grids", "Clean typography"],
  },
];

const interests = [
  { icon: Globe, label: "Web Design" },
  { icon: Gamepad2, label: "Cricket" },
  { icon: MapPin, label: "Travelling" },
  { icon: Video, label: "Comedy Videos" },
  { icon: UtensilsCrossed, label: "Food Explorer" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container flex items-center justify-between h-16">
          <span className="font-display font-bold text-lg text-gradient">DP</span>
          <div className="hidden md:flex gap-8 text-sm text-muted-foreground">
            {["About", "Skills", "Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.p variants={fadeUp} custom={0} className="text-primary font-display text-sm tracking-widest uppercase mb-4">
              Student Web Designer
            </motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              Hi, I'm{" "}
              <span className="text-gradient">Darshan Patil</span>
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Passionate about web design, creativity, and technology. Building clean and simple websites while learning modern web development.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-display font-semibold text-sm hover:opacity-90 transition-opacity glow">
                <Mail className="w-4 h-4" /> Get in Touch
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-display font-semibold text-sm hover:bg-secondary transition-colors">
                <Code className="w-4 h-4" /> View Projects
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp} custom={0}>
              <p className="text-primary font-display text-sm tracking-widest uppercase mb-3">About Me</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">A Creative Student Developer</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>I am a student learning web design and front-end development. I enjoy creating websites that are simple, modern, and user-friendly.</p>
                <p>My interest in technology started while exploring computers and creating small projects. I am currently improving my coding skills in <span className="text-foreground font-medium">HTML, CSS, C, Python, and basic JavaScript</span>.</p>
                <p>My goal is to become a skilled web developer and designer who can create useful and visually appealing websites.</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} custom={1}>
              <div className="card-gradient rounded-2xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-primary" /> Education
                </h3>
                <p className="text-foreground font-medium mb-2">Computer Engineering / Web Development</p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Programming fundamentals</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Website design</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Application development</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Problem solving & logical thinking</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 bg-secondary/30">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeUp} custom={0} className="text-primary font-display text-sm tracking-widest uppercase mb-3 text-center">Skills</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">What I Work With</motion.h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {skills.map((skill, i) => (
                <motion.div key={skill.name} variants={fadeUp} custom={i + 2} className="card-gradient rounded-xl p-5 border border-border">
                  <div className="flex justify-between mb-2">
                    <span className="font-display font-medium text-sm">{skill.name}</span>
                    <span className="text-primary text-sm font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeUp} custom={0} className="text-primary font-display text-sm tracking-widest uppercase mb-3 text-center">Projects</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Things I've Built</motion.h2>
            <div className="grid md:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <motion.div key={project.title} variants={fadeUp} custom={i + 2} className="card-gradient rounded-2xl p-6 border border-border hover:border-primary/30 transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Code className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">{t}</span>
                    ))}
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interests */}
      <section className="py-24 bg-secondary/30">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeUp} custom={0} className="text-primary font-display text-sm tracking-widest uppercase mb-3 text-center">Interests</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Beyond Coding</motion.h2>
            <div className="flex flex-wrap justify-center gap-4">
              {interests.map((item, i) => (
                <motion.div key={item.label} variants={fadeUp} custom={i + 2} className="card-gradient rounded-xl px-6 py-4 border border-border flex items-center gap-3 hover:border-primary/30 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                  <span className="font-display text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24">
        <div className="container max-w-xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p variants={fadeUp} custom={0} className="text-primary font-display text-sm tracking-widest uppercase mb-3">Contact</motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl md:text-4xl font-bold mb-4">Let's Connect</motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mb-8">
              Feel free to reach out for collaborations, projects, or just to say hello!
            </motion.p>
            <motion.a
              variants={fadeUp}
              custom={3}
              href="mailto:darshanpatil087@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold hover:opacity-90 transition-opacity glow"
            >
              <Mail className="w-5 h-5" />
              darshanpatil087@gmail.com
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2026 Darshan Patil. Built with passion & code.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

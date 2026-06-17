import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Linkedin,
  ExternalLink,
  Code2,
  Brain,
  BarChart3,
  Database,
  Sparkles,
  Phone,
  Github,
  Volume2,
} from "lucide-react";

const skills = [
  { name: "Python", icon: <Code2 /> },
  { name: "Core Java", icon: <Code2 /> },
  { name: "HTML", icon: <Code2 /> },
  { name: "CSS", icon: <Code2 /> },
  { name: "Data Analytics", icon: <BarChart3 /> },
  { name: "Generative AI", icon: <Sparkles /> },
  { name: "Machine Learning", icon: <Brain /> },
  { name: "SQL", icon: <Database /> },
  { name: "Power BI", icon: <BarChart3 /> },
];

const experience = [
  {
    role: "Data Analytics Intern",
    company: "Learn & Build",
    desc: "Worked on data cleaning, visualization, dashboard creation, business insights generation and analytics projects using Python, SQL and Power BI.",
    tech: ["Python", "SQL", "Power BI", "Data Analytics"],
  },
  {
    role: "AI Intern",
    company: "Launched Global",
    desc: "Worked on AI-powered solutions using Machine Learning and Generative AI, including automation, prompt engineering and intelligent applications.",
    tech: ["AI", "Machine Learning", "Generative AI", "Python"],
  },
];

const projects = [
  {
    title: "AI Fitness Trainer",
    image: "/fitness.png",
    desc: "Real-time exercise form analysis project using Machine Learning, Computer Vision and MediaPipe.",
    tech: ["Python", "ML", "Computer Vision", "MediaPipe"],
    link: "https://www.linkedin.com/posts/tarun-sharma-b47085369_machinelearning-computervision-mediapipe-ugcPost-7470449446569549824-XpV-/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFtQQCcBQFlwIWMWGC1Mbvp1IvO7tvw7HM8",
  },
  {
    title: "AI Travel Planner",
    image: "/travel.png",
    desc: "AI-powered travel itinerary generator using Gemini AI for personalized trip planning.",
    tech: ["Flask", "Gemini AI", "HTML", "CSS"],
    link: "https://ai-travel-planner-m0ju.onrender.com/",
  },
  {
    title: "E-Commerce Website",
    image: "/ecommerce.png",
    desc: "Modern responsive fashion e-commerce website with clean UI and product showcase.",
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    link: "https://clinquant-travesseiro-94b2d2.netlify.app/",
  },
  {
    title: "AI Resume Suite",
    image: "/resume.png",
    desc: "AI Resume Builder and Scanner with ATS score, skill matching and resume optimization.",
    tech: ["Python", "Streamlit", "AI", "NLP"],
    link: "https://ai-resume-builder-scanner-m3qeaj99hkqvuwclfgcccq.streamlit.app/",
  },
];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const introVideoRef = useRef(null);
  const audioRef = useRef(null);

  const enterPortfolio = async () => {
    const video = introVideoRef.current;
    const audio = audioRef.current;

    try {
      if (video) {
        video.currentTime = 0;
        video.muted = true;
        await video.play();
      }

      if (audio) {
        audio.currentTime = 0;
        audio.volume = 1;
        await audio.play();
      }
    } catch (error) {
      console.log("Media play error:", error);
    }

    setTimeout(() => {
      setShowIntro(false);
    }, 7000);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden">
      <audio ref={audioRef} src="/bgmusic.mp3" preload="auto" />
        
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 z-[999] bg-black flex items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 1 }}
          >
            <video
              ref={introVideoRef}
              src="/intro.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/45"></div>

            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9 }}
              className="relative z-10 text-center px-6"
            >
              <p className="text-cyan-300 font-semibold tracking-[0.35em] uppercase mb-5">
                Welcome to my portfolio
              </p>

              <h1 className="text-5xl md:text-8xl font-black leading-tight">
                Tarun Sharma
              </h1>

              <p className="mt-5 text-gray-200 text-lg md:text-2xl">
                AI & ML Engineer • Data Analytics • Generative AI
              </p>

              <button
                onClick={enterPortfolio}
                className="mt-10 inline-flex items-center gap-3 bg-cyan-400 text-black px-8 py-4 rounded-full font-black text-lg hover:bg-white transition"
              >
                <Volume2 size={24} />
                Enter Portfolio
              </button>

              <p className="mt-4 text-gray-300 text-sm">
                Click to enable sound and continue
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,#2563eb55,transparent_30%),radial-gradient(circle_at_80%_30%,#9333ea44,transparent_35%),radial-gradient(circle_at_50%_90%,#14b8a633,transparent_35%)]"></div>

      <nav className="relative z-10 flex justify-between items-center px-6 md:px-20 py-6">
        <h1 className="text-2xl font-black">
          Tarun<span className="text-cyan-400">.</span>
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#experience" className="hover:text-cyan-400">Experience</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>
      </nav>

      <section className="relative z-10 px-6 md:px-20 pt-14 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-cyan-400 font-semibold mb-4">Hello, I am</p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Tarun Sharma
          </h2>

          <h3 className="mt-5 text-2xl md:text-3xl text-gray-300">
            AI & ML Engineer
          </h3>

          <p className="mt-6 text-gray-400 text-lg max-w-xl">
            Focused on Data Analytics, Visualization, Machine Learning and
            Generative AI. Currently pursuing B.Tech AI & DS from Poornima University.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-10 max-w-lg">
            <div className="glass p-4 rounded-2xl text-center">
              <h3 className="text-2xl font-bold text-cyan-400">8+</h3>
              <p className="text-gray-400 text-sm">Projects</p>
            </div>

            <div className="glass p-4 rounded-2xl text-center">
              <h3 className="text-2xl font-bold text-cyan-400">2</h3>
              <p className="text-gray-400 text-sm">Internships</p>
            </div>

            <div className="glass p-4 rounded-2xl text-center">
              <h3 className="text-2xl font-bold text-cyan-400">9+</h3>
              <p className="text-gray-400 text-sm">Skills</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-[2rem] p-5 shadow-2xl"
        >
         <img
  src="/hero.png"
  alt="Tarun Sharma"
  className="rounded-[1.5rem] w-full object-cover"
/>
            
        </motion.div>
      </section>

      <section id="about" className="relative z-10 px-6 md:px-20 py-20">
        <h2 className="section-title">About Me</h2>

        <div className="glass mt-8 rounded-3xl p-8">
          <p className="text-gray-300 text-lg leading-relaxed">
            I am Tarun Sharma, an AI & ML Engineer focused on Data Analytics and
            Visualization. I enjoy building AI-powered applications, dashboards,
            automation tools and real-world projects.
          </p>

          <div className="mt-6 grid md:grid-cols-3 gap-5">
            <div className="mini-card">
              <h3>B.Tech AI & DS</h3>
              <p>Poornima University</p>
            </div>

            <div className="mini-card">
              <h3>Final Year</h3>
              <p>Engineering Student</p>
            </div>

            <div className="mini-card">
              <h3>Focus Area</h3>
              <p>AI, ML, Data Analytics</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="relative z-10 px-6 md:px-20 py-20">
        <h2 className="section-title">Experience</h2>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {experience.map((item) => (
            <motion.div
              whileHover={{ y: -8 }}
              key={item.company}
              className="glass rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-cyan-300">{item.role}</h3>
              <p className="text-lg text-white mt-2">{item.company}</p>
              <p className="text-gray-400 mt-4 leading-relaxed">{item.desc}</p>

              <div className="flex flex-wrap gap-2 mt-5">
                {item.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="skills" className="relative z-10 px-6 md:px-20 py-20">
        <h2 className="section-title">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-8">
          {skills.map((skill) => (
            <motion.div
              whileHover={{ y: -8, scale: 1.03 }}
              key={skill.name}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="mx-auto text-cyan-400 flex justify-center mb-3">
                {skill.icon}
              </div>

              <p className="font-semibold">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="relative z-10 px-6 md:px-20 py-20">
        <h2 className="section-title">Top Projects</h2>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {projects.map((project) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={project.title}
              className="glass rounded-3xl overflow-hidden"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-cyan-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-3">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-5 text-cyan-400 font-semibold"
                >
                  View Project <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <section id="certificates" className="relative z-10 px-6 md:px-20 py-20">
  <h2 className="section-title">Certificates</h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
    {[
      {
        title: "Google Data Analytics",
        image: "/google-cert.png",
        desc: "Google Professional Certification focused on data analytics, visualization and business insights.",
        tags: ["Google", "Analytics", "BI"],
      },
      {
        title: "Microsoft AI & ML",
        image: "/microsoft-cert.png",
        desc: "Artificial Intelligence and Machine Learning certification from Microsoft.",
        tags: ["Microsoft", "AI", "ML"],
      },
      {
        title: "Python for Everybody",
        image: "/michigan-cert.png",
        desc: "Python programming certification from the University of Michigan.",
        tags: ["Python", "Michigan", "Programming"],
      },
      {
        title: "Deloitte Data Analytics",
        image: "/deloitte-cert.png",
        desc: "Data Analytics Virtual Experience Program by Deloitte.",
        tags: ["Deloitte", "Analytics", "Visualization"],
      },
      {
        title: "Core Java",
        image: "/java-cert.png",
        desc: "Core Java certification covering OOPs and Java fundamentals.",
        tags: ["Java", "OOP", "Core Java"],
      },
    ].map((cert) => (
      <motion.div
        whileHover={{ y: -10 }}
        key={cert.title}
        className="glass rounded-3xl overflow-hidden"
      >
        <img
          src={cert.image}
          alt={cert.title}
          className="h-56 w-full object-cover"
        />

        <div className="p-6">
          <h3 className="text-2xl font-bold text-cyan-300">
            {cert.title}
          </h3>

          <p className="text-gray-400 mt-3">{cert.desc}</p>

          <div className="flex flex-wrap gap-2 mt-4">
            {cert.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    ))}
  </div>
</section>
      </section>

      <section id="contact" className="relative z-10 px-6 md:px-20 py-20">
        <h2 className="section-title">Contact</h2>

        <div className="glass mt-8 rounded-3xl p-8">
          <p className="text-gray-300 mb-6">
            Let’s connect and build something amazing with AI and data.
          </p>

          <div className="flex flex-col md:flex-row flex-wrap gap-5">
            <a href="mailto:sharad756853@gmail.com" className="contact-link">
              <Mail size={22} /> sharad756853@gmail.com
            </a>

            <a href="tel:+917568538830" className="contact-link">
              <Phone size={22} /> +91 7568538830
            </a>

            <a
              href="https://www.linkedin.com/in/tarun-sharma-b47085369"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <Linkedin size={22} /> LinkedIn
            </a>

            <a
              href="https://github.com/Traun9877"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <Github size={22} /> GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 text-center text-gray-500 py-8">
        © 2026 Tarun Sharma. All rights reserved.
      </footer>
    </div>
  );
}

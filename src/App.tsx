import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import { motion } from 'framer-motion';
import { Shield, Sun, Award } from 'lucide-react';

function App() {
  const projects = [
    {
      title: "Vehicle Cyber-Security",
      description: "Research on modern vehicle vulnerabilities, presenting 'Cybersecurity Challenges in Modern Vehicles' at Turinger 2025.",
      image: "https://images.unsplash.com/photo-1558444479-c8a51c9d8b55?auto=format&fit=crop&q=80&w=800",
      tags: ["CAN Bus", "Infotainment Security", "V2X"],
      github: "#"
    },
    {
      title: "Digital Forensics Tool",
      description: "Automated artifact extraction tool for Windows systems, focusing on registry and memory analysis.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      tags: ["Python", "Volatility", "Autopsy"],
      external: "#"
    }
  ];

  const skills = [
    { category: "Security", items: ["Network Security", "Vulnerability Assessment", "Penetration Testing", "Digital Forensics"] },
    { category: "Technical", items: ["Python", "C/C++", "Linux Admin", "Wireshark"] },
    { category: "General", items: ["Team Collaboration", "Critical Thinking", "Public Speaking", "Problem Solving"] }
  ];

  const services = [
    {
      title: "Cyber Security Analyst",
      description: "Monitoring, preventing, and stopping attacks on private data. Implementing firewalls and software systems to protect network infrastructures.",
      icon: <Shield size={32} />
    },
    {
      title: "Security Researcher",
      description: "Specializing in automotive security (CAN Bus, V2X) and exploring the latest vulnerabilities in 5G and IoT ecosystems.",
      icon: <Sun size={32} />
    },
    {
      title: "Forensics Specialist",
      description: "Digital artifact extraction and analysis for Windows systems, focusing on deep registry and memory forensics.",
      icon: <Award size={32} />
    }
  ];

  return (
    <div className="bg-bg-color min-h-screen">
      <Navbar />

      <Hero />

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Hey There! I'm <br /><span className="text-yellow-500">Jayanth</span>.</h2>
              <p className="text-secondary text-lg mb-6">
                I am an Engineering graduate from Manipal Institute of Technology Bengaluru, specializing in Digital Forensics and Cyber Security. Born and raised with an early exposure to diverse cultures, I've developed a strong ability to socialize and collaborate effectively in group settings.
              </p>
              <p className="text-secondary text-lg mb-6">
                Currently, I am an enthusiastic Cybersecurity Researcher and Analyst, always seeking to push the boundaries of what's possible in the digital safety domain.
              </p>
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div>
                  <h4 className="text-3xl font-bold mb-2">MIT-B</h4>
                  <p className="text-secondary text-sm">CLASS OF 2025</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold mb-2">Award</h4>
                  <p className="text-secondary text-sm">BEST INNOVATIVE POSTER</p>
                </div>
              </div>
            </motion.div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="aspect-square w-full max-w-md glass rounded-3xl overflow-hidden shadow-2xl shadow-yellow-500/10">
                <img
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
                  alt="Cybersecurity Lab"
                  className="w-full h-full object-cover grayscale opacity-60 hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </div>
          </div>
          {/* Achievements Section */}
          <section id="achievements" className="py-24 bg-black/50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Bugcrowd <span className="text-yellow-500">Achievements</span></h2>
                <p className="text-secondary text-lg">Recognized contributions to global security programs.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <motion.a
                  href="https://www.linkedin.com/in/sai-jayanth-066589242/"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center gap-6 group hover:border-yellow-500/30 transition-all"
                >
                  <div className="w-32 h-32 rounded-2xl bg-white/5 flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-yellow-500/50 transition-colors">
                    <div className="text-6xl text-yellow-500">🛡️</div>
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-white mb-2">P1 Warrior</h4>
                    <p className="text-sm font-bold text-yellow-500">Level 1</p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/sai-jayanth-066589242/"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center gap-6 group hover:border-yellow-500/30 transition-all"
                >
                  <div className="w-32 h-32 rounded-2xl bg-white/5 flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-yellow-500/50 transition-colors">
                    <div className="text-6xl text-zinc-300">⚙️</div>
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-white mb-2">Submission Shogun</h4>
                    <p className="text-sm font-bold text-zinc-400">Level 4</p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/sai-jayanth-066589242/"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center gap-6 group hover:border-yellow-500/30 transition-all"
                >
                  <div className="w-32 h-32 rounded-2xl bg-white/5 flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-yellow-500/50 transition-colors">
                    <div className="text-6xl text-orange-400">🐝</div>
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-white mb-2">Bounty Bee</h4>
                    <p className="text-sm font-bold text-orange-400">Level 3</p>
                  </div>
                </motion.a>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="py-24 bg-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">My <span className="text-yellow-500">Skills</span></h2>
                <p className="text-secondary text-lg">Specializing in security and digital forensics.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <h4 className="text-xl font-bold mb-6 text-yellow-500">{skill.category}</h4>
                    <ul className="space-y-3">
                      {skill.items.map(item => (
                        <li key={item} className="text-secondary flex items-center gap-3">
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full flex-shrink-0"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="py-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">What I <span className="text-yellow-500">Do</span></h2>
                <p className="text-secondary text-lg">Core services and areas of expertise.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    className="glass p-8 rounded-[2.5rem] border border-white/5 hover:border-yellow-500/30 transition-all duration-300 group"
                  >
                    <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-500 mb-6 group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h4 className="text-2xl font-bold mb-4 text-white group-hover:text-yellow-500 transition-colors">{service.title}</h4>
                    <p className="text-secondary leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="py-24 bg-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">Research & <span className="text-yellow-500">Works</span></h2>
                  <p className="text-secondary text-lg">Investigating modern security challenges.</p>
                </div>
                <button className="px-8 py-4 border border-yellow-500/30 glass rounded-full font-bold text-white hover:bg-yellow-500 hover:text-black transition-all">
                  View All Research
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {projects.map(project => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="py-24 text-center">
            <div className="max-w-5xl mx-auto px-6 lg:px-8 w-full">
              <div className="glass p-12 md:p-24 rounded-[3rem] relative overflow-hidden border border-white/5 max-w-full">
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 italic">Let's secure together.</h2>
                  <p className="text-secondary text-lg md:text-xl mb-12 max-w-xl mx-auto">
                    Interested in collaborating on cybersecurity research or projects?
                  </p>
                  <a
                    href="mailto:contact@jayanth.dev"
                    className="inline-block px-10 py-5 rounded-full bg-yellow-500 text-black text-lg md:text-xl font-bold hover:scale-105 transition-transform shadow-xl shadow-yellow-500/20"
                  >
                    contact@jayanth.dev
                  </a>
                </div>

                <div className="absolute -top-20 -left-20 w-80 h-80 bg-yellow-500/10 blur-[100px] rounded-full" />
                <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 blur-[100px] rounded-full" />
              </div>
            </div>
          </section>


          <footer className="py-10 text-center text-secondary border-t border-white/5 bg-black">
            <p>© 2026 Jayanth. Built with React & Vite. All Rights Reserved.</p>
          </footer>
        </div>
      </section>
    </div>
  )
}

export default App

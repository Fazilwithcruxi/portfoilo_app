import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Mail, Linkedin, Sun, Award } from 'lucide-react';

const roles = ["Engineer", "Cybersecurity Specialist", "Researcher"];

const Hero = () => {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative min-h-screen pt-24 pb-16 flex items-center bg-black overflow-hidden z-0">
            {/* Background embellishments */}
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none -z-10">
                <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-yellow-600/10 blur-[150px] rounded-full" />
                <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-neutral-800/50 blur-[150px] rounded-full" />
            </div>

            <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                {/* Top Badge positioned inline for robust layout */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-bold mb-12 lg:mb-16"
                >
                    <Sun size={20} className="text-yellow-500 animate-spin-slow" />
                    <span>Portfolio</span>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Left Side Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex flex-col justify-center order-2 lg:order-1"
                    >
                        <h2 className="text-xl md:text-3xl text-zinc-400 font-semibold mb-2">
                            Hello, I'm
                        </h2>
                        <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter text-white mb-4">
                            Jayanth <span className="text-yellow-500">S</span>
                        </h1>

                        <div className="h-12 md:h-16 overflow-hidden mb-8">
                            <AnimatePresence mode="wait">
                                <motion.h3
                                    key={roles[roleIndex]}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -20, opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="text-3xl md:text-5xl text-yellow-500 font-bold tracking-tight"
                                >
                                    {roles[roleIndex]}
                                </motion.h3>
                            </AnimatePresence>
                        </div>

                        <div className="space-y-8 max-w-2xl">
                            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed font-medium">
                                I am an Engineering graduate from <span className="text-white font-bold">Manipal Institute of Technology Bengaluru</span>.
                                Specializing in vehicle cybersecurity research and digital forensics.
                            </p>

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="inline-flex items-center gap-4 p-5 glass rounded-3xl border border-white/10 bg-white/5"
                            >
                                <div className="p-3 bg-yellow-500/10 rounded-2xl">
                                    <Award className="text-yellow-500" size={28} />
                                </div>
                                <div>
                                    <p className="text-xs text-yellow-500/80 uppercase tracking-widest font-bold mb-1">Achievement</p>
                                    <p className="text-base sm:text-lg font-bold text-white leading-tight">
                                        Best Innovative Poster Award<br />(Turinger 2025)
                                    </p>
                                </div>
                            </motion.div>

                            <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-10 py-4 bg-yellow-500 text-black font-bold rounded-full text-lg shadow-lg shadow-yellow-500/20 w-full sm:w-auto"
                                >
                                    See My Work
                                </motion.button>

                                {/* Social Icons inline */}
                                <div className="flex gap-4">
                                    <motion.a whileHover={{ y: -4, scale: 1.1 }} href="https://www.linkedin.com/in/sai-jayanth-066589242/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border-2 border-zinc-800 hover:border-yellow-500 text-zinc-400 hover:text-yellow-500 hover:bg-yellow-500/10 flex items-center justify-center transition-colors">
                                        <Linkedin size={24} />
                                    </motion.a>
                                    <motion.a whileHover={{ y: -4, scale: 1.1 }} href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border-2 border-zinc-800 hover:border-yellow-500 text-zinc-400 hover:text-yellow-500 hover:bg-yellow-500/10 flex items-center justify-center transition-colors">
                                        <Globe size={24} />
                                    </motion.a>
                                    <motion.a whileHover={{ y: -4, scale: 1.1 }} href="mailto:contact@jayanth.dev" className="w-14 h-14 rounded-full border-2 border-zinc-800 hover:border-yellow-500 text-zinc-400 hover:text-yellow-500 hover:bg-yellow-500/10 flex items-center justify-center transition-colors">
                                        <Mail size={24} />
                                    </motion.a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side Image Box */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "circOut", delay: 0.2 }}
                        className="flex justify-center lg:justify-end items-center order-1 lg:order-2 w-full"
                    >
                        <div className="hero-image-box w-[350px] md:w-[450px] max-w-full aspect-[4/5] md:aspect-square mx-auto lg:mx-0">
                            <img
                                src="/sai jayanth image.jpeg"
                                alt="Sai Jayanth"
                                className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-1000"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

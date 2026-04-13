import { motion } from 'framer-motion';

const HeroSection = () => {
    return (
        <section id="home" className="min-h-screen w-full flex items-center justify-center relative px-6 pt-20">
            <div className="container mx-auto max-w-4xl text-center z-10 relative">
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-neon-blue font-orbitron tracking-widest uppercase mb-4"
                >
                    Welcome to the Cosmos
                </motion.p>
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-5xl md:text-7xl font-bold font-orbitron mb-6"
                >
                    I'm <span className="text-gradient">Sakshi Joshi</span>
                </motion.h1>
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-xl md:text-3xl text-gray-400 mb-10"
                >
                    Innovator | Developer | Research Enthusiast
                </motion.h2>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <a href="#projects" className="px-8 py-3 rounded-full bg-neon-blue text-space-900 font-bold hover:shadow-[0_0_20px_rgba(0,229,255,0.6)] transition-shadow">
                        View Projects
                    </a>
                    <a href="#contact" className="px-8 py-3 rounded-full border border-cosmic-purple text-soft-white hover:bg-cosmic-purple/20 transition-all">
                        Contact Me
                    </a>
                </motion.div>
            </div>
            
            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
                <span className="text-xs uppercase tracking-widest text-gray-500 mb-2">Scroll</span>
                <div className="w-[1px] h-10 bg-gradient-to-b from-neon-blue to-transparent animate-pulse" />
            </motion.div>
        </section>
    );
};

export default HeroSection;

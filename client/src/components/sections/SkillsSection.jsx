import { motion } from 'framer-motion';

const SkillsSection = () => {
    const skills = [
        { name: "Frontend Core (React/Next)", level: 90 },
        { name: "Backend APIs (Node/Express)", level: 85 },
        { name: "Three.js & Animations", level: 75 },
        { name: "AI/ML Integration", level: 80 },
        { name: "Robotics/Embedded (C/C++)", level: 70 },
    ];

    return (
        <section id="skills" className="py-20 w-full z-10 relative bg-black/20">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">Tech Arsenal</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-galactic-pink mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-3xl mx-auto space-y-8">
                    {skills.map((skill, idx) => (
                        <div key={idx} className="relative">
                            <div className="flex justify-between mb-2">
                                <span className="font-orbitron tracking-wider text-sm">{skill.name}</span>
                                <span className="text-neon-blue font-bold">{skill.level}%</span>
                            </div>
                            <div className="w-full h-3 bg-space-900 rounded-full overflow-hidden border border-white/5">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, delay: idx * 0.1, ease: "easeOut" }}
                                    className="h-full bg-gradient-to-r from-neon-blue to-galactic-pink rounded-full relative"
                                >
                                    <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/30 blur" />
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;

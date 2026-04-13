import { motion } from 'framer-motion';

const ExperienceSection = () => {
    const experiences = [
        {
            year: "2023 - Present",
            title: "Lead AI Researcher",
            organization: "TechNova Labs",
            description: "Leading a team exploring autonomous robotic behaviors in dynamic environments."
        },
        {
            year: "2022 - 2023",
            title: "Embedded Systems Intern",
            organization: "RoboSys Inc.",
            description: "Developed C/C++ firmware for sensory arrays on planetary rover prototypes."
        },
        {
            year: "2021",
            title: "Winner - Hack to the Future",
            organization: "Global Hackathon",
            description: "Created an award-winning IoT smart surveillance system in 48 hours."
        }
    ];

    return (
        <section id="experience" className="py-20 w-full z-10 relative bg-space-900/50">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">Journey Logs</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-galactic-pink mx-auto rounded-full" />
                </motion.div>

                <div className="relative border-l-2 border-cosmic-purple/30 ml-3 md:ml-6 space-y-12">
                    {experiences.map((exp, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="relative pl-8 md:pl-10"
                        >
                            {/* Orbiting Satellite Marker */}
                            <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-space-900 border-2 border-neon-blue flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-galactic-pink animate-pulse" />
                            </div>
                            
                            <div className="glassmorphism p-6 rounded-xl hover:bg-white/10 transition-colors">
                                <span className="text-neon-blue font-orbitron text-sm mb-2 block">{exp.year}</span>
                                <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                                <h4 className="text-cosmic-purple font-medium mb-3">{exp.organization}</h4>
                                <p className="text-gray-400">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;

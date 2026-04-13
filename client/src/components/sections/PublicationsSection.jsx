import { motion } from 'framer-motion';
import { FaFileAlt, FaDownload } from 'react-icons/fa';

const PublicationsSection = () => {
    const publications = [
        {
            title: "Navigating Unstructured Terrains via Deep Reinforcement Learning",
            date: "Oct 2023",
            summary: "A novel approach to using DRL for rovers navigating extremely uneven surfaces.",
            link: "#"
        },
        {
            title: "Low Latency IoT Protocols for Drone Swarms",
            date: "Mar 2022",
            summary: "Analyzing communication protocols tailored for swarming autonomous systems.",
            link: "#"
        }
    ];

    return (
        <section id="publications" className="py-20 w-full z-10 relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">Research Archives</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-galactic-pink mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {publications.map((pub, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="glassmorphism p-8 rounded-2xl border border-white/5 hover:border-galactic-pink/50 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-galactic-pink/10 rounded-full flex items-center justify-center text-galactic-pink mb-6 group-hover:scale-110 transition-transform">
                                <FaFileAlt className="text-xl" />
                            </div>
                            <span className="text-gray-500 text-sm font-orbitron">{pub.date}</span>
                            <h3 className="text-xl font-bold text-white mt-2 mb-3">{pub.title}</h3>
                            <p className="text-gray-400 mb-6">{pub.summary}</p>
                            
                            <a href={pub.link} className="inline-flex items-center gap-2 text-neon-blue hover:text-white transition-colors text-sm font-orbitron uppercase tracking-wider">
                                Read Paper <FaDownload />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PublicationsSection;

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectsSection = () => {
    // In a real app, this would be fetched from Supabase /api/projects
    const [projects, setProjects] = useState([
        {
            id: 1,
            title: "Rakshak Rover",
            description: "A smart surveillance rover designed for security and monitoring with live video streaming and radar sensing.",
            tech_stack: ["Arduino", "IoT", "Embedded Systems", "React"],
            github_url: "#",
            demo_url: "#",
            image_url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "Cosmic AI Assistant",
            description: "An AI powered chatbot with a responsive, futuristic user interface tailored for celestial queries.",
            tech_stack: ["Next.js", "OpenAI API", "TailwindCSS"],
            github_url: "#",
            demo_url: "#",
            image_url: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop"
        }
    ]);

    return (
        <section id="projects" className="py-20 w-full z-10 relative bg-black/20">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">Project Constellations</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-galactic-pink mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div 
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="glassmorphism rounded-2xl overflow-hidden group glow-box"
                        >
                            <div className="relative h-60 overflow-hidden">
                                <div className="absolute inset-0 bg-space-900/40 group-hover:bg-transparent transition-colors z-10" />
                                <img 
                                    src={project.image_url} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            
                            <div className="p-6 relative">
                                <h3 className="text-2xl font-orbitron text-neon-blue mb-3">{project.title}</h3>
                                <p className="text-gray-400 mb-6 text-sm leading-relaxed min-h-[60px]">
                                    {project.description}
                                </p>
                                
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech_stack.map((tech, i) => (
                                        <span key={i} className="text-xs px-3 py-1 rounded-full bg-cosmic-purple/20 text-cosmic-purple border border-cosmic-purple/30">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                
                                <div className="flex space-x-4 border-t border-white/10 pt-4 mt-auto">
                                    <a href={project.github_url} className="text-gray-300 hover:text-white flex items-center gap-2 text-sm transition-colors">
                                        <FaGithub /> Code
                                    </a>
                                    <a href={project.demo_url} className="text-neon-blue hover:text-white flex items-center gap-2 text-sm transition-colors ml-auto">
                                        Live Demo <FaExternalLinkAlt size={12} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;

import { motion } from 'framer-motion';

const AboutSection = () => {
    return (
        <section id="about" className="py-20 w-full min-h-screen flex items-center z-10 relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">About Mission Control</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-galactic-pink mx-auto rounded-full" />
                </motion.div>
                
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glassmorphism p-8 rounded-2xl relative overflow-hidden glow-box"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 rounded-full blur-3xl" />
                        <h3 className="text-2xl font-orbitron text-neon-blue mb-4">Who Am I?</h3>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Greetings! I am Sakshi Joshi, a passionate tech enthusiast exploring the vast universe of Computer Science. 
                            My mission is to build innovative solutions bridging web development, artificial intelligence, and robotics.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            With a strong foundation in modern web frameworks and a curious mind for AI algorithms, 
                            I thrive on creating digital experiences that are both functionally robust and visually mesmerizing.
                        </p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-orbitron text-galactic-pink mb-6">Current Coordinates</h3>
                        <ul className="space-y-4">
                            {[
                                "🚀 Focused on Full-Stack Web Development",
                                "🧠 Researching Artificial Intelligence Contexts",
                                "🤖 Tinkering with Embedded Systems & Robotics",
                                "🌟 Community Builder & Hackathon Enthusiast"
                            ].map((item, index) => (
                                <li key={index} className="flex items-center space-x-3 glassmorphism p-4 rounded-xl">
                                    <span className="text-lg">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;

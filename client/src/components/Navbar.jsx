import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glassmorphism py-4' : 'bg-transparent py-6'}`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="#home" className="text-2xl font-orbitron font-bold text-gradient">SJ.</a>
                
                <div className="hidden md:flex space-x-8 text-sm font-medium">
                    <a href="#about" className="hover:text-neon-blue transition-colors">About</a>
                    <a href="#skills" className="hover:text-neon-blue transition-colors">Skills</a>
                    <a href="#projects" className="hover:text-neon-blue transition-colors">Projects</a>
                    <a href="#publications" className="hover:text-neon-blue transition-colors">Publications</a>
                    <a href="#contact" className="hover:text-neon-blue transition-colors">Contact</a>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;

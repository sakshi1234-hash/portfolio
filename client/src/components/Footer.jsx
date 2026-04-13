import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="w-full relative py-10 mt-20 border-t border-white/10 z-10 glassmorphism">
            <div className="container mx-auto px-6 flex flex-col items-center justify-center">
                <h2 className="text-xl font-orbitron font-bold text-gradient mb-6">Sakshi Joshi</h2>
                
                <div className="flex space-x-6 mb-8">
                    <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors text-2xl group">
                        <FaGithub className="group-hover:drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors text-2xl group">
                        <FaLinkedin className="group-hover:drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]" />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors text-2xl group">
                        <FaEnvelope className="group-hover:drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]" />
                    </a>
                </div>
                
                <p className="text-sm text-gray-500 text-center">
                    &copy; {new Date().getFullYear()} Sakshi Joshi. Designed & Built in the Cosmos.
                </p>
            </div>
        </footer>
    );
};

export default Footer;

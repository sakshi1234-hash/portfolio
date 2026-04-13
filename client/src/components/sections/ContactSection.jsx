import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';

const ContactSection = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            const res = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.success) {
                setStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-20 w-full z-10 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">Establish Connection</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-galactic-pink mx-auto rounded-full" />
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glassmorphism p-8 md:p-12 rounded-3xl glow-box relative overflow-hidden"
                >
                    {/* Decorative element */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-galactic-pink/20 rounded-full blur-3xl" />
                    
                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 font-orbitron uppercase tracking-wider">Name</label>
                                <input 
                                    required
                                    type="text" 
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full bg-space-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                                    placeholder="Jane Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 font-orbitron uppercase tracking-wider">Email Coordinates</label>
                                <input 
                                    required
                                    type="email" 
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full bg-space-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                                    placeholder="jane@cosmos.com"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 font-orbitron uppercase tracking-wider">Subject Directive</label>
                            <input 
                                type="text" 
                                value={formData.subject}
                                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                className="w-full bg-space-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                                placeholder="Collaboration Request"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 font-orbitron uppercase tracking-wider">Transmission</label>
                            <textarea 
                                required
                                rows="5"
                                value={formData.message}
                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                                className="w-full bg-space-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all resize-none"
                                placeholder="Enter your message here..."
                            ></textarea>
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={status === 'sending'}
                            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-neon-blue to-cosmic-purple text-white font-orbitron py-4 rounded-xl hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all font-bold uppercase tracking-widest disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {status === 'sending' ? 'Transmitting...' : 'Send Transmission'} <FaPaperPlane />
                        </button>

                        {status === 'success' && <p className="text-green-400 text-center mt-4">Transmission successfully received!</p>}
                        {status === 'error' && <p className="text-red-400 text-center mt-4">Failed to send transmission. The comms array might be down.</p>}
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;

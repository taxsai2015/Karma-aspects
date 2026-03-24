/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  Sun, 
  Moon, 
  Zap, 
  Compass, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight,
  Star,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Instagram
} from "lucide-react";
import { useState, useEffect } from "react";

const GOLD = "#D4AF37";
const SATURN = "#00BFFF";
const MARS = "#E0115F";
const MERCURY = "#50C878";
const MOON = "#C0C0C0";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)] overflow-hidden border border-gold/30">
              <img 
                src="https://ais-pre-at2zmfy3o7kfnoxriizzyo-762053699233.asia-southeast1.run.app/input_file_0.png" 
                alt="Karma Aspects Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-cinzel text-xl font-bold tracking-widest text-gold">KARMA ASPECTS</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">Home</a>
            <a href="#about" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">About</a>
            <a href="#services" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">Services</a>
            <a href="#pricing" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">Pricing</a>
            <a href="tel:9100129406" className="px-6 py-2 border border-gold text-gold rounded-full text-sm uppercase tracking-widest hover:bg-gold hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(212,175,55,0.2)]">
              Call Ramya
            </a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gold">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-20 left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col gap-6"
          >
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-lg font-cinzel text-gold">Home</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-cinzel text-gold">About</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-cinzel text-gold">Services</a>
            <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-lg font-cinzel text-gold">Pricing</a>
            <a href="tel:9100129406" className="w-full py-3 bg-gold text-black text-center font-bold rounded-lg">Call Ramya</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
        <motion.div 
          style={{ opacity, scale }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="relative w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full border border-gold/20 flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gold/10 via-transparent to-gold/10 blur-3xl" />
            <Sun className="w-24 h-24 md:w-32 md:h-32 text-gold opacity-30" />
            
            {/* Orbiting elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-saturn shadow-[0_0_15px_#00BFFF]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-mars shadow-[0_0_15px_#E0115F]" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-mercury shadow-[0_0_15px_#50C878]" />
          </motion.div>
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none"
          >
            KARMA <span className="text-white">ASPECTS</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl font-light text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            "Life is not random — it is a reflection of your past actions, guided by cosmic intelligence."
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <button className="px-10 py-4 bg-gold text-black font-bold rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              KNOW YOUR CHART
            </button>
            <button className="px-10 py-4 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
              CONSULT SRIVATHSAV
            </button>
          </motion.div>
        </div>

        {/* 3-Step Journey */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6 w-full">
          {[
            { step: "01", title: "Know Your Chart", desc: "Input your birth details to unlock your cosmic blueprint.", icon: Compass },
            { step: "02", title: "Understand Your Karma", desc: "Consult with Srivathsav to decode planetary influences.", icon: Sparkles },
            { step: "03", title: "Transform Your Life", desc: "Apply practical remedies to align with your purpose.", icon: Zap },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors group"
            >
              <div className="flex items-center justify-between mb-6">
                <item.icon className="w-8 h-8 text-gold group-hover:scale-110 transition-transform" />
                <span className="font-cinzel text-white/20 text-4xl font-bold">{item.step}</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-white/60 font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-gold/30 relative bg-black">
              <video 
                src="https://ais-pre-at2zmfy3o7kfnoxriizzyo-762053699233.asia-southeast1.run.app/input_file_0.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute inset-0 bg-saturn/10 mix-blend-overlay pointer-events-none" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-mars/20 blur-[100px] rounded-full" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-saturn/20 blur-[100px] rounded-full" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">THE SOUL OF THE <span className="text-white">BRAND</span></h2>
            <div className="space-y-6 text-lg font-light text-white/80 leading-relaxed">
              <p>
                Karma Aspects was born from a deep realization: that our lives are not a series of random events, but a beautifully complex tapestry woven from our past actions and cosmic alignments.
              </p>
              <p className="text-gold font-cinzel italic text-xl">
                "To empower individuals to make better choices and align with their true purpose."
              </p>
              <p>
                Led by Srivathsav Kesanapally, we merge ancient Vedic wisdom with a modern, analytical approach to help you navigate the Radiant Void of existence. We don't just predict the future; we help you create it.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-4 p-6 rounded-xl bg-white/5 border border-white/10">
              <ShieldCheck className="w-10 h-10 text-gold" />
              <div>
                <h4 className="font-bold text-gold">Karmic Blueprint</h4>
                <p className="text-sm text-white/60">Your unique cosmic signature, decoded.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-4">OUR <span className="text-white">EXPERTISE</span></h2>
            <p className="text-white/60 max-w-2xl mx-auto">Navigating the celestial influences that shape your destiny.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { title: "Karmic Influences", desc: "Understand the hidden patterns from your past that dictate your present challenges.", color: GOLD },
              { title: "Planetary Alignments", desc: "A detailed map of where the stars stood at the moment of your first breath.", color: MARS },
              { title: "Life Challenges", desc: "Practical strategies to overcome obstacles and turn them into growth opportunities.", color: MERCURY },
            ].map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-3xl bg-black border border-white/10 relative group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl group-hover:bg-gold/10 transition-colors" />
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/60 font-light leading-relaxed">{service.desc}</p>
                <ArrowRight className="mt-8 text-gold group-hover:translate-x-2 transition-transform" />
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Gochara */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-12 rounded-3xl bg-black border border-saturn/30 relative overflow-hidden group"
            >
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-saturn/20 blur-[100px] group-hover:bg-saturn/30 transition-colors" />
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-saturn/20 flex items-center justify-center shadow-[0_0_20px_rgba(0,191,255,0.3)]">
                  <Star className="text-saturn w-8 h-8" />
                </div>
                <h3 className="text-3xl font-cinzel text-saturn">GOCHARA (TRANSITS)</h3>
              </div>
              <p className="text-xl font-light text-white/80 mb-6">"Real-time guidance, not confusion."</p>
              <p className="text-white/60 leading-relaxed">
                The planets are always in motion. Our transit analysis provides you with a dynamic roadmap of current celestial movements and how they specifically impact your natal chart.
              </p>
            </motion.div>

            {/* Remedies */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-12 rounded-3xl bg-black border border-moon/30 relative overflow-hidden group"
            >
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-moon/10 blur-[100px] group-hover:bg-moon/20 transition-colors" />
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-moon/20 flex items-center justify-center shadow-[0_0_20px_rgba(192,192,192,0.3)]">
                  <Moon className="text-moon w-8 h-8" />
                </div>
                <h3 className="text-3xl font-cinzel text-moon">REMEDIES</h3>
              </div>
              <p className="text-xl font-light text-white/80 mb-6">"Simple, effective, and practical solutions."</p>
              <p className="text-white/60 leading-relaxed">
                Knowledge without action is incomplete. We provide actionable, modern remedies that fit into your daily life, designed to balance planetary energies and smooth your path.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-4">INVESTMENT IN <span className="text-white">YOURSELF</span></h2>
            <p className="text-white/60">Choose the depth of your cosmic exploration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Basic Chart", price: "999", color: MOON, theme: "Silver/Moon", features: ["Birth Chart Analysis", "Core Planetary Positions", "Basic Life Trends", "Email Report"] },
              { title: "Advanced Details", price: "1499", color: MARS, theme: "Amber/Mars", features: ["All Basic Features", "Dasha Analysis", "Career & Health Focus", "15-min Consultation"] },
              { title: "Advanced + Remedies", price: "1999", color: GOLD, theme: "Gold/Jupiter", features: ["All Advanced Features", "Custom Remedies", "Gochara Analysis", "45-min Deep Dive", "Priority Support"] },
            ].map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-3xl bg-white/5 border border-white/10 flex flex-col hover:border-gold/50 transition-all duration-500 relative group"
              >
                {i === 2 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-cinzel mb-2" style={{ color: plan.color }}>{plan.title}</h3>
                <p className="text-xs text-white/40 uppercase tracking-widest mb-6">{plan.theme} Theme</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-bold">₹{plan.price}</span>
                  <span className="text-white/40 text-sm">/ session</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-white/70">
                      <ChevronRight className="w-4 h-4" style={{ color: plan.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button 
                  className="w-full py-4 rounded-xl font-bold transition-all duration-300"
                  style={{ 
                    backgroundColor: i === 2 ? GOLD : 'transparent',
                    color: i === 2 ? 'black' : plan.color,
                    border: i === 2 ? 'none' : `1px solid ${plan.color}`
                  }}
                >
                  BOOK NOW
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-mercury/5 blur-[150px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white/5 border border-white/10 rounded-[40px] p-12 md:p-20 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-mercury/20 flex items-center justify-center shadow-[0_0_20px_rgba(80,200,120,0.3)]">
                    <Phone className="text-mercury w-6 h-6" />
                  </div>
                  <span className="text-mercury font-cinzel tracking-widest uppercase">Mercury: The Messenger</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-black mb-8">READY TO <span className="text-white">BEGIN?</span></h2>
                <p className="text-xl font-light text-white/70 mb-12 leading-relaxed">
                  Connect with Ramya to schedule your session and start your journey through the Radiant Void.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <a 
                    href="https://wa.me/919100129406" 
                    className="flex items-center justify-center gap-3 px-10 py-5 bg-mercury text-black font-bold rounded-2xl hover:scale-105 transition-transform"
                  >
                    <MessageCircle className="w-6 h-6" />
                    WHATSAPP RAMYA
                  </a>
                  <a 
                    href="tel:9100129406" 
                    className="flex items-center justify-center gap-3 px-10 py-5 border border-white/20 rounded-2xl hover:bg-white/10 transition-colors"
                  >
                    <Phone className="w-6 h-6" />
                    CALL NOW
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-full border-2 border-dashed border-mercury/30 animate-spin-slow p-12">
                  <div className="w-full h-full rounded-full bg-mercury/10 flex items-center justify-center relative">
                    <div className="text-center">
                      <p className="font-cinzel text-mercury text-2xl mb-2">RAMYA</p>
                      <p className="text-white/40 text-sm tracking-[0.3em]">COORDINATOR</p>
                      <p className="mt-4 text-xl font-bold text-white">9100129406</p>
                    </div>
                  </div>
                </div>
                {/* Floating particles */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-0 right-0 w-4 h-4 bg-mercury rounded-full shadow-[0_0_15px_#50C878]" 
                />
                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute bottom-10 left-0 w-3 h-3 bg-saturn rounded-full shadow-[0_0_15px_#00BFFF]" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-top border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.2)] overflow-hidden border border-gold/20">
              <img 
                src="https://ais-pre-at2zmfy3o7kfnoxriizzyo-762053699233.asia-southeast1.run.app/input_file_0.png" 
                alt="Karma Aspects Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-cinzel text-lg font-bold tracking-widest text-gold">KARMA ASPECTS</span>
          </div>
          
          <div className="flex items-center gap-8 text-white/40 text-sm uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a 
              href="https://www.instagram.com/karmaaspects?igsh=MXBycWtybmwwZTJ3cQ==" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
          </div>

          <p className="text-white/20 text-xs">
            © 2026 KARMA ASPECTS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}

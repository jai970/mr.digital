/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { PhoneCall, MessageSquare, Monitor, Share2, ChevronRight, CheckCircle2, Scissors } from "lucide-react";

const SERVICES = [
  {
    title: "IVR Calls",
    description: "Automated voice response systems to streamline your customer interactions.",
    icon: <PhoneCall className="w-8 h-8" />,
    image: "https://picsum.photos/seed/callcenter/400/400",
  },
  {
    title: "Bulk Messages",
    description: "Reach thousands of customers instantly with our high-delivery SMS platform.",
    icon: <MessageSquare className="w-8 h-8" />,
    image: "https://picsum.photos/seed/smartphone/400/400",
  },
  {
    title: "Web Designing",
    description: "Custom, responsive websites built to convert visitors into loyal customers.",
    icon: <Monitor className="w-8 h-8" />,
    image: "https://picsum.photos/seed/workspace/400/400",
  },
  {
    title: "Meta Ads",
    description: "Targeted Facebook and Instagram campaigns that drive real ROI.",
    icon: <Share2 className="w-8 h-8" />,
    image: "https://picsum.photos/seed/marketing/400/400",
  },
  {
    title: "Editing Service",
    description: "Professional video and image editing to make your brand stand out.",
    icon: <Scissors className="w-8 h-8" />,
    image: "https://picsum.photos/seed/editing/400/400",
  },
];

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const heroImageVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -5 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 3,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-black tracking-tighter text-2xl flex items-center gap-2">
            <span className="bg-blue-600 text-white px-2 py-1 rounded">MR.</span>
            <span>DIGITAL</span>
          </div>
          <div className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest text-slate-500">
            <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
          <button className="bg-slate-900 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-100">
            START PROJECT
          </button>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero / Founder Section */}
          <section className="mb-40">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div 
                variants={heroContainerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.h1 
                  variants={heroItemVariants}
                  className="text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
                >
                  WE SCALE <br />
                  <span className="text-blue-600">YOUR BUSINESS.</span>
                </motion.h1>
                <motion.p 
                  variants={heroItemVariants}
                  className="text-xl text-slate-500 leading-relaxed mb-10 max-w-lg font-medium"
                >
                  MR. Digital Marketing is your ultimate partner for automated communication and high-impact digital presence.
                </motion.p>
                <motion.div variants={heroItemVariants} className="space-y-4 mb-10">
                  {["100% Delivery Rate", "24/7 Support", "Data-Driven Results"].map((item) => (
                    <div key={item} className="flex items-center gap-3 font-bold text-slate-700">
                      <CheckCircle2 className="text-blue-600" size={20} />
                      {item}
                    </div>
                  ))}
                </motion.div>
                <motion.button 
                  variants={heroItemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200"
                >
                  GET A FREE QUOTE <ChevronRight size={24} />
                </motion.button>
              </motion.div>

              <motion.div 
                variants={heroImageVariants}
                initial="hidden"
                animate="visible"
                className="relative"
              >
                <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl transition-transform duration-700">
                  <img 
                    src="https://picsum.photos/seed/agency/800/800" 
                    alt="Founder"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                  className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-center p-4 shadow-2xl animate-bounce"
                >
                  #1 DIGITAL AGENCY
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-20"
            >
              <h2 className="text-5xl font-black tracking-tighter mb-4">OUR CORE SERVICES</h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest">Everything you need to dominate the market</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="group bg-slate-50 p-8 rounded-[3rem] hover:bg-blue-600 hover:text-white transition-all duration-500 cursor-pointer"
                >
                  <motion.div 
                    variants={childVariants}
                    className="w-20 h-20 rounded-full overflow-hidden mb-8 border-4 border-white shadow-xl relative z-10"
                  >
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                  <motion.div 
                    variants={childVariants}
                    className="mb-6 text-blue-600 group-hover:text-white transition-colors"
                  >
                    {service.icon}
                  </motion.div>
                  <motion.h3 
                    variants={childVariants}
                    className="text-2xl font-black tracking-tight mb-4"
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p 
                    variants={childVariants}
                    className="text-slate-500 group-hover:text-blue-50 leading-relaxed font-medium"
                  >
                    {service.description}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 mb-20">
            {/* Contact Info & Branding */}
            <div>
              <div className="font-black tracking-tighter text-4xl mb-8">
                <span className="text-blue-500">MR.</span> DIGITAL
              </div>
              <p className="text-slate-400 leading-relaxed font-medium text-lg mb-12 max-w-md">
                Empowering businesses with cutting-edge digital marketing solutions. From IVR to Meta Ads, we cover it all.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-12">
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-blue-500 mb-6">SERVICES</h4>
                  <ul className="space-y-4 text-slate-300 font-bold">
                    <li>IVR Solutions</li>
                    <li>Bulk Messaging</li>
                    <li>Web Development</li>
                    <li>Meta Advertising</li>
                    <li>Editing Services</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-blue-500 mb-6">CONNECT</h4>
                  <div className="space-y-4 text-slate-300 font-bold">
                    <p className="hover:text-blue-500 transition-colors cursor-pointer">hello@mrdigital.com</p>
                    <p className="hover:text-blue-500 transition-colors cursor-pointer">+1 (555) DIGITAL</p>
                    <div className="flex gap-4 pt-4">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                        <Share2 size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 p-10 rounded-[3rem] border border-slate-700/50"
            >
              <h3 className="text-3xl font-black tracking-tighter mb-8">SEND US A MESSAGE</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-600 transition-colors font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-600 transition-colors font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-600 transition-colors font-medium resize-none"
                  ></textarea>
                </div>
                <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98]">
                  SEND MESSAGE
                </button>
              </form>
            </motion.div>
          </div>

          <div className="pt-12 border-t border-slate-800 text-center text-slate-500 font-bold text-sm">
            © 2026 MR. DIGITAL MARKETING. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}

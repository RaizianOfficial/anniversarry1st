import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Heart, Phone, Frown, Star, Calendar, Music, Gift, Sparkles, Smile, Home, Sun } from 'lucide-react';
import BackgroundParticles from './components/BackgroundParticles';
import CoupleArt from './components/CoupleArt';
import favSong from './assets/favSong.mp3'; // <-- Replace with your local audio file"; 

// Types
interface TimelineEvent {
  day: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const milestones: TimelineEvent[] = [
  { day: "Day 1", title: "The Beginning", desc: "The day you entered my world.", icon: <Sparkles className="text-yellow-500" /> },
  { day: "First Calls", title: "Awkward & Soft", desc: "Starting of everything...", icon: <Phone className="text-blue-400" /> },
  { day: "Cute Fights", title: "Ups & Downs", desc: "Thoda gussa, thoda manana... but always together.", icon: <Frown className="text-rose-400" /> },
  { day: "Best Moment", title: "My Safe Place", desc: "Your smile — my safest place.", icon: <Star className="text-amber-400" /> },
  { day: "Today", title: "One Year Later", desc: "You're still my favorite human.", icon: <Calendar className="text-pink-500" /> },
];

const feelings = [
  "Your first smile", "Our first inside joke", "Feeling attached", "Your cute gussa",
  "You caring for me", "Missing you hits different", "Our bond getting stronger", "Understanding each other",
  "Hard days, stronger love", "Your eyes, my peace", "You feeling like home", "One full year of US 💛"
];

const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed interaction required", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-rose-50 text-gray-800 font-sans selection:bg-rose-200">
      <BackgroundParticles />


<audio 
  ref={audioRef} 
  loop 
  src={favSong}     // <-- Replaced with your local audio file
/>

{/* Floating Music Button */}
<button 
  onClick={toggleMusic}
  className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-pink-200 hover:scale-110 transition-transform text-pink-500"
>
  {isPlaying ? <span className="animate-spin text-xl">🎵</span> : <Music />}
</button>


      {/* HERO SECTION */}
      <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-amber-50">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="text-center z-10 px-6"
        >
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} 
            transition={{ duration: 3, repeat: Infinity }}
            className="text-6xl text-pink-500 mb-6 flex justify-center"
          >
            💛
          </motion.div>
          <h1 className="font-handwriting text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500 mb-4 drop-shadow-sm p-4">
            Happy One Year,<br/>My Shrutu
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-light mt-4 mb-12">
            365 days of love, care, fights, growth… and you.
          </p>
          
          <button 
            onClick={() => scrollToSection('timeline')}
            className="px-8 py-4 bg-white/80 backdrop-blur-md border-2 border-pink-200 rounded-full text-pink-600 text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-pulse"
          >
            Tap to Continue
          </button>
        </motion.div>
      </section>

      {/* TIMELINE SECTION */}
      <section id="timeline" className="py-20 px-6 max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl font-handwriting text-center text-rose-600 mb-16">Our Journey</h2>
        <div className="relative border-l-4 border-pink-200 ml-6 md:ml-1/2 space-y-12">
          {milestones.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Dot on timeline */}
              <div className="absolute -left-[11px] top-0 bg-white border-4 border-pink-400 w-6 h-6 rounded-full shadow-md z-20"></div>
              
              <div className={`md:flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center justify-between`}>
                <div className="hidden md:block w-5/12"></div> {/* Spacer */}
                
                <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-pink-100 w-full md:w-5/12 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-pink-50 rounded-lg">{item.icon}</div>
                    <span className="text-sm font-bold text-pink-400 uppercase tracking-wider">{item.day}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 mt-1 italic">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MEMORY ART SECTION */}
      <section className="py-20 bg-gradient-to-b from-rose-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <Heart size={400} />
        </div>
        <div className="container mx-auto px-6 text-center z-10 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
             <h2 className="text-4xl font-handwriting text-amber-500 mb-8">Us in a parallel universe...</h2>
             <CoupleArt />
             <p className="mt-8 text-lg text-gray-500 max-w-lg mx-auto italic">
               "Even as cartoons, we look good together."
             </p>
          </motion.div>
        </div>
      </section>

      {/* LOVE LETTER SECTION */}
      <section className="py-24 px-6 flex justify-center items-center bg-rose-100/30">
        <motion.div 
          initial={{ rotate: -2, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 md:p-12 max-w-2xl w-full rounded-sm shadow-2xl relative border-t-8 border-rose-300"
        >
          {/* Background Pulse */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-rose-400 rounded-full blur-[100px] opacity-10 animate-pulse -z-10"></div>
          
          <div className="font-handwriting text-3xl md:text-4xl leading-relaxed text-gray-700 text-center space-y-6">
            <p>Shrutu,</p>
            <p className="text-2xl md:text-3xl text-gray-600">
              Pichle ek saal me tumne mujhe pyaar, care,
              thodi possessiveness, thoda gussa… sab kuch feel karaya.
            </p>
            <p className="text-2xl md:text-3xl text-gray-600">
              Aur main aaj bhi tumhare saath utna hi connected hoon.
            </p>
            <p className="font-bold text-rose-500">
              Thank you for coming into my life. <br/>
              Thank you for staying. 💛
            </p>
          </div>
          <div className="mt-8 flex justify-center">
            <Heart className="text-rose-500 fill-rose-500 animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* 12 MONTHS GRID */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-handwriting text-center text-gray-800 mb-12">12 Months = 12 Feelings</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {feelings.map((text, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(244, 114, 182, 0.2)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="aspect-square flex flex-col items-center justify-center p-4 bg-white rounded-3xl border border-pink-100 text-center shadow-sm hover:border-pink-300 transition-colors cursor-default group"
            >
              <span className="text-xs font-bold text-pink-300 mb-2 uppercase tracking-widest group-hover:text-pink-500 transition-colors">Month {i + 1}</span>
              <p className="font-medium text-gray-700 text-lg">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINAL SURPRISE SECTION */}
      <section className="min-h-screen relative flex flex-col items-center justify-center bg-slate-900 overflow-hidden text-white py-20 px-6">
        {/* Starry Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50"></div>
        
        {/* Falling Hearts */}
        {giftOpened && (
             <div className="absolute inset-0 pointer-events-none">
                {Array.from({length: 30}).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-yellow-400"
                        initial={{ y: -100, x: Math.random() * window.innerWidth }}
                        animate={{ y: window.innerHeight + 100 }}
                        transition={{ duration: Math.random() * 2 + 3, repeat: Infinity, ease: 'linear' }}
                    >
                        💛
                    </motion.div>
                ))}
             </div>
        )}

        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="z-10 text-center max-w-2xl"
        >
            <h2 className="text-4xl md:text-5xl font-handwriting text-amber-100 mb-6 drop-shadow-glow">
                Every moment with you is precious, Shrutu.
            </h2>
            <p className="text-xl text-slate-300 mb-12">Here’s to forever.</p>

            <AnimatePresence mode="wait">
                {!giftOpened ? (
                    <motion.button
                        key="gift-box"
                        onClick={() => {
                            setGiftOpened(true);
                            if (!isPlaying && audioRef.current) {
                                toggleMusic();
                            }
                        }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="bg-gradient-to-br from-rose-500 to-pink-600 p-8 rounded-3xl shadow-[0_0_50px_rgba(244,63,94,0.5)] border-t border-rose-400 group relative"
                    >
                        <Gift size={64} className="text-white group-hover:animate-bounce" />
                        <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-max text-sm text-rose-200">Tap to open</span>
                    </motion.button>
                ) : (
                    <motion.div
                        key="message"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/20 shadow-2xl"
                    >
                        <h3 className="text-3xl font-bold text-yellow-300 mb-4">I Love You, Shrutu!</h3>
                        <p className="text-lg text-white">Thank you for 1 amazing year.</p>
                        <div className="mt-6 flex justify-center gap-4 text-4xl">
                            <span>💑</span>
                            <span>✨</span>
                            <span>💍</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>

        {/* Music Hint */}
        <div className="absolute bottom-10 text-slate-500 text-sm flex items-center gap-2">
            <Music size={14} /> <span>{isPlaying ? "Playing 'Piano Moment'" : "Click the floating music icon"}</span>
        </div>

      </section>
    </div>
  );
};

export default App;
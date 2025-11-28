import React from 'react';
import { motion } from 'framer-motion';

const CoupleArt: React.FC = () => {
  return (
    <div className="relative w-80 h-80 mx-auto flex justify-center items-center">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-yellow-100 rounded-full blur-3xl opacity-60"></div>
      
      <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-lg z-10">
        {/* Ground Shadow */}
        <ellipse cx="200" cy="270" rx="120" ry="15" fill="#e5e7eb" opacity="0.5" />

        {/* --- SHRUTU (Girl) --- */}
        <g transform="translate(210, 50)">
           {/* Hair Back */}
           <path d="M40,20 Q10,40 10,100 L90,100 Q90,40 60,20 Z" fill="#2d1b13" />
           
           {/* Body - Yellow Kurti */}
           <path d="M25,80 L75,80 L85,200 L15,200 Z" fill="#fde047" /> {/* Yellow-300 */}
           
           {/* Sleeveless Coat Layer */}
           <path d="M25,80 L75,80 L80,150 L20,150 Z" fill="none" stroke="#fbbf24" strokeWidth="3" />
           <path d="M25,80 Q20,120 25,150" fill="#fef08a" opacity="0.6" /> {/* Coat Left Panel */}
           <path d="M75,80 Q80,120 75,150" fill="#fef08a" opacity="0.6" /> {/* Coat Right Panel */}

           {/* Neck */}
           <rect x="42" y="65" width="16" height="20" fill="#fcd34d" />

           {/* Head */}
           <circle cx="50" cy="50" r="30" fill="#fcd34d" />
           
           {/* Hair Front */}
           <path d="M20,50 Q20,20 50,20 Q80,20 80,50 Q80,30 50,30 Q20,30 20,50" fill="#2d1b13" />
           
           {/* Eyes (Closed Happy) */}
           <path d="M38,50 Q43,45 48,50" stroke="#4a3121" strokeWidth="2" fill="none" />
           <path d="M52,50 Q57,45 62,50" stroke="#4a3121" strokeWidth="2" fill="none" />
           
           {/* Smile */}
           <path d="M45,60 Q50,65 55,60" stroke="#4a3121" strokeWidth="2" fill="none" />
           
           {/* Blush */}
           <circle cx="35" cy="58" r="3" fill="#f472b6" opacity="0.5" />
           <circle cx="65" cy="58" r="3" fill="#f472b6" opacity="0.5" />
        </g>

        {/* --- SUNNY (Boy) --- */}
        <g transform="translate(100, 40)">
           {/* Legs/Pants */}
           <rect x="30" y="160" width="18" height="80" fill="#5D4037" />
           <rect x="52" y="160" width="18" height="80" fill="#5D4037" />

           {/* Body - Yellow Shirt */}
           <path d="M25,80 L75,80 L70,165 L30,165 Z" fill="#fde047" /> {/* Yellow-300 */}

           {/* Tie */}
           <path d="M50,80 L55,120 L50,130 L45,120 Z" fill="#1f2937" />

           {/* Neck */}
           <rect x="42" y="65" width="16" height="20" fill="#fcd34d" />

           {/* Head */}
           <circle cx="50" cy="50" r="30" fill="#fcd34d" />

           {/* Hair */}
           <path d="M18,45 Q20,10 50,10 Q80,10 82,45 Q82,25 50,25 Q18,25 18,45" fill="#1f2937" />

           {/* Eyes */}
           <circle cx="40" cy="50" r="3" fill="#1f2937" />
           <circle cx="60" cy="50" r="3" fill="#1f2937" />
           
           {/* Smile */}
           <path d="M40,60 Q50,65 60,60" stroke="#4a3121" strokeWidth="2" fill="none" />
        </g>

        {/* Hearts Floating */}
        <motion.g animate={{ y: [-5, 5, -5] }} transition={{ duration: 3, repeat: Infinity }}>
            <path d="M190,40 Q200,30 210,40 Q200,60 190,40" fill="#f43f5e" transform="scale(1.5)" />
        </motion.g>
      </svg>
    </div>
  );
};

export default CoupleArt;

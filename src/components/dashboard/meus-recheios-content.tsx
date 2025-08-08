
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, X } from 'lucide-react';

interface Module {
  id: string;
  title: string;
  subtitle: string;
  videoId: string;
}

const modules: Module[] = [
  {
    id: "item-1",
    title: "RECHEIO DE NINHO E DE CHOCOLATE",
    subtitle: "Módulo 1",
    videoId: "MmDofH2-ifU",
  },
  {
    id: "item-2",
    title: "3 RECHEIOS ALPINOS",
    subtitle: "Módulo 2",
    videoId: "10CJG3A3oPE",
  },
  {
    id: "item-3",
    title: "RECHEIO DE FERRERO ROCHER",
    subtitle: "Módulo 3",
    videoId: "GsGJlUODOLw",
  },
  {
    id: "item-4",
    title: "RECHEIO BELGA",
    subtitle: "Módulo 4",
    videoId: "odeQI4P9nsE",
  },
];

export default function MeusRecheiosContent() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const handleModuleClick = (videoId: string) => {
    setActiveVideo(videoId === activeVideo ? null : videoId);
  };

  const handleClosePlayer = () => {
    setActiveVideo(null);
  }

  const listVariants = {
    centered: {
      x: 0,
      width: '100%',
      transition: { duration: 0.5, ease: 'easeInOut' },
    },
    right: {
      x: '50%',
      width: '400px',
      transition: { duration: 0.5, ease: 'easeInOut' },
    },
  };

  const videoVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeInOut', delay: 0.2 },
    },
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-center justify-center min-h-[calc(100vh-200px)] w-full overflow-hidden">
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="w-full md:flex-1 relative"
            variants={videoVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg sticky top-4">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
               <button onClick={handleClosePlayer} className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/80 transition-colors z-10">
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {!activeVideo && (
          <motion.div
            className="w-full md:flex-1 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
             <div className="text-center text-gray-500 p-8 rounded-lg bg-white/50">
              <PlayCircle className="h-16 w-16 mx-auto mb-2 text-primary" />
              <p className="font-bold text-lg text-black">Selecione uma aula para começar</p>
              <p className="text-sm text-gray-600">Escolha um dos módulos para assistir ao vídeo.</p>
            </div>
          </motion.div>
      )}

      <motion.div
        className="w-full md:w-auto flex-shrink-0"
        layout
        animate={activeVideo ? 'right' : 'centered'}
        variants={listVariants}
        initial="centered"
      >
        <div className="w-full md:w-[400px] space-y-4">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              onClick={() => handleModuleClick(module.videoId)}
              className={`border-none bg-white rounded-2xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                activeVideo === module.videoId ? 'ring-2 ring-primary bg-pink-50' : ''
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-full p-4 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold transition-colors ${activeVideo === module.videoId ? 'bg-pink-600' : 'bg-primary'}`}>
                    {index + 1}
                  </div>
                  <div className="text-left">
                    <h3 className="text-base font-bold text-black">{module.title}</h3>
                    <p className="text-sm text-[#666666]">{module.subtitle}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

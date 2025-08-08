
"use client";

import { useState, useEffect } from 'react';
import { PlayCircle, X, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

interface Module {
  id: string;
  title: string;
  subtitle: string;
  videoId?: string;
  isEbook?: boolean;
}

const videoModules: Module[] = [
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

const ebookModules: Module[] = [
    {
        id: "ebook-1",
        title: "E-book Recheios Clássicos",
        subtitle: "Capítulo 1",
        isEbook: true,
    },
    {
        id: "ebook-2",
        title: "E-book Recheios Especiais",
        subtitle: "Capítulo 2",
        isEbook: true,
    },
    {
        id: "ebook-3",
        title: "E-book Coberturas e Decorações",
        subtitle: "Capítulo 3",
        isEbook: true,
    }
];

export default function MeusRecheiosContent() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  useEffect(() => {
    // Set the default video when the component mounts
    if (videoModules.length > 0) {
      const firstVideoId = videoModules[0].videoId;
      setActiveVideo(firstVideoId ?? null);
      setSelectedModule(videoModules[0].id);
    }
  }, []);

  const handleModuleClick = (module: Module) => {
    if(module.videoId) {
      setActiveVideo(module.videoId);
      setSelectedModule(module.id);
    } else {
      // Handle e-book click if needed, for now it just selects it
      setSelectedModule(module.id);
      setActiveVideo(null); // Or show a placeholder for e-books
    }
  };

  const handleClosePlayer = () => {
    setActiveVideo(null);
    setSelectedModule(null);
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start justify-center min-h-[calc(100vh-200px)]">
      <motion.div 
        className="w-full md:flex-1"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {activeVideo ? (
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
        ) : (
          <div className="flex items-center justify-center text-center text-gray-500 p-8 rounded-lg bg-white/50 h-full min-h-[400px] sticky top-4">
            <div>
              <PlayCircle className="h-16 w-16 mx-auto mb-2 text-primary" />
              <p className="font-bold text-lg text-black">Selecione uma aula para começar</p>
              <p className="text-sm text-gray-600">Escolha um dos módulos para assistir ao vídeo.</p>
            </div>
          </div>
        )}
      </motion.div>

      <motion.div 
        className="w-full md:w-[400px]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-4">
          {videoModules.map((module, index) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              onClick={() => handleModuleClick(module)}
              className={`border-none bg-white p-4 rounded-2xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                selectedModule === module.id ? 'ring-2 ring-primary bg-pink-50' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold transition-colors ${selectedModule === module.id ? 'bg-pink-600' : 'bg-primary'}`}>
                  {index + 1}
                </div>
                <div className="text-left">
                  <h3 className="text-base font-bold text-black">{module.title}</h3>
                  <p className="text-sm text-[#666666]">{module.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
            className="mt-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <h2 className="font-headline text-lg font-bold text-black text-center mb-4">
                E-BOOK COM MAIS 100 RECEITAS COMPLETAS
            </h2>
            <div className="space-y-4">
            {ebookModules.map((module) => (
                <motion.div
                key={module.id}
                variants={itemVariants}
                onClick={() => handleModuleClick(module)}
                className={`border-none bg-white p-4 rounded-2xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                    selectedModule === module.id ? 'ring-2 ring-primary bg-pink-50' : ''
                }`}
                >
                <div className="flex items-center gap-4">
                    <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold transition-colors ${selectedModule === module.id ? 'bg-pink-600' : 'bg-primary'}`}>
                        <BookOpen size={20} />
                    </div>
                    <div className="text-left">
                    <h3 className="text-base font-bold text-black">{module.title}</h3>
                    <p className="text-sm text-[#666666]">{module.subtitle}</p>
                    </div>
                </div>
                </motion.div>
            ))}
            </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

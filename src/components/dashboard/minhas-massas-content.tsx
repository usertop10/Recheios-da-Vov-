
"use client";

import { useState, useEffect } from 'react';
import { PlayCircle, X, BookOpen, Star } from 'lucide-react';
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
    title: "MASSA CORINGA",
    subtitle: "Módulo 1",
    videoId: "sUWUxX6ngZc",
  },
  {
    id: "item-2",
    title: "RED VELVET",
    subtitle: "Módulo 2",
    videoId: "IvqxNj7_YIk",
  },
  {
    id: "item-3",
    title: "BOLO DE CENOURA",
    subtitle: "Módulo 3",
    videoId: "L1czIgvo3-I",
  },
  {
    id: "item-4",
    title: "PÃO DE LÓ",
    subtitle: "Módulo 4",
    videoId: "X_0hvx6yBz4",
  },
  {
    id: "item-5",
    title: "MASSA CHIFFON",
    subtitle: "Módulo 5",
    videoId: "02S9encHY88",
  },
  {
    id: "item-6",
    title: "BOLO DE CHOCOLATE",
    subtitle: "Módulo 6",
    videoId: "nROtdaWTED4",
  },
  {
    id: "item-7",
    title: "BROWNIE",
    subtitle: "Módulo 7",
    videoId: "FDvmmUZezAw",
  },
  {
    id: "item-8",
    title: "MASSA DE COCO",
    subtitle: "Módulo 8",
    videoId: "Ejx2fxBRp3E",
  },
  {
    id: "item-9",
    title: "BOLO DE PRESTIGIO",
    subtitle: "Módulo 9",
    videoId: "TyHNuyNEIm4",
  },
  {
    id: "item-10",
    title: "BOLO DE FUBÁ",
    subtitle: "Módulo 10",
    videoId: "ukXdVZ4DmRw",
  },
  {
    id: "item-11",
    title: "BOLO DE BAUNILHA",
    subtitle: "Módulo 11",
    videoId: "hoogA7ajcBw",
  },
  {
    id: "item-12",
    title: "BOLO DE 4 LEITES",
    subtitle: "Módulo 12",
    videoId: "mNiItc-e8Rs",
  },
  {
    id: "item-13",
    title: "BOLO FORMIGUEIRO",
    subtitle: "Módulo 13",
    videoId: "r4HyR8BzC8U",
  },
  {
    id: "item-14",
    title: "BOLO DE LARANJA",
    subtitle: "Módulo 14",
    videoId: "buDd7e5wkuA",
  },
  {
    id: "item-15",
    title: "BOLO DE MILHO",
    subtitle: "Módulo 15",
    videoId: "FZa0OHLBqao",
  },
  {
    id: "item-16",
    title: "BOLO DE FLORESTA NEGRA",
    subtitle: "Módulo 16",
    videoId: "x_LKnWEBNEA",
  },
  {
    id: "item-17",
    title: "BOLO DE MORANGO",
    subtitle: "Módulo 17",
    videoId: "zXUvgRmADrw",
  },
  {
    id: "item-18",
    title: "BOLO DE AVELÃ",
    subtitle: "Módulo 18",
    videoId: "F_aj-zigyKw",
  },
  {
    id: "item-19",
    title: "BOLO NAPOLITANO",
    subtitle: "Módulo 19",
    videoId: "OXnysd7oA4Q",
  },
  {
    id: "item-20",
    title: "BOLO DE MARMORE",
    subtitle: "Módulo 20",
    videoId: "yJxDDIPIwPA",
  },
];

export default function MinhasMassasContent() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  useEffect(() => {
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
      setSelectedModule(module.id);
      setActiveVideo(null); 
    }
  };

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
    <div className="flex flex-col gap-8 items-center justify-start min-h-[calc(100vh-200px)]">
      <motion.div 
        className="w-full md:max-w-4xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {activeVideo ? (
          <div className="aspect-video rounded-lg overflow-hidden shadow-lg w-full">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="flex items-center justify-center text-center text-gray-500 p-8 rounded-lg bg-white/50 h-full min-h-[400px] w-full">
            <div>
              <BookOpen className="h-16 w-16 mx-auto mb-2 text-primary" />
              <p className="font-bold text-lg text-black">Conteúdo do E-book</p>
              <p className="text-sm text-gray-600">Acesse o material completo para download.</p>
            </div>
          </div>
        )}
      </motion.div>

      <motion.div 
        className="w-full md:max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="font-headline text-base font-bold text-black text-center mb-2 uppercase flex items-center justify-center gap-2">
            <Star className="h-4 w-4 text-primary" fill="hsl(var(--primary))" />
            <span>VÍDEO AULA DAS MASSAS</span>
            <Star className="h-4 w-4 text-primary" fill="hsl(var(--primary))" />
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {videoModules.map((module, index) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              onClick={() => handleModuleClick(module)}
              className={`border p-3 rounded-xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                selectedModule === module.id ? 'bg-primary shadow-xl text-white border-primary-dark' : 'bg-white border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center font-bold transition-colors ${selectedModule === module.id ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                  {index + 1}
                </div>
                <div className="text-left">
                  <h3 className={`text-sm font-bold ${selectedModule === module.id ? 'text-white' : 'text-black'}`}>{module.title}</h3>
                  <p className={`text-xs ${selectedModule === module.id ? 'text-pink-200' : 'text-[#666666]'}`}>{module.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

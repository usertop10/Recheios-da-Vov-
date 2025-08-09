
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
    title: "AULÃO MONTAGEM DE BOLO DE FESTA",
    subtitle: "Módulo 1",
    videoId: "Ra0przfB2uk",
  },
  {
    id: "item-2",
    title: "AULÃO DECORAÇÂO DE BOLO",
    subtitle: "Módulo 2",
    videoId: "f8tXg3tUKJQ",
  },
  {
    id: "item-3",
    title: "BLINDAGEM DO BOLO",
    subtitle: "Módulo 3",
    videoId: "7cFydC_LqGA",
  },
  {
    id: "item-4",
    title: "ALISAMENTO DE BOLO",
    subtitle: "Módulo 4",
    videoId: "1qbXmhopX5A",
  },
  {
    id: "item-5",
    title: "COMO MONTAR BOLO DE ANDARES",
    subtitle: "Módulo 5",
    videoId: "eID0eYBrljg",
  },
  {
    id: "item-6",
    title: "TRINAMENTO DE BICO",
    subtitle: "Módulo 6",
    videoId: "-DASRgGUaqk",
  },
  {
    id: "item-7",
    title: "SUPORTE PARA BOLOS",
    subtitle: "Módulo 7",
    videoId: "6IjVralOU6I",
  },
  {
    id: "item-8",
    title: "QUANTIDADE DE RECHEIOS 1",
    subtitle: "Módulo 8",
    videoId: "OJ6CV0mIGUw",
  },
  {
    id: "item-9",
    title: "QUANTIDADE DE RECHEIOS 2",
    subtitle: "Módulo 9",
    videoId: "-8bQ0UNhRGg",
  },
  {
    id: "item-10",
    title: "DICAS PARA TRANSPORTAR O BOLO",
    subtitle: "Módulo 10",
    videoId: "ZvFIdMuyf5U",
  },
];


export default function MontagemEEstruturaContent() {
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
            <span>VÍDEO AULA DE MONTAGEM, ESTRUTURA E DICAS</span>
            <Star className="h-4 w-4 text-primary" fill="hsl(var(--primary))" />
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {videoModules.map((module, index) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              onClick={() => handleModuleClick(module)}
              className={`border p-3 rounded-xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                selectedModule === module.id ? 'bg-primary shadow-xl text-white border-pink-700' : 'bg-white border-transparent'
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

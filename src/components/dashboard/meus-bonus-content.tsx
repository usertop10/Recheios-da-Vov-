
"use client";

import { useState, useEffect } from 'react';
import { PlayCircle, X, BookOpen, Star, Sheet } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Module {
  id: string;
  title: string;
  videoId?: string;
  isEbook?: boolean;
}

const videoModules: Module[] = [
  {
    id: "item-1",
    title: "COPO DA FELICIDADE",
    videoId: "mw07rI_CIDQ",
  },
  {
    id: "item-2",
    title: "MINI BOLO VULCÃO",
    videoId: "u0sM4KYVe3g",
  },
  {
    id: "item-3",
    title: "BOLO GELADO 1",
    videoId: "HeovFL3JMTk",
  },
  {
    id: "item-4",
    title: "BOLO GELADO 2",
    videoId: "iWcX_mteW7U",
  },
  {
    id: "item-5",
    title: "BOLO GELADO 3",
    videoId: "mZqrmDCZZD0",
  },
  {
    id: "item-6",
    title: "BRIGADEIRÃO GOURMET",
    videoId: "83owhimQRg8",
  },
  {
    id: "item-7",
    title: "OVO DE PÁSCOA",
    videoId: "QK5v9rU8CsE",
  },
  {
    id: "item-8",
    title: "OVO DE PÁSCOA DE COLHER",
    videoId: "lEgawe_wBPU",
  },
  {
    id: "item-9",
    title: "MORANGO DO AMOR",
    videoId: "DVTqiegfuV0",
  },
  {
    id: "item-10",
    title: "CHOCOLATE DE DUBAI",
    videoId: "W9gAReggVgY",
  },
  {
    id: "item-11",
    title: "4 RECEITAS DE COOKIES",
    videoId: "gyDHtx5QqEo",
  },
];

export default function MeusBonusContent() {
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
              src={`https://www.youtube.com/embed/${activeVideo}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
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
            <span>VÍDEO AULA DOS BÔNUS</span>
            <Star className="h-4 w-4 text-primary" fill="hsl(var(--primary))" />
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {videoModules.map((module, index) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              onClick={() => handleModuleClick(module)}
              className={`border p-3 rounded-xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                selectedModule === module.id ? 'bg-primary shadow-xl text-white border-primary' : 'bg-white border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center font-bold transition-colors ${selectedModule === module.id ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                  {index + 1}
                </div>
                <div className="text-left">
                  <h3 className={`text-sm font-bold ${selectedModule === module.id ? 'text-white' : 'text-black'}`}>{module.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="w-full md:max-w-4xl text-center pb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <a href="https://docs.google.com/spreadsheets/d/1nBODak9rgl05KKnfl7OGccO5cC1x2UxR/edit?gid=1808759713#gid=1808759713" target="_blank" rel="noopener noreferrer" className="inline-block w-full max-w-sm">
          <Button className="w-full h-[48px] bg-primary hover:bg-primary/90 text-white font-bold text-base rounded-[12px] transition-colors duration-150">
            <Sheet className="mr-2 h-5 w-5" />
            TABELA DE PRECIFICAÇÃO AQUI 👇 !
          </Button>
        </a>
      </motion.div>
    </div>
  );
}

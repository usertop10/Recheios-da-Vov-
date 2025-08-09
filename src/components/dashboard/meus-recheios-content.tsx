
"use client";

import { useState, useEffect } from 'react';
import { PlayCircle, X, BookOpen, Star, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface Module {
  id: string;
  title: string;
  videoId?: string;
  isEbook?: boolean;
  ebookUrl?: string;
}

const videoModules: Module[] = [
  {
    id: "item-1",
    title: "RECHEIO DE NINHO E DE CHOCOLATE",
    videoId: "MmDofH2-ifU",
  },
  {
    id: "item-2",
    title: "3 RECHEIOS ALPINOS",
    videoId: "10CJG3A3oPE",
  },
  {
    id: "item-3",
    title: "RECHEIO DE FERRERO ROCHER",
    videoId: "GsGJlUODOLw",
  },
  {
    id: "item-4",
    title: "RECHEIO BELGA",
    videoId: "odeQI4P9nsE",
  },
  {
    id: "item-5",
    title: "RECHEIOS CORINGA",
    videoId: "WI3WY_g1BC0",
  },
  {
    id: "item-6",
    title: "RECHEIOS DE CHOCOLATE DE 3 INGREDIENTES",
    videoId: "URrmQ_2gW18",
  },
];

const ebookModules: Module[] = [
    {
        id: "ebook-1",
        title: "E-book Recheios Clássicos",
        isEbook: true,
        ebookUrl: "https://heyzine.com/flip-book/c6dd8094c6.html"
    }
];

export default function MeusRecheiosContent() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [activeEbook, setActiveEbook] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  useEffect(() => {
    if (videoModules.length > 0) {
      const firstVideoId = videoModules[0].videoId;
      setActiveVideo(firstVideoId ?? null);
      setSelectedModule(videoModules[0].id);
      setActiveEbook(null);
    }
  }, []);

  const handleModuleClick = (module: Module) => {
    setSelectedModule(module.id);
    if(module.videoId) {
      setActiveVideo(module.videoId);
      setActiveEbook(null);
    } else if (module.isEbook && module.ebookUrl) {
      setActiveVideo(null); 
      setActiveEbook(module.ebookUrl);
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
        ) : activeEbook ? (
            <div className="text-center">
                 <h2 className="font-headline text-base font-bold text-primary text-center mb-2 uppercase">
                    USE O ZOOM PARA LER OU BAIXE
                </h2>
                <div className="aspect-video rounded-lg overflow-hidden shadow-lg w-full">
                    <iframe
                        width="100%"
                        height="100%"
                        src={activeEbook}
                        title="E-book"
                        frameBorder="0"
                        allowFullScreen
                    ></iframe>
                </div>
                 <a href={activeEbook} target="_blank" rel="noopener noreferrer" download className="mt-4 inline-block w-full max-w-xs">
                    <Button className="w-full h-[48px] bg-primary hover:bg-primary/90 text-white font-bold text-base rounded-[12px] transition-colors duration-150">
                        <Download className="mr-2 h-5 w-5" />
                        BAIXE O E-BOOK AQUI 👇 !!
                    </Button>
                </a>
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
                selectedModule === module.id ? 'bg-primary shadow-xl text-white' : 'bg-white'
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

        <motion.div 
            className="mt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <h2 className="font-headline text-sm font-bold text-black text-center mb-2 uppercase flex items-center justify-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                <span className="whitespace-nowrap">E-BOOK COM MAIS 100 RECEITAS COMPLETAS</span>
                <BookOpen className="h-4 w-4 text-primary" />
            </h2>
            <div className="flex justify-center mt-4">
            {ebookModules.map((module) => (
                <motion.div
                key={module.id}
                variants={itemVariants}
                onClick={() => handleModuleClick(module)}
                className={`border p-3 rounded-xl shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 w-full max-w-xs ${
                    selectedModule === module.id ? 'bg-primary shadow-xl text-white' : 'bg-white'
                }`}
                >
                <div className="flex items-center gap-3">
                    <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center font-bold transition-colors ${selectedModule === module.id ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                        <BookOpen size={18} />
                    </div>
                    <div className="text-left">
                      <h3 className={`text-sm font-bold ${selectedModule === module.id ? 'text-white' : 'text-black'}`}>{module.title}</h3>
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

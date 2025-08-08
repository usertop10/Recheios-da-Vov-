"use client";

import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlayCircle } from 'lucide-react';

interface Lesson {
  title: string;
  videoId?: string;
}

interface Module {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
}

const modules: Module[] = [
  {
    id: "item-1",
    title: "Boas-vindas",
    subtitle: "Módulo 1",
    lessons: [
      { title: "Aula 1: Apresentação do Curso" },
      { title: "Aula 2: Materiais Necessários" },
      { title: "Aula 3: Dicas de Higiene" },
    ],
  },
  {
    id: "item-2",
    title: "Recheio Base Branca",
    subtitle: "Módulo 2",
    lessons: [
      { title: "Ver a aula em vídeo", videoId: "MmDofH2-ifU" },
    ],
  },
  {
    id: "item-3",
    title: "Recheio Base de Chocolate",
    subtitle: "Módulo 3",
    lessons: [
      { title: "Ver a aula em vídeo", videoId: "10CJG3A3oPE" },
    ],
  },
  {
    id: "item-4",
    title: "Recheio Ninho com Nutella",
    subtitle: "Módulo 4",
    lessons: [
      { title: "Ver a aula em vídeo", videoId: "GsGJlUODOLw" },
    ],
  },
  {
    id: "item-5",
    title: "Recheio de Pistache",
    subtitle: "Módulo 5",
    lessons: [
      { title: "Ver a aula em vídeo", videoId: "odeQI4P9nsE" },
    ],
  },
  {
    id: "item-6",
    title: "Finalização e Bônus",
    subtitle: "Módulo 6",
    lessons: [
        { title: "Aula 1: Montagem" },
        { title: "Aula 2: Decoração" },
    ]
  }
];

export default function MeusRecheiosContent() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const handleLessonClick = (videoId?: string) => {
    if (videoId) {
      setActiveVideo(videoId);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      <div className="w-full md:flex-1 md:order-1 order-2">
        {activeVideo ? (
          <div className="aspect-video rounded-lg overflow-hidden shadow-lg sticky top-4">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="aspect-video rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 sticky top-4">
            <div className="text-center">
              <PlayCircle className="h-16 w-16 mx-auto mb-2 text-gray-400" />
              <p>Selecione uma aula para assistir ao vídeo.</p>
            </div>
          </div>
        )}
      </div>

      <div className="w-full md:w-[400px] md:order-2 order-1 flex-shrink-0">
        <Accordion type="single" collapsible className="w-full space-y-4">
          {modules.map((module, index) => (
            <AccordionItem
              key={module.id}
              value={module.id}
              className="border-none"
            >
              <AccordionTrigger className="w-full bg-white rounded-2xl shadow-sm p-4 hover:no-underline [&[data-state=open]]:rounded-b-none">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 h-10 w-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div className="text-left">
                    <h3 className="text-base font-bold text-black">{module.title}</h3>
                    <p className="text-sm text-[#666666]">{module.subtitle}</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="bg-white rounded-b-2xl shadow-sm p-4">
                <ul className="space-y-2">
                  {module.lessons.map((lesson, lessonIndex) => (
                    <li
                      key={lessonIndex}
                      onClick={() => handleLessonClick(lesson.videoId)}
                      className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                        lesson.videoId ? 'cursor-pointer hover:bg-pink-50' : 'cursor-default'
                      } ${activeVideo === lesson.videoId ? 'bg-pink-100' : ''}`}
                    >
                      {lesson.videoId ? (
                         <PlayCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      ) : (
                        <div className="h-2.5 w-2.5 bg-[#FFE5F0] rounded-full flex-shrink-0"></div>
                      )}
                      <span className="text-sm text-black font-medium">{lesson.title}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

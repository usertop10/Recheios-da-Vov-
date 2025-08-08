"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlayCircle } from "lucide-react";

const modules = [
  {
    id: "item-1",
    title: "Módulo de Boas-vindas",
    subtitle: "Módulo 1",
    lessons: [
      { title: "Aula 1: Apresentação do Curso" },
      { title: "Aula 2: Materiais Necessários" },
      { title: "Aula 3: Dicas de Higiene" },
    ],
  },
  {
    id: "item-2",
    title: "Recheios Base",
    subtitle: "Módulo 2",
    lessons: [
      { title: "Aula 1: Base Branca", videoId: "MmDofH2-ifU" },
      { title: "Aula 2: Base de Chocolate", videoId: "10CJG3A3oPE" },
      { title: "Aula 3: Variações" },
      { title: "Aula 4: Ponto correto" },
    ],
  },
  {
    id: "item-3",
    title: "Recheios Especiais",
    subtitle: "Módulo 3",
    lessons: [
      { title: "Aula 1: Ninho com Nutella", videoId: "GsGJlUODOLw" },
      { title: "Aula 2: Pistache", videoId: "odeQI4P9nsE" },
      { title: "Aula 3: Frutas Vermelhas" },
    ],
  },
  {
    id: "item-4",
    title: "Finalização e Bônus",
    subtitle: "Módulo 4",
    lessons: [
        { title: "Aula 1: Montagem" },
        { title: "Aula 2: Decoração" },
    ]
  }
];

export default function MeusRecheiosContent() {
  return (
    <div className="w-full max-w-[400px]">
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
              <ul className="space-y-4">
                {module.lessons.map((lesson, lessonIndex) => (
                  <li key={lessonIndex}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-2.5 w-2.5 bg-[#FFE5F0] rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-black font-medium">{lesson.title}</span>
                    </div>
                    {lesson.videoId && (
                      <div className="aspect-video rounded-lg overflow-hidden">
                        <iframe
                          width="100%"
                          height="100%"
                          src={`https://www.youtube.com/embed/${lesson.videoId}`}
                          title="YouTube video player"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

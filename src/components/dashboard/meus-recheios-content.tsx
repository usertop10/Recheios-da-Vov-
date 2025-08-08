"use client";

import { useState } from 'react';
import { PlayCircle } from 'lucide-react';

interface Module {
  id: string;
  title: string;
  subtitle: string;
  videoId: string;
}

const modules: Module[] = [
  {
    id: "item-2",
    title: "Recheio Base Branca",
    subtitle: "Módulo 2",
    videoId: "MmDofH2-ifU",
  },
  {
    id: "item-3",
    title: "Recheio Base de Chocolate",
    subtitle: "Módulo 3",
    videoId: "10CJG3A3oPE",
  },
  {
    id: "item-4",
    title: "Recheio Ninho com Nutella",
    subtitle: "Módulo 4",
    videoId: "GsGJlUODOLw",
  },
  {
    id: "item-5",
    title: "Recheio de Pistache",
    subtitle: "Módulo 5",
    videoId: "odeQI4P9nsE",
  },
];

export default function MeusRecheiosContent() {
  const [activeVideo, setActiveVideo] = useState<string | null>('MmDofH2-ifU');

  const handleModuleClick = (videoId: string) => {
    setActiveVideo(videoId);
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
        <div className="w-full space-y-4">
          {modules.map((module, index) => (
            <div
              key={module.id}
              onClick={() => handleModuleClick(module.videoId)}
              className={`border-none bg-white rounded-2xl shadow-sm cursor-pointer transition-colors hover:bg-pink-50 ${
                activeVideo === module.videoId ? 'bg-pink-100' : ''
              }`}
            >
              <div className="w-full p-4 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 h-10 w-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {index + 2}
                  </div>
                  <div className="text-left">
                    <h3 className="text-base font-bold text-black">{module.title}</h3>
                    <p className="text-sm text-[#666666]">{module.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

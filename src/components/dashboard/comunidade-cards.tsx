import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Users, CalendarHeart, Handshake } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CardData {
  title: string;
  image: { src: string; hint: string };
  buttonText: string;
  Icon: LucideIcon;
}

const cardData: CardData[] = [
  {
    title: 'Discussões em Destaque',
    image: { src: 'https://placehold.co/260x180.png', hint: 'dialog balloons pink' },
    buttonText: 'Ver Discussões',
    Icon: ExternalLink,
  },
  {
    title: 'Meus Grupos',
    image: { src: 'https://placehold.co/260x180.png', hint: 'people circle' },
    buttonText: 'Ver Grupos',
    Icon: Users,
  },
  {
    title: 'Eventos da Comunidade',
    image: { src: 'https://placehold.co/260x180.png', hint: 'calendar heart' },
    buttonText: 'Ver Eventos',
    Icon: CalendarHeart,
  },
  {
    title: 'Novas Conexões',
    image: { src: 'https://placehold.co/260x180.png', hint: 'hands shaking' },
    buttonText: 'Encontrar Pessoas',
    Icon: Handshake,
  },
];

export default function ComunidadeCards() {
  return (
    <div className="flex flex-wrap justify-center items-start gap-y-8 sm:gap-x-6 px-4">
      {cardData.map((card, index) => (
        <Card
          key={card.title}
          className="w-full max-w-[260px] bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.1)] p-0 overflow-hidden opacity-0 animate-fade-in"
          style={{ animationDelay: `${index * 300}ms` }}
        >
          <Image
            src={card.image.src}
            alt={card.title}
            width={260}
            height={180}
            className="w-full h-[180px] object-cover"
            data-ai-hint={card.image.hint}
          />
          <div className="px-4 pt-4 pb-4 flex flex-col items-center">
            <h2 className="font-headline text-base font-bold text-black text-center h-10 flex items-center">
              {card.title}
            </h2>
            <Button className="mt-2 gap-2 h-[40px] bg-[#FF1493] hover:bg-[#E0137F] text-white text-sm font-bold rounded-[12px] px-4 transition-colors duration-150">
              <card.Icon className="h-4 w-4" />
              <span>{card.buttonText}</span>
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CardData {
  title: string;
  image: { src: string; hint: string };
  buttonText: string;
  Icon: LucideIcon;
  iconPosition: 'left' | 'right';
  href?: string;
}

const cardData: CardData[] = [
  {
    title: 'Meus Recheios',
    image: { src: 'https://i.imgur.com/lv9AQym.png', hint: 'cupcakes pink' },
    buttonText: 'Acessar Conteúdo',
    Icon: ArrowRight,
    iconPosition: 'right',
    href: '/dashboard/meus-recheios',
  },
  {
    title: 'Minhas Massas',
    image: { src: 'https://i.imgur.com/zper7O0.png', hint: 'desserts pink' },
    buttonText: 'Quero Descobrir',
    Icon: ArrowRight,
    iconPosition: 'right',
    href: '/dashboard/minhas-massas',
  },
  {
    title: 'Montagem e estrutura',
    image: { src: 'https://i.imgur.com/u4Ewvi1.png', hint: 'cake decorated' },
    buttonText: 'Acessar Conteúdo',
    Icon: ArrowRight,
    iconPosition: 'right',
    href: '/dashboard/montagem-e-estrutura',
  },
  {
    title: 'Meus Bônus',
    image: { src: 'https://i.imgur.com/xzWA2Qa.png', hint: 'cake decorated' },
    buttonText: 'Acessar Conteúdo',
    Icon: ArrowRight,
    iconPosition: 'right',
    href: '/dashboard/meus-bonus',
  },
];

const CardComponent = ({ card, index }: { card: CardData; index: number }) => (
  <Card
    className="w-full max-w-[280px] bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.1)] p-0 overflow-hidden opacity-0 animate-fade-in"
    style={{ animationDelay: `${index * 150}ms` }}
  >
    <Image
      src={card.image.src}
      alt={card.title}
      width={280}
      height={280}
      className={`w-full h-[280px] ${card.title === 'Montagem e estrutura' ? 'object-contain' : 'object-cover'}`}
      data-ai-hint={card.image.hint}
    />
    <div className="px-4 pt-2 pb-4 flex flex-col items-center">
      <h2 className="font-headline text-base font-bold text-black h-12 flex items-center text-center">
        {card.title}
      </h2>
      <Button className="mt-4 gap-2 h-[40px] bg-[#FF1493] hover:bg-[#E0137F] text-white text-sm font-bold rounded-[12px] px-4 transition-colors duration-150">
        {card.iconPosition === 'left' && <card.Icon className="h-4 w-4" />}
        <span>{card.buttonText}</span>
        {card.iconPosition === 'right' && <card.Icon className="h-4 w-4" />}
      </Button>
    </div>
  </Card>
);

export default function ContentCards() {
  return (
    <div className="flex flex-wrap justify-center items-start gap-y-8 sm:gap-x-6 px-4 pb-8">
      {cardData.map((card, index) => {
        if (card.href) {
          return (
            <Link href={card.href} key={card.title}>
                <CardComponent card={card} index={index} />
            </Link>
          );
        }
        return <CardComponent card={card} index={index} key={card.title} />;
      })}
    </div>
  );
}

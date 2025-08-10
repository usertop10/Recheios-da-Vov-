
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CardData {
  title: string;
  image: { src: string; hint: string };
  buttonText: string;
  Icon: LucideIcon;
  href?: string;
}

const cardData: CardData[] = [
  {
    title: 'Combo Sem Culpa – Receitas FIT',
    image: { src: 'https://i.imgur.com/IJNuEWJ.png', hint: 'fit recipes collage' },
    buttonText: 'Ver produto',
    Icon: ExternalLink,
    href: 'https://pay.cakto.com.br/igop74e_520109',
  },
  {
    title: 'IA Especializada Em Confeitaria',
    image: { src: 'https://i.imgur.com/ooaOxm1.png', hint: 'AI cake' },
    buttonText: 'Ver produto',
    Icon: ExternalLink,
    href: 'https://pay.cakto.com.br/vooyq4d_520318',
  },
  {
    title: 'Marmitas Lucrativas em casa',
    image: { src: 'https://i.imgur.com/6bH7XAR.png', hint: 'stacked lunch boxes' },
    buttonText: 'Ver produto',
    Icon: ExternalLink,
  },
  {
    title: '+ de 150 receitas de Airfryer',
    image: { src: 'https://i.imgur.com/PViLdEA.png', hint: 'pink airfryer dishes' },
    buttonText: 'Ver produto',
    Icon: ExternalLink,
    href: 'https://pay.cakto.com.br/388tmhb_520071',
  },
];

const CardComponent = ({ card, index }: { card: CardData; index: number }) => (
    <Card
        key={card.title}
        className="w-full max-w-[260px] bg-white rounded-[16px] shadow-[0_2px_8px_rgba(0,0,0,0.1)] p-0 overflow-hidden opacity-0 animate-fade-in"
        style={{ animationDelay: `${index * 300}ms` }}
    >
        <Image
        src={card.image.src}
        alt={card.title}
        width={260}
        height={260}
        className="w-full h-[260px] object-cover"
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
);


export default function TambemQueroCards() {
  return (
    <div className="flex flex-wrap justify-center items-start gap-y-8 sm:gap-x-6 px-4 pb-8">
      {cardData.map((card, index) => {
        if(card.href) {
            return (
                <Link href={card.href} key={card.title} target="_blank" rel="noopener noreferrer">
                    <CardComponent card={card} index={index} />
                </Link>
            )
        }
        return <CardComponent card={card} index={index} key={card.title} />;
      })}
    </div>
  );
}

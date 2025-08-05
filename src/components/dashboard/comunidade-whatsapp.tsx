import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageSquare, Heart, Star, Users, MessageCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ModuleData {
  Icon: LucideIcon;
  text: string;
}

const modules: ModuleData[] = [
  { Icon: Users, text: 'Conecte-se com outros apaixonados por culinária' },
  { Icon: Heart, text: 'Compartilhe suas criações e receba feedback' },
  { Icon: Star, text: 'Tire dúvidas diretas com especialistas' },
  { Icon: MessageCircle, text: 'Participe de discussões exclusivas' },
];

export default function ComunidadeWhatsapp() {
  return (
    <div className="w-full flex flex-col items-center opacity-0 animate-fade-in">
      <div className="text-center mb-4">
        <h1 className="font-headline text-2xl font-bold text-black flex items-center justify-center gap-3">
          <MessageSquare className="h-7 w-7 text-[#FF1493]" />
          Comunidade do WhatsApp
          <MessageSquare className="h-7 w-7 text-[#FF1493]" />
        </h1>
        <p className="font-body text-base text-[#666666] mt-1">
          Faça parte da nossa família culinária
        </p>
      </div>
      <Card className="w-full max-w-2xl rounded-[16px] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.1)] p-0 overflow-hidden">
        <Image
          src="https://i.imgur.com/cTPNyr6.png"
          alt="Comunidade do WhatsApp"
          width={600}
          height={180}
          className="w-full h-[180px] object-cover"
          data-ai-hint="community people chat"
        />
        <div className="p-4 text-center">
          <h2 className="font-headline text-xl font-bold text-black mb-1 text-center">
            Junte-se à Nossa Comunidade
          </h2>
          <p className="font-body text-sm text-[#666666] mb-4 text-center">
            Um espaço exclusivo para compartilhar, aprender e crescer juntos!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4 text-left">
            {modules.map((mod, index) => (
              <div
                key={index}
                className="bg-white border border-[#FFCCE5] rounded-[12px] p-2 flex items-center"
              >
                <mod.Icon className="h-5 w-5 text-[#FF1493] shrink-0" />
                <span className="font-body text-xs text-black ml-2">{mod.text}</span>
              </div>
            ))}
          </div>
          <Button className="w-full h-[44px] bg-[#FF1493] hover:bg-[#E0137F] text-white font-bold text-sm rounded-[12px] transition-colors duration-150">
            <MessageSquare className="h-5 w-5" />
            <span>Entrar na Comunidade</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}

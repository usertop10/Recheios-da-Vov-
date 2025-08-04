import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HelpCircle, Heart, Clock, MessageSquare, Mail, Phone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SupportOption {
  Icon: LucideIcon;
  title: string;
  subtitle: string;
}

const supportOptions: SupportOption[] = [
  { Icon: MessageSquare, title: 'Chat ao Vivo', subtitle: 'Em breve disponível' },
  { Icon: Mail, title: 'E-mail', subtitle: 'Suporte por e-mail' },
  { Icon: Phone, title: 'Telefone', subtitle: 'Atendimento telefônico' },
];

export default function AjudaContent() {
  return (
    <div className="w-full max-w-3xl flex flex-col items-center opacity-0 animate-fade-in text-center">
      <div className="mb-8">
        <h1 className="font-headline text-2xl font-bold text-black flex items-center justify-center gap-3">
          <HelpCircle className="h-7 w-7 text-[#FF1493]" />
          Central de Ajuda
          <HelpCircle className="h-7 w-7 text-[#FF1493]" />
        </h1>
        <p className="font-body text-base text-[#666666] mt-2">
          Estamos preparando o melhor suporte para você
        </p>
      </div>

      <Card className="w-full max-w-md rounded-[16px] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.1)] p-6 flex flex-col items-center mb-8">
        <div className="bg-[#FFE5F0] rounded-full p-3 mb-4">
          <HelpCircle className="h-10 w-10 text-[#FF1493]" />
        </div>
        <h2 className="font-headline text-xl font-bold text-black mb-2">
          Suporte em Desenvolvimento
        </h2>
        <p className="font-body text-base text-[#666666] mb-4">
          Nossa equipe está trabalhando duro para criar a melhor experiência de suporte para você. Em breve você terá acesso a diversas formas de atendimento.
        </p>
        <div className="flex items-center text-sm text-[#FF1493] font-medium mb-4">
          <Heart className="h-4 w-4 mr-2" fill="#FF1493" />
          <span>Feito com amor para você</span>
        </div>
        <div className="bg-[#FFE5F0] rounded-full px-4 py-2 flex items-center justify-center">
          <Clock className="h-4 w-4 mr-2 text-[#FF1493]" />
          <span className="text-[#FF1493] text-sm font-bold">Novidades em breve</span>
        </div>
      </Card>

      <div className="w-full max-w-md">
        <h3 className="font-headline text-lg font-bold text-black mb-4">
          Opções de Suporte Futuras
        </h3>
        <div className="flex flex-col gap-4">
          {supportOptions.map((option, index) => (
            <Card
              key={index}
              className="w-full rounded-[12px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-4 flex items-center justify-between text-left opacity-0 animate-fade-in"
              style={{ animationDelay: `${300 + index * 150}ms` }}
            >
              <div className="flex items-center">
                <option.Icon className="h-6 w-6 text-[#FF1493] shrink-0" />
                <div className="ml-4">
                  <p className="font-headline text-base font-bold text-black">{option.title}</p>
                  <p className="font-body text-sm text-[#666666]">{option.subtitle}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-[#FF1493] bg-[#FFE5F0] border-0 rounded-lg text-xs font-semibold">
                Em Breve
              </Badge>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

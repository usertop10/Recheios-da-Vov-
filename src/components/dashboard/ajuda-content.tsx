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
      <div className="mb-4">
        <h1 className="font-headline text-2xl font-bold text-black flex items-center justify-center gap-2">
          <HelpCircle className="h-6 w-6 text-[#FF1493]" />
          Central de Ajuda
          <HelpCircle className="h-6 w-6 text-[#FF1493]" />
        </h1>
        <p className="font-body text-sm text-[#666666] mt-1">
          Estamos preparando o melhor suporte para você
        </p>
      </div>

      <Card className="w-full max-w-md rounded-[16px] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.1)] p-4 flex flex-col items-center mb-4">
        <div className="bg-[#FFE5F0] rounded-full p-2 mb-2">
          <HelpCircle className="h-8 w-8 text-[#FF1493]" />
        </div>
        <h2 className="font-headline text-lg font-bold text-black mb-1">
          Suporte em Desenvolvimento
        </h2>
        <p className="font-body text-sm text-[#666666] mb-2 leading-tight">
          Nossa equipe está trabalhando duro para criar a melhor experiência de suporte para você. Em breve você terá acesso a diversas formas de atendimento.
        </p>
        <div className="flex items-center text-xs text-[#FF1493] font-medium mb-2">
          <Heart className="h-3 w-3 mr-1.5" fill="#FF1493" />
          <span>Feito com amor para você</span>
        </div>
        <div className="bg-[#FFE5F0] rounded-full px-3 py-1 flex items-center justify-center">
          <Clock className="h-3 w-3 mr-1.5 text-[#FF1493]" />
          <span className="text-[#FF1493] text-xs font-bold">Novidades em breve</span>
        </div>
      </Card>

      <div className="w-full max-w-md">
        <h3 className="font-headline text-base font-bold text-black mb-2">
          Opções de Suporte Futuras
        </h3>
        <div className="flex flex-col gap-2">
          {supportOptions.map((option, index) => (
            <Card
              key={index}
              className="w-full rounded-[12px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-3 flex items-center justify-between text-left opacity-0 animate-fade-in"
              style={{ animationDelay: `${300 + index * 100}ms` }}
            >
              <div className="flex items-center">
                <option.Icon className="h-5 w-5 text-[#FF1493] shrink-0" />
                <div className="ml-3">
                  <p className="font-headline text-sm font-bold text-black">{option.title}</p>
                  <p className="font-body text-xs text-[#666666]">{option.subtitle}</p>
                </div>
              </div>
              <Badge variant="outline" className="text-[#FF1493] bg-[#FFE5F0] border-0 rounded-lg text-xs font-semibold px-2 py-1">
                Em Breve
              </Badge>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

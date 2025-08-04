"use client";

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HelpCircle, Heart, Clock, MessageSquare, Mail, Phone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SupportOption {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const supportOptions: SupportOption[] = [
  {
    Icon: MessageSquare,
    title: 'Chat ao Vivo',
    description: 'Em breve disponível',
  },
  { Icon: Mail, title: 'E-mail', description: 'Suporte por e-mail' },
  { Icon: Phone, title: 'Telefone', description: 'Atendimento telefônico' },
];

export default function AjudaContent() {
  return (
    <div className="w-full max-w-3xl flex flex-col items-center opacity-0 animate-fade-in text-center space-y-4">
      <div>
        <div className="flex items-center justify-center gap-2 mb-1">
          <HelpCircle className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-xl font-bold text-black">
            Central de Ajuda
          </h1>
          <HelpCircle className="h-6 w-6 text-primary" />
        </div>
        <p className="font-body text-sm text-[#666666]">
          Estamos preparando o melhor suporte para você
        </p>
      </div>

      <Card className="w-full max-w-xl rounded-[16px] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.1)] p-4 text-center">
        <div className="flex justify-center mb-2">
          <div className="bg-[#FFE5F0] rounded-full p-2">
            <HelpCircle className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h2 className="font-headline text-lg font-bold text-black mb-1">
          Suporte em Desenvolvimento
        </h2>
        <p className="font-body text-sm text-[#666666] mb-3 max-w-md mx-auto">
          Nossa equipe está trabalhando para criar a melhor experiência de suporte. Em breve você terá acesso a diversas formas de atendimento.
        </p>
        <div className="flex items-center justify-center gap-2 text-primary font-body text-xs mb-3">
          <Heart className="h-4 w-4" />
          <span>Feito com amor para você</span>
        </div>
        <div className="inline-flex items-center justify-center gap-2 bg-[#FFE5F0] text-primary font-bold text-xs rounded-full px-3 py-1">
          <Clock className="h-4 w-4" />
          <span>Novidades em breve</span>
        </div>
      </Card>

      <div className="w-full">
        <h2 className="font-headline text-base font-bold text-black mb-2">
          Opções de Suporte Futuras
        </h2>
        <div className="grid grid-cols-1 gap-2 w-full max-w-xl mx-auto">
          {supportOptions.map((option, index) => (
            <Card
              key={index}
              className="rounded-[12px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-3 text-left flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <option.Icon className="h-5 w-5 text-primary" />
                <div>
                  <h3 className="font-headline font-bold text-sm text-black">{option.title}</h3>
                  <p className="font-body text-xs text-[#666666]">{option.description}</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-[#FFE5F0] text-primary border-none text-xs font-bold">
                Em Breve
              </Badge>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

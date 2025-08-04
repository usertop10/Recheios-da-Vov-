"use client";

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Settings, User, Info, LogOut } from 'lucide-react';

export default function ConfiguracoesContent() {
  const router = useRouter();

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="w-full max-w-3xl flex flex-col items-center opacity-0 animate-fade-in text-center space-y-6">
      <div className="mb-2">
        <h1 className="font-headline text-2xl font-bold text-black flex items-center justify-center gap-2">
          <Settings className="h-6 w-6 text-[#FF1493]" />
          Configurações
          <Settings className="h-6 w-6 text-[#FF1493]" />
        </h1>
        <p className="font-body text-base text-[#666666] mt-2">
          Gerencie suas preferências e configurações
        </p>
      </div>

      <Card className="w-full max-w-md rounded-[16px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6 text-left">
        <div className="flex items-center mb-4">
          <User className="h-5 w-5 text-[#FF1493] mr-3" />
          <h2 className="font-headline text-base font-bold text-black">Perfil</h2>
        </div>
        <div className="font-body text-sm text-[#666666] space-y-2">
          <p>Usuário Logado</p>
          <div className="flex items-center">
            <p>Status: Conectado</p>
            <div className="h-2 w-2 rounded-full bg-green-500 ml-2"></div>
          </div>
        </div>
      </Card>

      <Card className="w-full max-w-md rounded-[16px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6 text-left">
        <div className="flex items-center mb-4">
          <Info className="h-5 w-5 text-[#FF1493] mr-3" />
          <h2 className="font-headline text-base font-bold text-black">Informações</h2>
        </div>
        <div className="font-body text-sm text-[#666666] space-y-3">
          <div className="flex justify-between">
            <span>Versão do aplicativo</span>
            <span>1.0.0</span>
          </div>
          <Separator className="bg-[#EEEEEE]" />
          <div className="flex justify-between">
            <span>Última atualização</span>
            <span>Hoje</span>
          </div>
        </div>
      </Card>

      <Card className="w-full max-w-md rounded-[16px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.05)] p-6 text-left">
        <div className="flex items-center mb-2">
          <LogOut className="h-5 w-5 text-[#D32F2F] mr-3" />
          <h2 className="font-headline text-base font-bold text-[#D32F2F]">Sair da Conta</h2>
        </div>
        <p className="font-body text-sm text-[#666666] mb-4">
          Ao sair, você precisará fazer login novamente para acessar o conteúdo.
        </p>
        <Button
          onClick={handleLogout}
          className="w-full h-[48px] bg-[#F44336] hover:bg-[#D32F2F] text-white font-bold text-base rounded-[12px] transition-colors duration-150"
        >
          Sair da Conta
        </Button>
      </Card>
    </div>
  );
}

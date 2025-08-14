
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Heart, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { toast, dismiss } = useToast();
  const router = useRouter();

  const handleLogin = () => {
    if (email === 'confeiteiralurdes@gmail.com' && password === 'meuproduto2025') {
      const { id } = toast({
        title: 'Entrando... Login... 🚀',
        description: 'Estamos preparando seu acesso ao conteúdo exclusivo. ✨',
      });

      setTimeout(() => {
        router.push('/dashboard');
        dismiss(id);
      }, 2000);
    } else {
      toast({
        variant: 'destructive',
        title: 'Erro de Autenticação',
        description: 'E-mail ou senha incorretos. Por favor, tente novamente.',
      });
    }
  };

  return (
    <Card className="w-full max-w-md rounded-[16px] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.1)] opacity-0 animate-fade-in">
      <CardHeader className="items-center text-center pt-8">
        <Heart className="h-12 w-12 text-[#FF1493]" fill="#FF1493" />
        <h1 className="font-headline text-2xl font-bold text-[#FF1493] pt-4">Bem-vinda!</h1>
        <p className="font-body text-base text-[#666666]">Faça login para acessar seu conteúdo exclusivo</p>
      </CardHeader>
      <CardContent className="px-8 pt-6 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-[#666666] font-body">E-mail</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="seuemail@exemplo.com" 
            className="rounded-[8px] border-2 border-[#FF69B4] placeholder:text-[#CCCCCC] focus-visible:ring-[#FF1493]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="text-[#666666] font-body">Senha</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#CCCCCC]" />
            <Input 
              id="password" 
              type={showPassword ? 'text' : 'password'} 
              placeholder="********" 
              className="rounded-[8px] border-2 border-[#FF69B4] pl-10 placeholder:text-[#CCCCCC] focus-visible:ring-[#FF1493]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 focus:outline-none focus:ring-2 focus:ring-ring rounded-sm">
              {showPassword ? <EyeOff className="h-5 w-5 text-[#CCCCCC]" /> : <Eye className="h-5 w-5 text-[#CCCCCC]" />}
            </button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col px-8 pb-8 pt-2 space-y-6">
        <Button onClick={handleLogin} className="w-full h-[48px] bg-[#FF1493] hover:bg-[#E0137F] text-white font-bold text-base rounded-[12px] transition-colors duration-150">
          Entrar
        </Button>
        <p className="font-body text-xs text-[#999999]">Desenvolvido com 💗 para você</p>
      </CardFooter>
    </Card>
  );
}


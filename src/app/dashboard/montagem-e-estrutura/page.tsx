import MontagemEEstruturaContent from '@/components/dashboard/montagem-e-estrutura-content';
import BottomNav from '@/components/dashboard/bottom-nav';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function MontagemEEstruturaPage() {
  return (
    <div className="font-body">
      <header className="py-4 px-4 flex items-center relative">
        <Link href="/dashboard" className="absolute left-4">
          <ArrowLeft className="h-6 w-6 text-black" />
        </Link>
        <h1 className="font-headline text-xl font-bold text-black text-center flex-1">
          Montagem, Estrutura e Dicas
        </h1>
      </header>
      <main className="w-full pb-[84px] pt-4 px-4">
        <MontagemEEstruturaContent />
      </main>
      <BottomNav />
    </div>
  );
}

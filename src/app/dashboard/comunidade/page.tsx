import ComunidadeCards from '@/components/dashboard/comunidade-cards';
import BottomNav from '@/components/dashboard/bottom-nav';

export default function ComunidadePage() {
  return (
    <div className="font-body">
      <main className="w-full pb-[84px]">
        <div className="text-center py-8 px-4">
          <h1 className="font-headline text-2xl font-bold text-black">
            🤝 Comunidade
          </h1>
          <p className="font-body text-base text-[#666666] mt-2 max-w-2xl mx-auto">
            Conecte-se, compartilhe e aprenda com outros membros
          </p>
        </div>
        <ComunidadeCards />
      </main>
      <BottomNav />
    </div>
  );
}

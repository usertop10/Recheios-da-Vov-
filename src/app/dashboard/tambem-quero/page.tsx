import TambemQueroCards from '@/components/dashboard/tambem-quero-cards';
import BottomNav from '@/components/dashboard/bottom-nav';

export default function TambemQueroPage() {
  return (
    <div className="font-body">
      <main className="w-full pb-[84px]">
        <div className="text-center py-8 px-4">
          <h1 className="font-headline text-2xl font-bold text-black">
            ✨ Produtos que você também vai amar ✨
          </h1>
          <p className="font-body text-base text-[#666666] mt-2 max-w-2xl mx-auto">
            Descubra nossa seleção especial de cursos e receitas para expandir ainda mais seus conhecimentos culinários
          </p>
        </div>
        <TambemQueroCards />
      </main>
      <BottomNav />
    </div>
  );
}

import ContentCards from '@/components/dashboard/content-cards';
import BottomNav from '@/components/dashboard/bottom-nav';

export default function DashboardPage() {
  return (
    <div className="font-body">
      <main className="w-full pb-[84px]">
        <h1 className="font-headline text-xl font-bold text-black text-center py-8 px-4">
          Bem-vinda ao seu Conteúdo Exclusivo
          <span className="text-primary"> ✨</span>
        </h1>
        <ContentCards />
      </main>
      <BottomNav />
    </div>
  );
}

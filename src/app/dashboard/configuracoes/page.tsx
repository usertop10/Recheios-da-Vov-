import ConfiguracoesContent from '@/components/dashboard/configuracoes-content';
import BottomNav from '@/components/dashboard/bottom-nav';

export default function ConfiguracoesPage() {
  return (
    <div className="font-body">
      <main className="w-full pb-[84px] pt-8 px-4 flex flex-col items-center">
        <ConfiguracoesContent />
      </main>
      <BottomNav />
    </div>
  );
}

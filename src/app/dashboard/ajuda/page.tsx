import AjudaContent from '@/components/dashboard/ajuda-content';
import BottomNav from '@/components/dashboard/bottom-nav';

export default function AjudaPage() {
  return (
    <div className="font-body h-screen overflow-hidden">
      <main className="w-full pb-[84px] pt-4 px-4 flex flex-col items-center h-full overflow-y-auto">
        <AjudaContent />
      </main>
      <BottomNav />
    </div>
  );
}

import ComunidadeWhatsapp from '@/components/dashboard/comunidade-whatsapp';
import BottomNav from '@/components/dashboard/bottom-nav';

export default function ComunidadePage() {
  return (
    <div className="font-body">
      <main className="w-full pb-[84px] pt-8 px-4 flex flex-col items-center">
        <ComunidadeWhatsapp />
      </main>
      <BottomNav />
    </div>
  );
}

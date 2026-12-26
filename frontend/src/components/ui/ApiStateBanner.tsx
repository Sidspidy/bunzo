import { RefreshCw, WifiOff } from 'lucide-react';
import { Button } from './Button';

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" aria-busy="true">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white/95 rounded-[26px] p-3.5 border border-[#FFF7EB] shadow-warm-sm animate-pulse space-y-4"
        >
          <div className="aspect-[4/3] rounded-[20px] bg-[#EFE0C7]" />
          <div className="px-1.5 space-y-2.5">
            <div className="flex justify-between gap-2">
              <div className="h-3 w-20 rounded-full bg-[#EFE0C7]" />
              <div className="h-3 w-12 rounded-full bg-[#EFE0C7]" />
            </div>
            <div className="h-5 w-3/4 rounded-full bg-[#E5D3B8]" />
            <div className="h-3.5 w-full rounded-full bg-[#F4E8D6]" />
            <div className="pt-3 flex justify-between items-center border-t border-[#F4E8D6]">
              <div className="h-6 w-16 rounded-full bg-[#E5D3B8]" />
              <div className="h-9 w-20 rounded-full bg-[#EFE0C7]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

interface ApiOfflineCardProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ApiOfflineCard({
  title = 'Unable to reach Bunzo Backend',
  message = 'No cached fallback data is shown. Start the NestJS API server at http://localhost:3000/api and try again.',
  onRetry,
}: ApiOfflineCardProps) {
  return (
    <div className="bg-[#FFF7EB] rounded-[30px] p-8 sm:p-10 border-2 border-white shadow-warm-md text-center max-w-xl mx-auto space-y-4">
      <div className="h-14 w-14 rounded-2xl bg-[#D94C36]/14 text-[#D94C36] flex items-center justify-center mx-auto">
        <WifiOff className="w-7 h-7" />
      </div>
      <h3 className="font-display text-2xl font-bold text-[#33251F]">{title}</h3>
      <p className="text-sm text-[#806D61] leading-relaxed">{message}</p>
      {onRetry && (
        <div className="pt-1">
          <Button variant="dark" size="md" onClick={onRetry}>
            <RefreshCw className="w-4 h-4" />
            Retry Connection
          </Button>
        </div>
      )}
    </div>
  );
}

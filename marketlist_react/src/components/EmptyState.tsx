
import { ShoppingCart } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
        <ShoppingCart size={40} className="text-emerald-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">Listeniz Bomboş! 🛒</h3>
      <p className="text-gray-500 max-w-sm">
        Market alışverişine çıkmadan önce ihtiyaçlarınızı yukarıdan eklemeye başlayabilirsiniz.
      </p>
    </div>
  );
}

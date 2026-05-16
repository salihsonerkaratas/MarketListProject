
import { Filter, SortDesc, Trash2 } from 'lucide-react';

export type FilterStatus = 'all' | 'active' | 'purchased';
export type SortOption = 'urgency' | 'date' | 'alphabetical';

interface FilterBarProps {
  status: FilterStatus;
  setStatus: (s: FilterStatus) => void;
  category: string;
  setCategory: (c: string) => void;
  urgency: string;
  setUrgency: (u: string) => void;
  sort: SortOption;
  setSort: (s: SortOption) => void;
  onClearPurchased: () => void;
  categories: string[];
}

export function FilterBar({
  status, setStatus,
  category, setCategory,
  urgency, setUrgency,
  sort, setSort,
  onClearPurchased,
  categories
}: FilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
      {/* Status Tabs & Clear Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex bg-gray-100 p-1 rounded-lg">
          {(['all', 'active', 'purchased'] as FilterStatus[]).map(s => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                status === s 
                  ? 'bg-white text-emerald-700 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {s === 'all' ? 'Hepsi' : s === 'active' ? 'Alınacaklar' : 'Alındılar'}
            </button>
          ))}
        </div>
        
        <button
          onClick={onClearPurchased}
          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          <Trash2 size={16} />
          <span className="hidden sm:inline">Temizle</span>
        </button>
      </div>

      {/* Select Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <Filter size={16} />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
          >
            <option value="all">Tüm Kategoriler</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <Filter size={16} />
          </div>
          <select
            value={urgency}
            onChange={(e) => setUrgency(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
          >
            <option value="all">Tüm Aciliyetler</option>
            <option value="high">Sadece Aciller</option>
            <option value="medium">Normaller</option>
            <option value="low">Acelesi Yok</option>
          </select>
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <SortDesc size={16} />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
          >
            <option value="urgency">Aciliyete Göre</option>
            <option value="date">Eklenme Tarihi</option>
            <option value="alphabetical">Alfabetik (A-Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

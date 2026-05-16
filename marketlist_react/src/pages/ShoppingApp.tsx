import { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';
import type { ShoppingItem, UrgencyLevel } from '../interfaces/Item';
import { ItemInput } from '../components/ItemInput';
import { FilterBar } from '../components/FilterBar';
import type { FilterStatus, SortOption } from '../components/FilterBar';
import { ItemList } from '../components/ItemList';

const CATEGORIES = ['Manav', 'Şarküteri', 'Temizlik', 'İçecek', 'Fırın', 'Atıştırmalık', 'Diğer'];

export function ShoppingApp() {
  const [items, setItems] = useState<ShoppingItem[]>(() => {
    const saved = localStorage.getItem('shopping-list');
    return saved ? JSON.parse(saved) : [];
  });

  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [urgencyFilter, setUrgencyFilter] = useState<string>('all');
  const [sortOption, setSortOption] = useState<SortOption>('urgency');

  useEffect(() => {
    localStorage.setItem('shopping-list', JSON.stringify(items));
  }, [items]);

  const handleAdd = (name: string, quantity: string, category: string, urgency: UrgencyLevel) => {
    const newItem: ShoppingItem = {
      id: crypto.randomUUID(),
      name,
      quantity,
      category,
      urgency,
      isPurchased: false,
      createdAt: Date.now()
    };
    setItems(prev => [newItem, ...prev]);
  };

  const handleTogglePurchased = (id: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, isPurchased: !item.isPurchased } : item
    ));
  };

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdate = (id: string, updates: Partial<ShoppingItem>) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const handleClearPurchased = () => {
    if (confirm('Alınmış olan tüm ürünleri listeden temizlemek istediğinize emin misiniz?')) {
      setItems(prev => prev.filter(item => !item.isPurchased));
    }
  };

  const urgencyWeight = { high: 3, medium: 2, low: 1 };

  const filteredAndSortedItems = items
    .filter(item => {
      if (statusFilter === 'active' && item.isPurchased) return false;
      if (statusFilter === 'purchased' && !item.isPurchased) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (urgencyFilter !== 'all' && item.urgency !== urgencyFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortOption === 'urgency') {
        if (urgencyWeight[a.urgency] !== urgencyWeight[b.urgency]) {
          return urgencyWeight[b.urgency] - urgencyWeight[a.urgency];
        }
        return b.createdAt - a.createdAt;
      }
      if (sortOption === 'date') {
        return b.createdAt - a.createdAt;
      }
      if (sortOption === 'alphabetical') {
        return a.name.localeCompare(b.name, 'tr');
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <ShoppingBag size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Alışveriş Asistanı</h1>
              <p className="text-emerald-100 text-sm">Market ihtiyaçlarınızı kolayca yönetin</p>
            </div>
          </div>
          <div className="flex gap-4 text-center">
            <div className="bg-white/10 px-4 py-2 rounded-lg">
              <div className="text-2xl font-bold">{items.filter(i => !i.isPurchased).length}</div>
              <div className="text-xs text-emerald-100 uppercase tracking-wider">Alınacak</div>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-lg">
              <div className="text-2xl font-bold">{items.filter(i => i.isPurchased).length}</div>
              <div className="text-xs text-emerald-100 uppercase tracking-wider">Alındı</div>
            </div>
          </div>
        </header>

        <ItemInput onAdd={handleAdd} />

        <FilterBar
          status={statusFilter}
          setStatus={setStatusFilter}
          category={categoryFilter}
          setCategory={setCategoryFilter}
          urgency={urgencyFilter}
          setUrgency={setUrgencyFilter}
          sort={sortOption}
          setSort={setSortOption}
          onClearPurchased={handleClearPurchased}
          categories={CATEGORIES}
        />

        <ItemList
          items={filteredAndSortedItems}
          onTogglePurchased={handleTogglePurchased}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
        
      </div>
    </div>
  );
}

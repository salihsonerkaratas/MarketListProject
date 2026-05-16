import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import type { UrgencyLevel } from '../interfaces/Item';

interface ItemInputProps {
  onAdd: (name: string, quantity: string, category: string, urgency: UrgencyLevel) => void;
}

const CATEGORIES = ['Manav', 'Şarküteri', 'Temizlik', 'İçecek', 'Fırın', 'Atıştırmalık', 'Diğer'];

export function ItemInput({ onAdd }: ItemInputProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [urgency, setUrgency] = useState<UrgencyLevel>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Lütfen bir ürün adı girin.');
      return;
    }
    onAdd(name.trim(), quantity.trim(), category, urgency);
    setName('');
    setQuantity('');
    // Keep category and urgency as previously selected to make rapid adding easier, or reset.
    // Let's reset urgency but keep category.
    setUrgency('medium');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-3">
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Ürün adı (örn. Süt)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
        />
        <input
          type="text"
          placeholder="Miktar (örn. 2 lt)"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full md:w-32 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
        />
      </div>
      
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          
          <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-200">
            {(['high', 'medium', 'low'] as UrgencyLevel[]).map(level => {
              const isActive = urgency === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setUrgency(level)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? level === 'high' ? 'bg-red-100 text-red-700' : level === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {level === 'high' ? '🔴 Acil' : level === 'medium' ? '🟡 Normal' : '🟢 Acelesi Yok'}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors shadow-sm"
        >
          <PlusCircle size={20} />
          Ekle
        </button>
      </div>
    </form>
  );
}

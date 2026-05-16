import { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import type { ShoppingItem, UrgencyLevel } from '../interfaces/Item';
import clsx from 'clsx';

interface ItemRowProps {
  item: ShoppingItem;
  onTogglePurchased: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<ShoppingItem>) => void;
}

const CATEGORIES = ['Manav', 'Şarküteri', 'Temizlik', 'İçecek', 'Fırın', 'Atıştırmalık', 'Diğer'];

export function ItemRow({ item, onTogglePurchased, onDelete, onUpdate }: ItemRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [editQuantity, setEditQuantity] = useState(item.quantity || '');
  const [editCategory, setEditCategory] = useState(item.category || CATEGORIES[0]);
  const [editUrgency, setEditUrgency] = useState<UrgencyLevel>(item.urgency);

  const handleSave = () => {
    if (!editName.trim()) return;
    onUpdate(item.id, {
      name: editName.trim(),
      quantity: editQuantity.trim(),
      category: editCategory,
      urgency: editUrgency
    });
    setIsEditing(false);
  };

  const urgencyBadge = {
    high: { color: 'bg-red-100 text-red-700 border-red-200', label: '🔴 Acil' },
    medium: { color: 'bg-amber-100 text-amber-700 border-amber-200', label: '🟡 Normal' },
    low: { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', label: '🟢 Acelesi Yok' }
  };

  if (isEditing) {
    return (
      <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm border border-emerald-200 flex flex-col gap-3 animate-in fade-in">
        <div className="flex flex-col md:flex-row gap-2">
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            className="flex-1 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            autoFocus
          />
          <input
            type="text"
            value={editQuantity}
            onChange={(e) => setEditQuantity(e.target.value)}
            placeholder="Miktar"
            className="w-full md:w-24 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <select
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            className="w-full md:w-32 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-200">
            {(['high', 'medium', 'low'] as UrgencyLevel[]).map(level => (
              <button
                key={level}
                onClick={() => setEditUrgency(level)}
                className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
                  editUrgency === level 
                    ? level === 'high' ? 'bg-red-100 text-red-700' : level === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                    : 'text-gray-500'
                }`}
              >
                {level === 'high' ? 'Acil' : level === 'medium' ? 'Normal' : 'Acelesi Yok'}
              </button>
            ))}
          </div>
          
          <div className="flex gap-2">
            <button onClick={() => setIsEditing(false)} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors">
              <X size={18} />
            </button>
            <button onClick={handleSave} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
              <Check size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(
      "group bg-white p-3 md:p-4 rounded-xl shadow-sm border transition-all flex items-center justify-between gap-3",
      item.isPurchased ? "border-gray-100 bg-gray-50 opacity-60" : "border-gray-100 hover:border-emerald-200 hover:shadow-md"
    )}>
      <div className="flex items-center gap-4 overflow-hidden">
        <div className="relative flex items-center justify-center">
          <input
            type="checkbox"
            checked={item.isPurchased}
            onChange={() => onTogglePurchased(item.id)}
            className="checkbox-animate w-6 h-6 rounded-full border-2 border-gray-300 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0 cursor-pointer appearance-none checked:bg-emerald-500 checked:border-emerald-500 transition-all"
          />
          {item.isPurchased && <Check size={14} className="absolute text-white pointer-events-none" strokeWidth={3} />}
        </div>
        
        <div className="flex flex-col overflow-hidden">
          <span className={clsx(
            "font-medium text-gray-800 truncate transition-all duration-300",
            item.isPurchased && "line-through text-gray-500"
          )}>
            {item.name}
            {item.quantity && <span className="ml-2 text-sm font-normal text-gray-500">({item.quantity})</span>}
          </span>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full border border-gray-200">
              {item.category}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${urgencyBadge[item.urgency].color}`}>
              {urgencyBadge[item.urgency].label}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setIsEditing(true)}
          className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
          title="Düzenle"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Sil"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

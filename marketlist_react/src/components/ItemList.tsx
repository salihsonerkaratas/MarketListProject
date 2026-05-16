
import type { ShoppingItem } from '../interfaces/Item';
import { ItemRow } from './ItemRow';
import { EmptyState } from './EmptyState';

interface ItemListProps {
  items: ShoppingItem[];
  onTogglePurchased: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<ShoppingItem>) => void;
}

export function ItemList({ items, onTogglePurchased, onDelete, onUpdate }: ItemListProps) {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map(item => (
        <ItemRow
          key={item.id}
          item={item}
          onTogglePurchased={onTogglePurchased}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

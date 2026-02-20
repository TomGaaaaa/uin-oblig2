// Component for selve handlelista
import ShoppingItem from "./ShoppingItem"

export default function ShoppingList({items, onToggle, onQtyChange, onDelete}){
  return (
    <ul>
      {items.map((item) => (
        <ShoppingItem key={item.id} item={item} onToggle={onToggle} onQtyChange={onQtyChange} onDelete={onDelete}/>
      ))}
    </ul>
  );
}
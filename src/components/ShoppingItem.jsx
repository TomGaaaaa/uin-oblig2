// Component for hvert vare i listen
export default function ShoppingItem({item, onToggle, onQtyChange, onDelete}) {
  return (
    <li>
      <label>
        <input
          // Lag huk-boks
          type="checkbox"
          checked={item.bought}
          onChange={() => onToggle(item.id)}
        />
        {item.name}
      </label>

      <input
        // Lag antall-boks
        type="number"
        min="1"
        max="99"
        step="1"
        value={item.qty}
        onChange={(e) => onQtyChange(item.id, Math.max(1, parseInt(e.target.value)))}
      />

      {/* Slett-knapp */}
      <button onClick={() => onDelete(item.id)}>
        Slett</button>
    </li>
  );
}
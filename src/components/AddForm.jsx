// Component for form
import {useState} from "react"

export default function AddForm({onAdd}) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState(1);

  // Hva skjer når legg til-knappen trykkes
  const handleSubmit = (e)=>{
    e.preventDefault();
    onAdd(name.trim(), qty);
    setName("");
    setQty(1);
  }

  // Form-oppsett
  return (
    <form onSubmit={handleSubmit}>
      {/* Vare-input*/}
      <label>
        Vare<input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Egg..."
        />
      </label>
      {/* Antall-input*/}
      <label>
        Antall<input
          type="number"
          value={qty}
          onChange={(e) => setQty(Math.max(1, parseInt(e.target.value)))}
          min="1"
          max="99"
          step="1"
        />
      </label>
      {/* Legg til-knappen aktiverer bare om noe er skrivet inn */}
      <button type="submit" disabled={!name.trim()}>
        Legg til vare</button>
    </form>
  );
}
// Importer CSS, componenter og useState
import "./style/oblig2.css"
import AddForm from "./components/AddForm"
import ShoppingList from "./components/ShoppingList"
import {useState} from "react"

function App() {
  // Sett opp liste og forhåndsdefinerte varer
  const productList = [
    {
      id: 0,
      name: "Melk",
      qty: 2,
      bought: false
    },
    {
      id: 1,
      name: "Egg",
      qty: 1,
      bought: true
    }
  ]

  const [items, setItems] = useState(productList)
  
  // Legg til vare; generer ID og plasser på toppen
  const addItem = (name, qty) => {
    const newItem = {id: crypto.randomUUID(), name, qty, bought: false};
    setItems((prev) => [newItem, ...prev]);
  }

  // Slett vare
  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  // Endre kjøp-huk
  const toggleBought = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? {...item, bought: !item.bought} : item
      )
    );
  }

  // Sjekk om kjøpte varer finnes
  const ifBoughtItems = items.some((item) => item.bought);

  // Slett kjøpte varer-knapp
  const clearBought = () => {
    setItems((prev) => prev.filter((item) => !item.bought));
  }

  // Endre antall
  const changeQty = (id, qty) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? {...item, qty} : item))
    );
  }

  // Nettsted-oppsett
  return (
    <main>
      <header>
        <h1>Handleliste</h1>
      </header>

      <AddForm onAdd={addItem}/>

      <ShoppingList items={items} onToggle={toggleBought} onQtyChange={changeQty} onDelete={deleteItem}/>

      {/* Vis "Slett kjøpte varer" knapp om de fins */}
      {ifBoughtItems && (<button onClick={clearBought}>Slett kjøpte varer</button>)}
    </main>
  );
}

export default App
import { useState, useEffect } from "react";
import { initDatabase } from "./rxdb";

import Card from "./components/Cards";

const [db, setDb] = useState(null);
const [cards, setCards] = useState([]);

useEffect(() => {
  async function load() {
    const database = await initDatabase();
    setDb(database);

    const subscription = database.cards.find().$.subscribe((docs) => {
      setCards(docs);
    });

    return () => subscription.unsubscribe();
  }
  load();
}, []);

export default function App() {
  return cards.map((card) => <Card key={card.id} card={card} />);
}

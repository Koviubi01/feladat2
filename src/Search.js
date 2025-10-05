import React, { useState, useEffect } from "react";

export default function Search({ items }) {
  const [filter, setFilter] = useState("");
  const [filteredItems, setFilteredItems] = useState(items);

  useEffect(() => {
    const lower = filter.toLowerCase();
    setFilteredItems(
      items.filter((item) => item.toLowerCase().includes(lower))
    );
  }, [filter, items]);

  return (
    <div>
      <input
        type="text"
        placeholder="Szűrés..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px", width: "200px" }}
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

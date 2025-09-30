// components/CardList.jsx
import React, { useEffect, useState } from "react";
import { Card } from "./Card";

export const CardList = ({ title, apiEndpoint }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(apiEndpoint)
      .then(res => res.json())
      .then(data => setItems(data.results))
      .catch(err => console.error(err));
  }, [apiEndpoint]);

  return (
    <div className="mb-5">
      <h2 className="mb-3">{title}</h2>
      <div className="d-flex gap-3">
        {items.map(item => (
          <Card key={item.uid} name={item.name} uid={item.uid} type={title.toLowerCase()} />
        ))}
      </div>
    </div>
  );
};

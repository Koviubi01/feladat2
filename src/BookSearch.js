import React from "react";
import Search from "./Search";

export default function BookSearch() {
  const books = [
    "Egri csillagok",
    "A Gyűrűk Ura",
    "Harry Potter",
    "A kis herceg",
    "Pál utcai fiúk",
    "Dűne"
  ];

  return (
    <div>
      <h2>Könyv kereső</h2>
      <Search items={books} />
    </div>
  );
}

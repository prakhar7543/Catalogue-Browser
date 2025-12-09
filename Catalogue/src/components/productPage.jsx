import React from "react";
import Card from "./card";

export default function ProductPage({ data }) {
  return (
    <div className="productContainer">
      {data && data.map((item, idx) => <Card key={idx} item={item} />)}
    </div>
  );
}

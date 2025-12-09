import React from "react";

export default function Card({ item }) {
  return (
    <div className="cardContainer">
      <div className="image">
        <img src={item.image} alt="item-pic" />
      </div>
      <div className="description">
        <p className="title">{item.title}</p>
        <p style={{marginTop: 'unset'}}>${item.price}</p>
      </div>
    </div>
  );
}

import React from "react";

function Card({ card, handleChoice, flipped, disabled }) {

  const handleClick = () => {
    if (!disabled) {
      handleChoice(card);
    }
  };

  return (
    <div className={`card ${flipped ? "flipped" : ""}`}>
      <div className="card-inner">

        <div className="front">
          {card.symbol}
        </div>

        <div
          className="back"
          onClick={handleClick}
        >
          ✨
        </div>

      </div>
    </div>
  );
}

export default Card;
import React from "react";
import Card from "./Card";

function GameBoard({
  cards,
  handleChoice,
  choiceOne,
  choiceTwo,
  disabled,
}) {
  return (
    <div className="grid">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          handleChoice={handleChoice}
          flipped={
            card === choiceOne ||
            card === choiceTwo ||
            card.matched
          }
          disabled={disabled}
        />
      ))}
    </div>
  );
}

export default GameBoard;
import { useEffect, useState } from "react";
import symbols from "./data/cards";
import GameBoard from "./components/GameBoard";
import "./App.css";

function App() {
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [time, setTime] = useState(0);

  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);

  const [disabled, setDisabled] = useState(false);

  const shuffleCards = () => {
    const shuffledCards = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol) => ({
        symbol,
        id: Math.random(),
        matched: false,
      }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
    setTime(0);
  };

  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);

      if (choiceOne.symbol === choiceTwo.symbol) {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.symbol === choiceOne.symbol
              ? { ...card, matched: true }
              : card
          )
        );

        resetTurn();
      } else {
        setTimeout(() => {
          resetTurn();
        }, 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns((prev) => prev + 1);
    setDisabled(false);
  };

  useEffect(() => {
    shuffleCards();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const won =
    cards.length > 0 &&
    cards.every((card) => card.matched);

  return (
    <div className="container">

      <h1 className="title">
        🧠 Memory Master
      </h1>

      <div className="stats">
        <div>
          <h3>🎯 Moves</h3>
          <p>{turns}</p>
        </div>

        <div>
          <h3>⏳ Time</h3>
          <p>{time}s</p>
        </div>
      </div>

      <button
        className="restart"
        onClick={shuffleCards}
      >
        🔄 New Game
      </button>

      <GameBoard
        cards={cards}
        handleChoice={handleChoice}
        choiceOne={choiceOne}
        choiceTwo={choiceTwo}
        disabled={disabled}
      />

      {won && (
        <div className="winner">
          <h2>🏆 Congratulations!</h2>
          <p>You Won The Game</p>
          <p>Moves: {turns}</p>
          <p>Time: {time}s</p>
        </div>
      )}

    </div>
  );
}

export default App;
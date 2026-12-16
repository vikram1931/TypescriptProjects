import type { JSX } from "react";

/*
CHALLENGE: Try to type startNewGame
SYNTAX: prop: (parameters) => returnType
*/
type NewGameButtonProps = {
  readonly isGameOver: boolean;
  readonly startNewGame: () => void;
};
export default function NewGameButton({
  isGameOver,
  startNewGame,
}: NewGameButtonProps): JSX.Element | null {
  if (!isGameOver) {
    return null;
  } else {
    return (
      <button className="new-game" onClick={startNewGame}>
        New Game
      </button>
    );
  }
}

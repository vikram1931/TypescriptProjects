import { clsx } from "clsx";
import type { JSX } from "react";

type WordLettersProps = {
  readonly currentWord: string;
  readonly guessedLetters: string[];
  readonly isGameLost: boolean;
};
export default function WordLetters({
  currentWord,
  guessedLetters,
  isGameLost,
}: WordLettersProps): JSX.Element {
  return (
    <section className="word">
      {currentWord
        .split("")
        .map((letter: string, index: number): JSX.Element => {
          const shouldRevealLetter: boolean =
            isGameLost || guessedLetters.includes(letter);
          const letterClassName: string = clsx(
            isGameLost && !guessedLetters.includes(letter) && "missed-letter",
          );
          return (
            <span key={index} className={letterClassName}>
              {shouldRevealLetter ? letter.toUpperCase() : ""}
            </span>
          );
        })}
    </section>
  );
}

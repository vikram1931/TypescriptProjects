import { clsx } from "clsx";
import type { JSX } from "react";
import type { Language } from "../languages";

type LanguageChipsProps = {
  readonly languages: Language[];
  readonly wrongGuessCount: number;
};
export default function LanguageChips({
  languages,
  wrongGuessCount,
}: LanguageChipsProps): JSX.Element {
  const languageElements: JSX.Element[] = languages.map(
    (lang: Language, index: number): JSX.Element => {
      const isLanguageLost: boolean = index < wrongGuessCount;
      type omitName = Omit<Language, "name">;
      const styles: omitName = {
        backgroundColor: lang.backgroundColor,
        color: lang.color,
      };
      const className: string = clsx("chip", isLanguageLost && "lost");
      return (
        <span className={className} style={styles} key={lang.name}>
          {lang.name}
        </span>
      );
    },
  );

  return <section className="language-chips">{languageElements}</section>;
}

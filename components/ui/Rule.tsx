export type RuleTone = "line" | "gold";
export type RuleWeight = "hairline" | "medium" | "heavy" | "bold";

const weightClass: Record<RuleWeight, string> = {
  hairline: "border-t",
  medium: "border-t-2",
  heavy: "border-t-4",
  bold: "border-t-8",
};

export function Rule({
  tone = "line",
  weight = "hairline",
}: {
  tone?: RuleTone;
  weight?: RuleWeight;
}) {
  const color = tone === "gold" ? "border-gold" : "border-line";
  return (
    <hr className={`m-0 w-full border-0 ${weightClass[weight]} ${color}`} />
  );
}

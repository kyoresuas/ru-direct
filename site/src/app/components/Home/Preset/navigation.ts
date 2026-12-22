/**
 * Перейти к первому или последнему варианту в группе
 */
export const handleRadioKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
  if (event.key !== "Home" && event.key !== "End") return;

  const inputs = event.currentTarget.querySelectorAll<HTMLInputElement>(
    'input[type="radio"]',
  );
  const target = inputs[event.key === "Home" ? 0 : inputs.length - 1];

  event.preventDefault();
  target?.focus();
  target?.click();
};

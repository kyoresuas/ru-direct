"use client";

import Icon from "@/app/components/Icon";
import type { ICopyButtonProps } from "@/types/ui";
import { useEffect, useRef, useState } from "react";

/**
 * Копирование в буфер обмена
 */
const CopyButton: React.FC<ICopyButtonProps> = ({
  label,
  text,
  className = "btn",
  icon,
  disabled,
  mobileShare,
}) => {
  const [message, setMessage] = useState("");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /**
   * Скопировать текст
   */
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        typeof text === "function" ? text() : text,
      );
      setMessage("Скопировано");
    } catch {
      setMessage("Не удалось скопировать");
    }

    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 1800);
  };

  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={copy}
      aria-label={label}
      title={label}
      data-feedback={message || undefined}
    >
      {mobileShare && <Icon name="share" />}
      {icon && (
        <Icon
          name={
            icon === "copy" && message === "Скопировано" ? "checkmark" : icon
          }
        />
      )}
      <span aria-live="polite">{message || label}</span>
    </button>
  );
};

export default CopyButton;

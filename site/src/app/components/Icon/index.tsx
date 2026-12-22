import type { IIconProps } from "@/types/ui";

/**
 * Иконка из SVG-спрайта
 */
const Icon: React.FC<IIconProps> = ({ name }) => (
  <svg className="icon" aria-hidden="true">
    <use href={`#${name}`} />
  </svg>
);

export default Icon;

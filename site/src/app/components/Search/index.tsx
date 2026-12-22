import Icon from "@/app/components/Icon";
import type { ISearchProps } from "@/types/ui";

/**
 * Поиск по списку
 */
const Search: React.FC<ISearchProps> = ({
  id,
  label,
  value,
  controls,
  placeholder,
  onChange,
}) => (
  <label className="search">
    <Icon name="search" />
    <input
      id={id}
      type="search"
      placeholder={placeholder}
      aria-label={label ?? placeholder}
      aria-controls={controls}
      autoComplete="off"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);

export default Search;

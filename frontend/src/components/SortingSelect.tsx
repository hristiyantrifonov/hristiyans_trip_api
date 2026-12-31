export type SortingOption = "name-asc" | "name-desc" | "rating-desc" | "rating-asc";

interface SortingSelectProps {
  value: SortingOption;
  disabled: boolean;
  onChange: (value: SortingOption) => void;
}

export default function SortingSelect({ value, disabled, onChange }: SortingSelectProps) {
  return (
    <label>
      <span className="sort-label">Sort by </span>
      <select
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value as SortingOption)}
      >
        <option value="name-asc">Name (A–Z)</option>
        <option value="name-desc">Name (Z–A)</option>
        <option value="rating-desc">Highest rated</option>
        <option value="rating-asc">Lowest rated</option>
      </select>
    </label>
  );
}
interface SearchProps {
  value: string;
  onChange: (text: string) => void;
}

export default function SearchBar({ value, onChange }: SearchProps) {
  return (
    <input
      placeholder="Tìm kiếm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

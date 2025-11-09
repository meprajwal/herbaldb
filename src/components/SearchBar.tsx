import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Search by ailment (cough, fever, headache)..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-10 pr-4 py-5 border-2 border-border focus:border-primary rounded-lg"
        />
      </div>
      <p className="text-xs text-muted-foreground mt-2 text-center">
        Try: nausea, inflammation, anxiety, digestive, cold
      </p>
    </div>
  );
};

export default SearchBar;

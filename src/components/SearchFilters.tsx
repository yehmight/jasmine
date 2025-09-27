import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";

interface SearchFiltersProps {
  onSearch: (query: string) => void;
  onCategoryFilter: (category: string) => void;
  onPriceFilter: (minPrice: number, maxPrice: number) => void;
}

const SearchFilters = ({ onSearch, onCategoryFilter, onPriceFilter }: SearchFiltersProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "luxury", label: "Luxury" },
    { value: "budget", label: "Budget" },
    { value: "1-bedroom", label: "1 Bedroom" },
    { value: "2-bedroom", label: "2+ Bedrooms" },
  ];

  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "0-100", label: "$0 - $100" },
    { value: "100-200", label: "$100 - $200" },
    { value: "200-400", label: "$200 - $400" },
    { value: "400+", label: "$400+" },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    onCategoryFilter(category);
  };

  const handlePriceChange = (range: string) => {
    setPriceRange(range);
    if (range === "all") {
      onPriceFilter(0, Infinity);
    } else if (range === "0-100") {
      onPriceFilter(0, 100);
    } else if (range === "100-200") {
      onPriceFilter(100, 200);
    } else if (range === "200-400") {
      onPriceFilter(200, 400);
    } else if (range === "400+") {
      onPriceFilter(400, Infinity);
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border p-6 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-lg">Search & Filters</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search apartments..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Filter */}
        <Select value={selectedCategory} onValueChange={handleCategoryChange}>
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Price Filter */}
        <Select value={priceRange} onValueChange={handlePriceChange}>
          <SelectTrigger>
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            {priceRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default SearchFilters;
import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Clock, TrendingUp, X } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { localiseProductName, productTypeName } from "@shared/productTypeNames";

interface EnhancedSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSearchCommit?: (value: string) => void;
  placeholder?: string;
}

export default function EnhancedSearch({ value, onChange, onSearchCommit, placeholder }: EnhancedSearchProps) {
  const { i18n } = useTranslation();
  const [, setLocation] = useLocation();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [debouncedValue, setDebouncedValue] = useState(value);
  const searchRef = useRef<HTMLDivElement>(null);

  // Popular searches (could be fetched from backend in the future)
  const popularSearches = ["Waters", "Vials", "Caps & Septa", "Syringes", "PEEK tubing", "C18", "HILIC"];

  // Load search history from localStorage
  useEffect(() => {
    const history = localStorage.getItem("searchHistory");
    if (history) {
      try {
        setSearchHistory(JSON.parse(history));
      } catch (e) {
        console.error("Failed to parse search history", e);
      }
    }
  }, []);

  // Save search to history
  const saveToHistory = (term: string) => {
    if (!term.trim()) return;
    
    const newHistory = [term, ...searchHistory.filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem("searchHistory", JSON.stringify(newHistory));
  };

  // Debounce value for suggestions only
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, 300); // 300ms debounce delay for suggestions

    return () => clearTimeout(timer);
  }, [value]);

  // Get search suggestions
  const { data: suggestions } = trpc.products.list.useQuery(
    {
      search: debouncedValue,
      pageSize: 5,
    },
    {
      enabled: value.length >= 2 && showSuggestions,
    }
  );

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (newValue: string) => {
    onChange(newValue);
    setShowSuggestions(true);
  };

  const commitSearch = (term: string) => {
    const normalized = term.trim();
    if (!normalized) return;
    onChange(normalized);
    saveToHistory(normalized);
    onSearchCommit?.(normalized);
    setShowSuggestions(false);
  };

  const handleSelectSuggestion = (term: string) => {
    commitSearch(term);
  };

  const handleSelectProduct = (slug: string) => {
    setShowSuggestions(false);
    setLocation(`/products/${slug}`);
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("searchHistory");
  };

  const handleRemoveHistoryItem = (term: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newHistory = searchHistory.filter(h => h !== term);
    setSearchHistory(newHistory);
    localStorage.setItem("searchHistory", JSON.stringify(newHistory));
  };

  return (
    <div ref={searchRef} className="relative flex-1">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          role="combobox"
          aria-expanded={showSuggestions}
          aria-controls="catalog-search-suggestions"
          aria-autocomplete="list"
          onKeyDown={(e) => {
            if (e.key === "Enter" && value.trim()) {
              commitSearch(value);
            }
            if (e.key === "Escape") {
              setShowSuggestions(false);
            }
          }}
          className="pl-10"
        />
      </div>

      {/* Example chips: turn a technical description or USP class into a search */}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground">Try:</span>
        {["C18 2.1x100mm 1.7um", "USP L1"].map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => commitSearch(example)}
            className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground hover:border-primary hover:text-foreground"
          >
            {example}
          </button>
        ))}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <Card id="catalog-search-suggestions" role="listbox" className="absolute top-full mt-2 w-full z-50 max-h-96 overflow-y-auto shadow-lg">
          <div className="p-4 space-y-4">
            {/* Search History */}
            {searchHistory.length > 0 && !value && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    Recent searches
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearHistory}
                    className="h-6 text-xs"
                  >
                    Clear
                  </Button>
                </div>
                <div className="space-y-1">
                  {searchHistory.map((term, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer group"
                      onClick={() => handleSelectSuggestion(term)}
                    >
                      <span className="text-sm">{term}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => handleRemoveHistoryItem(term, e)}
                        className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Searches */}
            {!value && (
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-2">
                  <TrendingUp className="w-4 h-4" />
                  Quick searches
                </div>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((term, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                      onClick={() => handleSelectSuggestion(term)}
                    >
                      {term}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Product Suggestions */}
            {value.length >= 2 && suggestions && suggestions.products.length > 0 && (
              <div>
                <div className="text-sm font-medium text-muted-foreground mb-2">
                  Product suggestions ({suggestions.total})
                </div>
                <div className="space-y-1">
                  {suggestions.products.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                      onClick={() => handleSelectProduct(product.slug)}
                    >
                      <img
                        src={product.imageUrl || "/images/hplc-column-placeholder.png"}
                        alt={product.name || product.productId}
                        className="w-12 h-12 object-contain"
                        onError={(e) => {
                          e.currentTarget.src = "/images/hplc-column-placeholder.png";
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {product.brand}
                          </Badge>
                          <span className="text-sm font-medium truncate">
                            {product.partNumber || product.productId}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {localiseProductName(product.name, i18n.language)}{product.category ? ` · ${productTypeName(product.category, i18n.language)}` : ''}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {suggestions.total > 5 && (
                  <div className="text-center mt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        commitSearch(value);
                      }}
                    >
                      View all {suggestions.total} matches
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* No Results */}
            {value.length >= 2 && suggestions && suggestions.products.length === 0 && (
              <div className="text-center py-4 text-sm text-muted-foreground">
                No matching active products found. Try a full or punctuation-free part number, a manufacturer, a category such as Vials, or a broader verified specification range.
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

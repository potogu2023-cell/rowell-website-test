import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { trpc } from "@/lib/trpc";
import { ChevronDown, ChevronRight, FolderTree, ListFilter } from "lucide-react";
import { categoryName } from "@shared/categoryNames";

interface Category {
  id: number;
  name: string;
  nameEn: string | null;
  slug: string;
  parentId: number | null;
  level: number;
  displayOrder: number | null;
  isVisible: number;
  description: string | null;
  icon: string | null;
  createdAt: Date;
  updatedAt: Date;
  productCount?: number;
}

interface CategoryNavProps {
  onCategorySelect?: (categoryId: number | null) => void;
  selectedCategoryId?: number | null;
}

const sortCategories = (categories: Category[]) =>
  [...categories].sort(
    (left, right) =>
      (left.displayOrder ?? Number.MAX_SAFE_INTEGER) -
        (right.displayOrder ?? Number.MAX_SAFE_INTEGER) ||
      left.name.localeCompare(right.name)
  );

export default function CategoryNav({ onCategorySelect, selectedCategoryId }: CategoryNavProps) {
  const [, setLocation] = useLocation();
  const { t, i18n } = useTranslation();
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set());
  const { data: allCategories, isLoading } = trpc.category.getWithProductCount.useQuery();

  const activeCategories = useMemo(
    () =>
      (allCategories || []).filter(
        (category: Category) => category.isVisible === 1 && Number(category.productCount || 0) > 0
      ),
    [allCategories]
  );

  const topCategories = useMemo(
    () => sortCategories(activeCategories.filter((category) => category.parentId === null)),
    [activeCategories]
  );

  const childrenByParent = useMemo(() => {
    const grouped = new Map<number, Category[]>();
    activeCategories.forEach((category) => {
      if (category.parentId === null) return;
      const children = grouped.get(category.parentId) || [];
      children.push(category);
      grouped.set(category.parentId, children);
    });
    grouped.forEach((children, parentId) => grouped.set(parentId, sortCategories(children)));
    return grouped;
  }, [activeCategories]);

  // Keyed by slug: the recorded name is the fallback, not the lookup key, so a
  // renamed category keeps its label instead of dropping back to Chinese.
  const getLabel = (category: Category) =>
    categoryName(category.slug, i18n.language, category);

  const selectCategory = (category: Category | null) => {
    if (!category) {
      onCategorySelect?.(null);
      if (!onCategorySelect) setLocation("/products");
      return;
    }

    onCategorySelect?.(category.id);
    if (!onCategorySelect) setLocation(`/products?category=${encodeURIComponent(category.slug)}`);
  };

  const toggleCategory = (categoryId: number) => {
    setExpandedCategories((current) => {
      const next = new Set(current);
      if (next.has(categoryId)) next.delete(categoryId);
      else next.add(categoryId);
      return next;
    });
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm" aria-busy="true">
        <div className="mb-4 h-5 w-40 animate-pulse rounded bg-slate-200" />
        <div className="space-y-3">
          {["w-full", "w-4/5", "w-11/12", "w-3/4"].map((width, index) => (
            <div key={`${width}-${index}`} className={`h-8 animate-pulse rounded bg-slate-100 ${width}`} />
          ))}
        </div>
      </div>
    );
  }

  if (topCategories.length === 0) return null;

  const renderCategory = (category: Category, level = 0) => {
    const children = childrenByParent.get(category.id) || [];
    const hasChildren = children.length > 0;
    const isExpanded = expandedCategories.has(category.id);
    const isSelected = selectedCategoryId === category.id;
    const label = getLabel(category);

    return (
      <div key={category.id}>
        <div
          className={`flex items-center gap-1 rounded-lg transition-colors ${
            isSelected ? "bg-primary/10 text-primary" : "text-slate-700 hover:bg-slate-50"
          } ${level > 0 ? "ml-4" : ""}`}
        >
          <button
            type="button"
            onClick={() => selectCategory(category)}
            aria-current={isSelected ? "page" : undefined}
            className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2.5 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
          >
            {category.icon ? (
              <img src={category.icon} alt="" aria-hidden="true" className="h-5 w-5 shrink-0 object-contain" />
            ) : (
              <span className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span className={`min-w-0 flex-1 truncate ${level === 0 ? "font-medium" : ""}`}>{label}</span>
            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs tabular-nums text-slate-500">
              {category.productCount}
            </span>
          </button>
          {hasChildren && (
            <button
              type="button"
              onClick={() => toggleCategory(category.id)}
              aria-label={`${isExpanded ? t('categoryNav.collapse') : t('categoryNav.expand')} ${label}`}
              aria-expanded={isExpanded}
              className="mr-1 rounded-md p-2 text-slate-500 hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1 border-l border-slate-200 pl-1" aria-label={t('categoryNav.subcategories', { label })}>
            {children.map((child) => renderCategory(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" aria-label={t('categoryNav.aria_label')}>
      <div className="mb-3 flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <FolderTree className="h-4 w-4 text-primary" aria-hidden="true" />
            <h2>{t('categoryNav.title')}</h2>
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500">{t('categoryNav.note')}</p>
        </div>
        <ListFilter className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
      </div>

      <button
        type="button"
        onClick={() => selectCategory(null)}
        className={`mb-2 flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          selectedCategoryId === null ? "bg-primary text-primary-foreground" : "text-slate-700 hover:bg-slate-50"
        }`}
        aria-current={selectedCategoryId === null ? "page" : undefined}
      >
        <ListFilter className="h-4 w-4" aria-hidden="true" />
        <span className="flex-1">{t('categoryNav.all_lines')}</span>
      </button>

      <div className="space-y-1">{topCategories.map((category) => renderCategory(category))}</div>
    </nav>
  );
}

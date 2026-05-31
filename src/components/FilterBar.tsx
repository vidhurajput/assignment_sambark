import { Category, SortOption } from '../types';

type FilterBarProps = {
  categories: Category[];
  selectedCategoryId: number | null;
  sort: SortOption;
  onCategoryChange: (categoryId: number | null) => void;
  onSortChange: (sort: SortOption) => void;
};

export const FilterBar = ({
  categories,
  selectedCategoryId,
  sort,
  onCategoryChange,
  onSortChange,
}: FilterBarProps) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-48 flex-col gap-2">
          <h2 className="text-sm font-semibold text-slate-900">Filter by categories</h2>
          <select
            id="category"
            value={selectedCategoryId ?? ''}
            onChange={(event) => {
              const raw = event.target.value;

              if (!raw) {
                onCategoryChange(null);
                return;
              }

              const next = Number(raw);
              onCategoryChange(Number.isFinite(next) && next > 0 ? next : null);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-300 focus:ring"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex min-w-48 flex-col gap-2">
          <label htmlFor="sort" className="text-sm font-semibold text-slate-900">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-300 focus:ring"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
          </select>
        </div>
      </div>
    </section>
  );
};

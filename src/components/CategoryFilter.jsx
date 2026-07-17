export default function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.value)}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            activeCategory === category.value
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/50'
              : 'glass-sm text-text-muted hover:text-primary hover:bg-white/15'
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

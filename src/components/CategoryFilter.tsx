import React from 'react';

interface CategoryFilterProps {
  categories: { name: string; icon: string }[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <div className="bg-white py-4 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => onCategoryChange(category.name)}
              className={`flex-shrink-0 flex flex-col items-center space-y-1 px-4 py-2 rounded-lg transition-all ${
                selectedCategory === category.name
                  ? 'bg-emerald-100 text-emerald-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className="text-2xl">{category.icon}</span>
              <span className="text-sm font-medium whitespace-nowrap">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
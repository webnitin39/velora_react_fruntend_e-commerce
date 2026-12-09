
const FilterSidebar = ({
    categories,
    selectedCategory,
    setSelectedCategory,
    maxPrice,
    setMaxPrice
}) => {
    return (
        <aside className="bg-white rounded-xl p-5 shadow-sm h-fit">

            <h2 className="text-xl font-bold text-brand-navy mb-5">
                Filters
            </h2>

            {/* Category Filter */}
            <div className="mb-8">
                <h3 className="font-semibold text-brand-navy mb-4">
                    Categories
                </h3>

                <div className="space-y-3">
                    {categories.map(category => (
                        <label
                            key={category}
                            className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer capitalize"
                        >
                            {/* <input
                     type="radio"
                    name="category"
                  onChange={() => setSelectedCategory(category)}
                   checked={selectedCategory === category}
                  className="accent-brand-navy"
                       /> */}
                            <input
                                type="radio"
                                name="category"
                                value={category}
                                checked={selectedCategory === category}
                                onChange={() => setSelectedCategory(category)}
                                className="accent-brand-navy w-4 h-4 shrink-0"
                            />

                            {category === 'all'
                                ? 'All Products'
                                : category.replaceAll('-', ' ')}
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Filter */}
            <div>
                <h3 className="font-semibold text-brand-navy mb-4">
                    Maximum Price
                </h3>

                <input
                    type="range"
                    min="0"
                    max="2000"
                    step="50"
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-brand-navy cursor-pointer"
                />

                <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>$0</span>
                    <span className="font-semibold text-brand-navy">
                        ${maxPrice}
                    </span>
                </div>
            </div>

            {/* Reset Filter */}
            <button
                onClick={() => {
                    setSelectedCategory('all')
                    setMaxPrice(2000)
                }}
                className="w-full mt-7 py-2.5 border border-brand-navy text-brand-navy rounded-lg hover:bg-brand-navy hover:text-white transition"
            >
                Reset Filters
            </button>

        </aside>
    )
}

export default FilterSidebar


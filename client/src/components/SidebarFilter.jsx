import React, { useState } from 'react';

function SidebarFilter() {
    const [category, setCategory] = useState('');
    // In a real app, you would have state for other filters like price range

    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
        // You would then call a function passed from HomePage to filter products
    };

    return (
        <aside className="w-64 p-4 bg-gray-100 rounded-lg shadow-md mr-6 hidden md:block">
            <h3 className="text-xl font-bold mb-4">Filters</h3>

            {/* Category Filter */}
            <div className="mb-6">
                <h4 className="font-semibold mb-2">Category</h4>
                <select
                    value={category}
                    onChange={handleCategoryChange}
                    className="w-full p-2 border rounded"
                >
                    <option value="">All Categories</option>
                    <option value="Pottery">Pottery</option>
                    <option value="Textiles">Textiles</option>
                    <option value="Jewelry">Jewelry</option>
                    <option value="Woodcraft">Woodcraft</option>
                </select>
            </div>

            {/* You can add more filters here, like price, rating, etc. */}
        </aside>
    );
}

export default SidebarFilter;
import { useState } from 'react'
import './App.css'

// Product data
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
]

// Product List Component
function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="no-results">No products found</p>
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Price:</strong> ₹{product.price}</p>
        </div>
      ))}
    </div>
  )
}

// Main App Component
function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))]

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="app-container">
      <header>
        <h1>🛍️ Product Search & Filter</h1>
      </header>

      <div className="controls">
        {/* Search Input */}
        <div className="search-section">
          <label htmlFor="search">Search Products:</label>
          <input
            id="search"
            type="text"
            placeholder="Search by product name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Category Filter */}
        <div className="filter-section">
          <label>Filter by Category:</label>
          <div className="category-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Display */}
      <main>
        <div className="results-info">
          <p>Showing {filteredProducts.length} product(s)</p>
        </div>
        <ProductList products={filteredProducts} />
      </main>
    </div>
  )
}

export default App

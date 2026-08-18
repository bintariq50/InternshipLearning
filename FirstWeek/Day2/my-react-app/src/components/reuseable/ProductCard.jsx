import "./ProductCard.css";

export default function ProductCard({ product }) {
    return (
        <div className="product-card">

            {/* Product Image */}
            <img
                src={product.thumbnail}
                alt={product.title}
                className="product-image"
            />

            {/* Basic Information */}
            <div className="product-content">
                <h2>{product.title}</h2>

                <div className="product-info">
                    <p><strong>Category:</strong> {product.category}</p>
                    <p><strong>Brand:</strong> {product.brand}</p>
                    <p><strong>Price:</strong> ${product.price}</p>
                    <p><strong>Rating:</strong> ⭐ {product.rating}</p>


                </div>

                {/* Tags */}
                <div className="tags">
                    <strong>Tags:</strong>

                    {product.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                    ))}
                </div>

            </div>
        </div>
    );
}
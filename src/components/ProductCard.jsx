import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({product}) {
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100">

        <img
          src={product.image}
          className="card-img-top"
        />

        <div className="card-body">
          <h5>{product.name}</h5>
          <p>₹ {product.price}</p>

          <Link to={`/product/${product._id}`} className="btn btn-primary">
            View
          </Link>

        </div>
      </div>
    </div>
  )
}

export default ProductCard
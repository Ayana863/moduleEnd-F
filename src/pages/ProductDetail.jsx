import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/api';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slice/cartSlice';
import { Row, Col, Image, Button, Form } from 'react-bootstrap';

function ProductDetail ()  {
  const { id } = useParams()
  const [product, setProduct] = useState({})
  const [quantity, setQuantity] = useState(1)
  const dispatch = useDispatch()

  const navigate = useNavigate()

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await API.get(`/products/${id}`)
      setProduct(data)
    }
    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    dispatch(addToCart({ product: product._id, name: product.name, image: product.image, quantity, price: product.price }));
    alert('Added to cart!')
  };

  const goBackHome = () => {
    navigate('/')
  }

  return (
    <div className="container mt-4">
      
      <Button variant="secondary" className="mb-3" onClick={goBackHome}>
        &larr; Back to Home
      </Button>

      <Row>
        <Col md={6}>
          <Image src={product.image} alt={product.name} fluid />
        </Col>
        <Col md={6}>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <h4>${product.price}</h4>
          <Form.Control 
            type="number" 
            min="1" 
            value={quantity} 
            onChange={e => setQuantity(Number(e.target.value))} 
            className="mb-3" 
          />
          <Button variant="success" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </Col>
      </Row>
    </div>
  )
}

export default ProductDetail
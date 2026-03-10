import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import API from '../api/api';
import { setProducts } from '../redux/slice/productSlice';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
function Home ()  {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.productList)

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await API.get('/products')
      dispatch(setProducts(data))
    }
    fetchProducts()
  }, [dispatch])

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Products</h2>
      <Row>
        {products.map(p => (
          <Col key={p._id} sm={12} md={6} lg={4} xl={3} className="mb-4">
            <Card className="h-100 shadow-sm">
          <Card.Img variant="top" src={p.image} height="200" style={{ objectFit: 'cover' }} />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{p.name}</Card.Title>
                <Card.Text className="flex-grow-1">{p.description?.substring(0, 50)}...</Card.Text>
                <h5>${p.price}</h5>
                <Link to={`/product/${p._id}`}>
                  <Button variant="primary" className="mt-auto w-100">View Product</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default Home
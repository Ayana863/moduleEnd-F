import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Row, Col, ListGroup, Image, Button } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { removeFromCart } from '../redux/slice/cartSlice';

function Cart() {

  const cartItems = useSelector((state) => state.cart.cartItems || [])
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const handleRemove = (_id) => {
    dispatch(removeFromCart(_id))
  }

  const goBackHome = () => {
    navigate('/home')
  }

  return (
    <div className="container mt-4">

      <h2>Shopping Cart</h2>

      <Button
        variant="secondary"
        className="mb-3"
        onClick={goBackHome}
      >
        ← Back to Home
      </Button>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <Row>

          <Col md={8}>
            <ListGroup>

              {cartItems.map((item) => (

                <ListGroup.Item
                  key={item._id}
                  className="d-flex justify-content-between align-items-center"
                >

                  <div className="d-flex align-items-center">

                    <Image
                      src={item.image}
                      alt={item.name}
                      rounded
                      width="60"
                      height="60"
                      className="me-3"
                    />

                    <span>{item.name}</span>

                  </div>

                  <span>Qty: {item.quantity}</span>

                  <span>${(item.price * item.quantity).toFixed(2)}</span>

                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleRemove(item._id)}
                  >
                    Remove
                  </Button>

                </ListGroup.Item>

              ))}

            </ListGroup>
          </Col>

          <Col md={4}>
            <h4>Total: ${totalPrice.toFixed(2)}</h4>

            <Link to="/checkout">
              <Button variant="primary" className="w-100">
                Proceed to Checkout
              </Button>
            </Link>

          </Col>

        </Row>
      )}

    </div>
  )
}

export default Cart
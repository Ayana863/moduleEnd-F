
import React from 'react';
import { Navbar, Container, Nav, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slice/userSlice';

function UserNavbar() {
  const user = useSelector(state => state.user?.userInfo)
  const cartItems = useSelector(state => state.cart?.cartItems || [])
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
      <Container>
        <Navbar.Brand as={Link} to={user?.role === 'admin' ? '/admin' : '/'}>
          {user?.role === 'admin' ? 'Admin Panel' : 'E-Commerce'}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

            {!user && <Nav.Link as={Link} to="/auth">Login / Register</Nav.Link>}

            {user?.role === 'admin' && (
              <>
                <Nav.Link as={Link} to="/admin">Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/admin/add">Add Product</Nav.Link>
                <Nav.Link as={Link} to="/admin/products">Products</Nav.Link>
                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </>
            )}

            {user?.role === 'user' && (
              <>
                <Nav.Link as={Link} to="/home">Home</Nav.Link>
                <Nav.Link as={Link} to="/cart">
                  Cart{' '}
                  <Badge bg="secondary">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </Badge>
                </Nav.Link>
                <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
              </>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default UserNavbar
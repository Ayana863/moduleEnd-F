import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

 function AdminNavbar() {
  const navigate = useNavigate()

  function handleLogout() {
    // Remove user data from localStorage
    localStorage.removeItem("token")
    localStorage.removeItem("user")

    // Redirect to login/register page
    navigate("/")
  }

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand>Admin Panel</Navbar.Brand>

        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/admin">Dashboard</Nav.Link>
          <Nav.Link as={Link} to="/admin/add">Add Product</Nav.Link>
          <Nav.Link as={Link} to="/admin/products">Products</Nav.Link>
          <Nav.Link onClick={handleLogout} style={{ cursor: "pointer" }}>
            Logout
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}
export default AdminNavbar
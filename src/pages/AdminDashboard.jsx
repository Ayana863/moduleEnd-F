import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import API from "../api/api";
import AdminNavbar from "../components/AdminNavbar";

function AdminDashboard  () {

  const [productCount, setProductCount] = useState(0)

  const fetchProducts = async () => {
    const { data } = await API.get("/products")
    setProductCount(data.length)
  };

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <>
      <AdminNavbar />

      <Container className="mt-4">

        <h2 className="mb-4">Admin Dashboard</h2>

        <Row>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Total Products</Card.Title>
                <h3>{productCount}</h3>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Add Product</Card.Title>
                <Link to="/admin/add">
                  <Button variant="primary">Add Product</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Manage Products</Card.Title>
                <Link to="/admin/products">
                  <Button variant="dark">View Products</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>

        </Row>

      </Container>
    </>
  )
}

export default AdminDashboard
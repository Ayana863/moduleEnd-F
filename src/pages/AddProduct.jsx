import React, { useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom"
import API from "../api/api"
import AdminNavbar from "../components/AdminNavbar";

function AddProduct()  {

  const navigate = useNavigate()

  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    description: ""
  })

const handleSubmit = async (e) => {
  e.preventDefault()

  try {

    const token = localStorage.getItem("token")

    await API.post(
      "/products",
      product,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Product added successfully")

    navigate("/admin/products")

  } catch (err) {

    console.log(err);
    alert("Failed to add product")

  }
};
  return (
    <>
      <AdminNavbar />

      <Container className="mt-4" style={{ maxWidth: "500px" }}>

        <Card className="p-4 shadow">

          <h3 className="mb-3 text-center">Add Product</h3>

          <Form onSubmit={handleSubmit}>

            <Form.Control
              className="mb-3"
              placeholder="Product Name"
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
            />

            <Form.Control
              className="mb-3"
              placeholder="Price"
              type="number"
              onChange={(e) => setProduct({ ...product, price: e.target.value })}
            />

            <Form.Control
              className="mb-3"
              placeholder="Image URL"
              onChange={(e) => setProduct({ ...product, image: e.target.value })}
            />

            <Form.Control
              className="mb-3"
              placeholder="Description"
              onChange={(e) => setProduct({ ...product, description: e.target.value })}
            />

            <Button type="submit" className="w-100">
              Add Product
            </Button>

          </Form>

        </Card>

      </Container>
    </>
  )
}
export default AddProduct
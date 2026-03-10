import React, { useEffect, useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import AdminNavbar from "../components/AdminNavbar";

function EditProduct  ()  {

  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    description: ""
  })

  // Fetch product by ID
  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/products/${id}`)
      setProduct(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProduct()
  }, [])

  // Handle input change
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    })
  }

  // Update product
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      await API.put(`/products/${id}`, product)

      alert("Product Updated Successfully")

      navigate("/admin/products")

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <AdminNavbar />

      <Container className="mt-4" style={{ maxWidth: "500px" }}>

        <Card className="p-4 shadow">

          <h3 className="text-center mb-3">Edit Product</h3>

          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-3">
              <Form.Label>Product Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={product.name}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                name="image"
                value={product.image}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={product.description}
                onChange={handleChange}
              />
            </Form.Group>

            <Button type="submit" className="w-100" variant="success">
              Update Product
            </Button>

          </Form>

        </Card>

      </Container>
    </>
  )
}

export default EditProduct
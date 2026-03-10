import React, { useEffect, useState } from "react";
import { Container, Table, Button, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import API from "../api/api";
import AdminNavbar from "../components/AdminNavbar";

function AdminProducts() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const { data } = await API.get("/products")
      setProducts(data)
    } catch (error) {
      console.log(error)
    }
  }

  async function deleteProduct(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmDelete) return

    try {
      const token = localStorage.getItem("token")
      await API.delete(`/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <AdminNavbar />

      <Container className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Manage Products</h2>

          <Link to="/admin/add">
            <Button variant="success">Add Product</Button>
          </Link>
        </div>

        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map(function (p) {
              return (
                <tr key={p._id}>
                  <td>
                    <Image src={p.image} width="60" height="60" rounded />
                  </td>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>
                    <Link to={`/admin/edit/${p._id}`}>
                      <Button variant="warning" size="sm">
                        Edit
                      </Button>
                    </Link>{" "}
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={function () {
                        deleteProduct(p._id);
                      }}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Container>
    </>
  )
}
export default  AdminProducts
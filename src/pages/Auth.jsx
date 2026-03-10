
import React, { useState } from "react";
import { Container, Form, Button, Row, Col, Card } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/slice/userSlice";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Auth  () {
const [isLogin, setIsLogin] = useState(false)

  const [loginData, setLoginData] = useState({ email: "", password: "" })
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", 
  });

  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  //  LOGIN
const handleLogin = async (e) => {
  e.preventDefault()

  try {
    setLoading(true)

    const res = await API.post("/auth/login", loginData)
    const data = res.data

    // Save token & user info
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))

    dispatch(loginSuccess(data.user))
    // Redirect based on role
if (data.user.role === "admin") {
  navigate("/admin")
} else {
  navigate("/home")
}

  } catch (err) {
    alert(err.response?.data?.message || "Login failed")
  } finally {
    setLoading(false)
  }
}

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await API.post("/auth/register", registerData)

      alert("Registration successful. Please login.")

      // Reset form
      setRegisterData({ name: "", email: "", password: "", role: "user" })
      // switch to login
      setIsLogin(true)
      
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="p-4 shadow rounded">
            <h3 className="text-center mb-4">{isLogin ? "Login" : "Register"}</h3>

            {isLogin ? (
              //  LOGIN FORM
              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="email"
                    placeholder="Email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({ ...loginData, email: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                <Button type="submit" className="w-100 mb-2" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </Button>

                <div className="text-center">
                  Don't have an account?{" "}
                  <span
                    style={{ cursor: "pointer", color: "#0d6efd" }}
                    onClick={() => setIsLogin(false)}
                  >
                    Register
                  </span>
                </div>
              </Form>
            ) : (
              //  REGISTER FORM
              <Form onSubmit={handleRegister}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    placeholder="Name"
                    value={registerData.name}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, name: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control
                    type="email"
                    placeholder="Email"
                    value={registerData.email}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, email: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, password: e.target.value })
                    }
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Role</Form.Label>
                  <Form.Select
                    value={registerData.role}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, role: e.target.value })
                    }
                    required
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </Form.Select>
                </Form.Group>

                <Button
                  variant="success"
                  type="submit"
                  className="w-100 mb-2"
                  disabled={loading}
                >
                  {loading ? "Registering..." : "Register"}
                </Button>

                <div className="text-center">
                  Already have an account?{" "}
                  <span
                    style={{ cursor: "pointer", color: "#0d6efd" }}
                    onClick={() => setIsLogin(true)}
                  >
                    Login
                  </span>
                </div>
              </Form>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
export default Auth
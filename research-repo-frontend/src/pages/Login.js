import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Container, Card, Form, Button } from "react-bootstrap";
import { FaSignInAlt } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Login.css"; // 👈 Add this CSS file

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("scientist", JSON.stringify(res.data.user));

      toast.success("✅ Login successful! Redirecting...", {
        position: "top-center",
        autoClose: 1500,
      });

      setTimeout(() => navigate("/dashboard"), 1800);
    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Login failed.", {
        position: "top-center",
        autoClose: 2500,
      });
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center vh-100">
      <Container>
        <Card className="login-card p-4 shadow-lg border-0 mx-auto">
          <h2 className="text-center text-primary mb-4 fw-bold">
            <FaSignInAlt className="me-2" /> Scientist Login
          </h2>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="rounded-pill shadow-sm"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
                className="rounded-pill shadow-sm"
              />
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              className="w-100 rounded-pill py-2 fw-semibold"
            >
              Login
            </Button>
          </Form>

          <div className="text-center mt-3">
            <p className="text-muted">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-decoration-none text-primary fw-semibold">
                Sign up here
              </Link>
            </p>
          </div>
        </Card>
      </Container>

      {/* Toasts */}
      <ToastContainer />
    </div>
  );
};

export default Login;

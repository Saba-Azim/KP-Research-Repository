import React, { useState } from "react";
import axios from "axios";
import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";
import { FaCloudUploadAlt } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./UploadPaper.css";

const UploadPaper = () => {
  const [paperData, setPaperData] = useState({
    title: "",
    abstract: "",
    category: "",
    year: "",
  });
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setPaperData({ ...paperData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.warning("⚠️ Please select a PDF file before uploading.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("❌ Please log in first.");
        return;
      }

      const formData = new FormData();
      formData.append("title", paperData.title);
      formData.append("abstract", paperData.abstract);
      formData.append("category", paperData.category);
      formData.append("year", paperData.year);
      formData.append("file", file);

      await axios.post("http://localhost:5000/api/paper/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("✅ Paper uploaded successfully!");
      setPaperData({ title: "", abstract: "", category: "", year: "" });
      setFile(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "❌ Upload failed.");
    }
  };

  return (
    <div className="upload-page py-5">
      <Container>
        <Card className="upload-card shadow-lg border-0 p-4">
          <h2 className="text-center mb-4 fw-bold text-primary">
            <FaCloudUploadAlt className="me-2" />
            Upload Research Paper
          </h2>

          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="title">
                  <Form.Label>Paper Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    placeholder="Enter paper title"
                    value={paperData.title}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={3}>
                <Form.Group className="mb-3" controlId="year">
                  <Form.Label>Publication Year</Form.Label>
                  <Form.Control
                    type="number"
                    name="year"
                    placeholder="e.g., 2025"
                    value={paperData.year}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3" controlId="abstract">
              <Form.Label>Abstract</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="abstract"
                placeholder="Write a short abstract..."
                value={paperData.abstract}
                onChange={handleChange}
                required
              />
            </Form.Group>

            {/* Upload area */}
            <div className="upload-area text-center mb-4">
              <label htmlFor="fileUpload" className="upload-box">
                <FaCloudUploadAlt size={50} className="text-primary mb-2" />
                <p className="mb-1 fw-semibold">Click or drag & drop to upload PDF</p>
                <p className="small text-muted">Only .pdf files are allowed</p>
                <Form.Control
                  type="file"
                  id="fileUpload"
                  accept=".pdf"
                  onChange={handleFileChange}
                  hidden
                />
              </label>
              {file && (
                <p className="mt-2 text-success fw-semibold">
                  Selected File: {file.name}
                </p>
              )}
            </div>

            <div className="d-grid">
              <Button type="submit" variant="primary" size="lg" className="rounded-pill">
                Upload Paper
              </Button>
            </div>
          </Form>
        </Card>

        <ToastContainer position="top-center" />
      </Container>
    </div>
  );
};

export default UploadPaper;

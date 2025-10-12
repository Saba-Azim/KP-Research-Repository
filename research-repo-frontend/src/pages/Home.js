import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  InputGroup,
  Button,
  Spinner,
} from "react-bootstrap";
import { FaSearch, FaDownload, FaFileAlt, FaUser, FaCalendarAlt } from "react-icons/fa";
import "./Home.css";

export default function Home() {
  const [search, setSearch] = useState("");
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all papers from backend
  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/paper"); // singular 'paper'
        console.log("📄 Papers Fetched:", res.data);
        setPapers(res.data);
      } catch (err) {
        console.error("❌ Error fetching papers:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPapers();
  }, []);

  // ✅ Search filter (title or author)
  const filteredPapers = papers.filter((paper) =>
    [paper.title, paper.author]
      .filter(Boolean)
      .some((text) => text.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="home-page">
      <section className="hero-section text-center py-5">
        <Container>
          <h1 className="hero-title mb-3 fw-bold text-primary">
            Discover Groundbreaking Research
          </h1>
          <p className="hero-subtitle mb-4 text-muted">
            Explore, download, and share research papers from scientists worldwide.
          </p>

          <InputGroup className="search-bar mx-auto shadow-sm" style={{ maxWidth: "600px" }}>
            <Form.Control
              placeholder="Search research papers or authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button variant="primary">
              <FaSearch />
            </Button>
          </InputGroup>
        </Container>
      </section>

      <Container className="mt-5">
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2 text-muted">Loading research papers...</p>
          </div>
        ) : filteredPapers.length > 0 ? (
          <Row>
            {filteredPapers.map((paper) => (
              <Col key={paper.id} md={4} className="mb-4">
                <Card className="paper-card shadow-sm border-0 h-100">
                  <Card.Body>
                    <div className="d-flex align-items-center mb-2 text-primary">
                      <FaFileAlt size={22} className="me-2" />
                      <Card.Title className="mb-0 fw-semibold">{paper.title}</Card.Title>
                    </div>

                    <Card.Subtitle className="mb-2">
                      <FaUser className="me-1" /> {paper.author || "Unknown Scientist"}
                    </Card.Subtitle>

                    <Card.Text className="text-secondary small">
                      {paper.abstract?.length > 100
                        ? paper.abstract.slice(0, 100) + "..."
                        : paper.abstract || "No abstract available."}
                    </Card.Text>

                    <p className="small mb-0">
                      <FaCalendarAlt className="me-1" /> Year: {paper.year || "N/A"}
                    </p>
                  </Card.Body>

                  <Card.Footer className="bg-white border-0">
                    <a
                      href={`http://localhost:5000/uploads/papers/${paper.file}`} // ✅ use paper.file
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary w-100 rounded-pill d-flex justify-content-center align-items-center"
                    >
                      <FaDownload className="me-2" /> Download Paper
                    </a>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div className="text-center mt-5">
            <h5>No research papers found 🔍</h5>
          </div>
        )}
      </Container>
    </div>
  );
}

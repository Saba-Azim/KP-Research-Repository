import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Spinner,
} from "react-bootstrap";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import {
  FaFileAlt,
  FaCloudUploadAlt,
  FaEye,
  FaDownload,
  FaSignOutAlt,
} from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const scientist = JSON.parse(localStorage.getItem("scientist"));
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);
  const [totalUploads, setTotalUploads] = useState(0);
  const [recentPapers, setRecentPapers] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (scientist && token) fetchDashboard();
  }, [scientist, token]);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/paper/my-papers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const papers = res.data || [];
      setTotalUploads(papers.length);

      // Sort by latest date
      const sortedPapers = [...papers].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
      setRecentPapers(sortedPapers);

      // Monthly upload chart
      const uploadsByMonth = {};
      papers.forEach((p) => {
        const month = new Date(p.created_at).toLocaleString("default", {
          month: "short",
        });
        uploadsByMonth[month] = (uploadsByMonth[month] || 0) + 1;
      });

      const chart = Object.keys(uploadsByMonth).map((month) => ({
        month,
        uploads: uploadsByMonth[month],
      }));
      setChartData(chart);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("scientist");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <div className="dashboard-container py-5">
      <Container>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-gradient">
            👋 Welcome Back, {scientist?.name || "Scientist"}
          </h2>
          <div>
            <Button href="/upload" className="btn-glass px-4 py-2 me-2">
              <FaCloudUploadAlt className="me-2" /> Upload Paper
            </Button>
            <Button variant="outline-danger" className="px-4 py-2" onClick={handleLogout}>
              <FaSignOutAlt className="me-2" /> Logout
            </Button>
          </div>
        </div>

        {/* Total Uploads Card */}
        <Row className="g-4 mb-4">
          <Col md={4}>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
              <Card className="glass-card p-4 text-center border-0 shadow-sm">
                <div className="icon-circle mb-3" style={{ backgroundColor: "#007bff" }}>
                  <FaFileAlt />
                </div>
                <h5 className="fw-semibold">Total Uploads</h5>
                <h3 className="fw-bold mt-2">{totalUploads || 0}</h3>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Chart Section */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Card className="glass-card p-4 mb-4 border-0 shadow-sm">
            <h5 className="fw-bold mb-3">📊 Monthly Upload Trends</h5>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      borderRadius: "10px",
                      border: "1px solid #ddd",
                    }}
                  />
                  <Bar dataKey="uploads" fill="#007bff" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted text-center my-3">No uploads yet to display chart.</p>
            )}
          </Card>
        </motion.div>

        {/* Recent Uploads Table */}
        <Card className="glass-card p-4 border-0 shadow-sm">
          <h5 className="fw-bold mb-3">🧾 Your Uploaded Papers</h5>
          <Table responsive hover borderless className="align-middle">
            <thead>
              <tr className="table-header">
                <th>#</th>
                <th>Title</th>
                <th>Year</th>
                <th>Date Uploaded</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentPapers.length > 0 ? (
                recentPapers.map((paper, i) => (
                  <tr key={paper.id || i} className="table-row">
                    <td>{i + 1}</td>
                    <td>{paper.title}</td>
                    <td>{paper.year || "—"}</td>
                    <td>{new Date(paper.created_at).toLocaleDateString()}</td>
                    <td>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        href={`http://localhost:5000/uploads/papers/${paper.file}`}
                        target="_blank"
                      >
                        <FaEye />
                      </Button>
                      <Button
                        variant="outline-success"
                        size="sm"
                        href={`http://localhost:5000/uploads/papers/${paper.file}`}
                        download
                        className="ms-2"
                      >
                        <FaDownload />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No papers uploaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card>
      </Container>
    </div>
  );
};

export default Dashboard;

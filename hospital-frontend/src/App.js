import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar, Nav, Container, Row, Col, Card } from "react-bootstrap";
import { FaHome, FaUserInjured, FaUserMd, FaCalendarAlt, FaHospital } from "react-icons/fa";

import PatientList from "./components/patients/PatientList";
import PatientForm from "./components/patients/PatientForm";

import DoctorList from "./components/doctors/DoctorList";
import DoctorForm from "./components/doctors/DoctorForm";

import AppointmentList from "./components/appointments/AppointmentList";
import AppointmentForm from "./components/appointments/AppointmentForm";

const Dashboard = () => (
  <div>
    <h2 className="mb-4"><FaHospital className="me-2" />Hospital Management Dashboard</h2>
    <Row>
      <Col md={4} className="mb-4">
        <Card className="text-center h-100">
          <Card.Body>
            <FaUserInjured size={50} className="text-primary mb-3" />
            <Card.Title>Patients</Card.Title>
            <Card.Text>Manage patient records and information</Card.Text>
            <Link to="/patients" className="btn btn-primary">View Patients</Link>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4} className="mb-4">
        <Card className="text-center h-100">
          <Card.Body>
            <FaUserMd size={50} className="text-success mb-3" />
            <Card.Title>Doctors</Card.Title>
            <Card.Text>Manage doctor profiles and specialties</Card.Text>
            <Link to="/doctors" className="btn btn-success">View Doctors</Link>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4} className="mb-4">
        <Card className="text-center h-100">
          <Card.Body>
            <FaCalendarAlt size={50} className="text-info mb-3" />
            <Card.Title>Appointments</Card.Title>
            <Card.Text>Schedule and manage appointments</Card.Text>
            <Link to="/appointments" className="btn btn-info">View Appointments</Link>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </div>
);

function App() {
  return (
    <Router>
      <Navbar bg="primary" variant="dark" expand="lg" className="mb-0">
        <Container>
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
            <FaHospital className="me-2" />
            Hospital Management
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">
                <FaHome className="me-1" />
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/patients">
                <FaUserInjured className="me-1" />
                Patients
              </Nav.Link>
              <Nav.Link as={Link} to="/doctors">
                <FaUserMd className="me-1" />
                Doctors
              </Nav.Link>
              <Nav.Link as={Link} to="/appointments">
                <FaCalendarAlt className="me-1" />
                Appointments
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<><PatientForm onAdded={() => {}} /><PatientList /></>} />
          <Route path="/doctors" element={<><DoctorForm onAdded={() => {}} /><DoctorList /></>} />
          <Route path="/appointments" element={<><AppointmentForm onAdded={() => {}} /><AppointmentList /></>} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;

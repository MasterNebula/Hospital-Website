import React, { useState } from "react";
import { addPatient } from "../../api/hospitalService";
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import { FaUserPlus, FaUser, FaBirthdayCake, FaVenusMars } from "react-icons/fa";

const PatientForm = ({ onAdded }) => {
  const [patient, setPatient] = useState({ patient_name: "", age: "", gender: "" });

  const handleChange = e => setPatient({ ...patient, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    addPatient(patient).then(() => {
      setPatient({ patient_name: "", age: "", gender: "" });
      onAdded();
    });
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="d-flex align-items-center mb-4">
          <FaUserPlus className="me-2 text-info" />
          Add New Patient
        </Card.Title>
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Group controlId="patientName">
                <Form.Label className="d-flex align-items-center">
                  <FaUser className="me-2 text-primary" />
                  Patient Name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="patient_name"
                  placeholder="Enter full name"
                  value={patient.patient_name}
                  onChange={handleChange}
                  required
                  className="form-control-lg"
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="patientAge">
                <Form.Label className="d-flex align-items-center">
                  <FaBirthdayCake className="me-2 text-warning" />
                  Age
                </Form.Label>
                <Form.Control
                  type="number"
                  name="age"
                  placeholder="Enter age in years"
                  value={patient.age}
                  onChange={handleChange}
                  required
                  min="0"
                  max="150"
                  className="form-control-lg"
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="patientGender">
                <Form.Label className="d-flex align-items-center">
                  <FaVenusMars className="me-2 text-success" />
                  Gender
                </Form.Label>
                <Form.Select
                  name="gender"
                  value={patient.gender}
                  onChange={handleChange}
                  required
                  className="form-select-lg"
                >
                  <option value="">Select gender...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          <div className="d-grid">
            <Button variant="info" type="submit" size="lg" className="py-3">
              <FaUserPlus className="me-2" />
              Register Patient
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default PatientForm;

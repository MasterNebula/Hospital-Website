import React, { useState } from "react";
import { addDoctor } from "../../api/hospitalService";
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import { FaUserMd, FaStethoscope } from "react-icons/fa";

const DoctorForm = ({ onAdded }) => {
  const [doctor, setDoctor] = useState({ doctor_name: "", specialization: "" });

  const handleChange = e => setDoctor({ ...doctor, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    addDoctor(doctor).then(() => {
      setDoctor({ doctor_name: "", specialization: "" });
      onAdded();
    });
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="d-flex align-items-center mb-4">
          <FaUserMd className="me-2 text-success" />
          Add New Doctor
        </Card.Title>
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="doctorName">
                <Form.Label className="d-flex align-items-center">
                  <FaUserMd className="me-2 text-primary" />
                  Doctor Name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="doctor_name"
                  placeholder="Enter full name (Dr. will be added automatically)"
                  value={doctor.doctor_name}
                  onChange={handleChange}
                  required
                  className="form-control-lg"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="specialization">
                <Form.Label className="d-flex align-items-center">
                  <FaStethoscope className="me-2 text-success" />
                  Specialization
                </Form.Label>
                <Form.Control
                  type="text"
                  name="specialization"
                  placeholder="e.g., Cardiology, Pediatrics, Surgery"
                  value={doctor.specialization}
                  onChange={handleChange}
                  required
                  className="form-control-lg"
                />
              </Form.Group>
            </Col>
          </Row>
          <div className="d-grid">
            <Button variant="success" type="submit" size="lg" className="py-3">
              <FaUserMd className="me-2" />
              Register Doctor
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default DoctorForm;

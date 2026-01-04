import React, { useEffect, useState } from "react";
import { getPatients, getDoctors, addAppointment } from "../../api/hospitalService";
import { Form, Button, Row, Col, Card } from "react-bootstrap";
import { FaCalendarPlus, FaUserInjured, FaUserMd, FaCalendarAlt } from "react-icons/fa";

const AppointmentForm = ({ onAdded }) => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointment, setAppointment] = useState({ patient_id: "", doctor_id: "", appointment_date: "" });

  useEffect(() => {
    getPatients().then(res => setPatients(res.data));
    getDoctors().then(res => setDoctors(res.data));
  }, []);

  const handleChange = e => setAppointment({ ...appointment, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const payload = {
      patient_id: { patient_id: parseInt(appointment.patient_id) },
      doctor_id: { doctor_id: parseInt(appointment.doctor_id) },
      appointment_date: appointment.appointment_date
    };
    addAppointment(payload).then(() => {
      setAppointment({ patient_id: "", doctor_id: "", appointment_date: "" });
      onAdded();
    });
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="d-flex align-items-center mb-4">
          <FaCalendarPlus className="me-2 text-primary" />
          Book New Appointment
        </Card.Title>
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Group controlId="patientSelect">
                <Form.Label className="d-flex align-items-center">
                  <FaUserInjured className="me-2 text-info" />
                  Select Patient
                </Form.Label>
                <Form.Select
                  name="patient_id"
                  value={appointment.patient_id}
                  onChange={handleChange}
                  required
                  className="form-select-lg"
                >
                  <option value="">Choose a patient...</option>
                  {patients.map(p => <option key={p.patient_id} value={p.patient_id}>{p.patient_name}</option>)}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="doctorSelect">
                <Form.Label className="d-flex align-items-center">
                  <FaUserMd className="me-2 text-success" />
                  Select Doctor
                </Form.Label>
                <Form.Select
                  name="doctor_id"
                  value={appointment.doctor_id}
                  onChange={handleChange}
                  required
                  className="form-select-lg"
                >
                  <option value="">Choose a doctor...</option>
                  {doctors.map(d => <option key={d.doctor_id} value={d.doctor_id}>{d.doctor_name}</option>)}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="appointmentDate">
                <Form.Label className="d-flex align-items-center">
                  <FaCalendarAlt className="me-2 text-warning" />
                  Appointment Date
                </Form.Label>
                <Form.Control
                  type="date"
                  name="appointment_date"
                  value={appointment.appointment_date}
                  onChange={handleChange}
                  required
                  className="form-control-lg"
                />
              </Form.Group>
            </Col>
          </Row>
          <div className="d-grid">
            <Button variant="primary" type="submit" size="lg" className="py-3">
              <FaCalendarPlus className="me-2" />
              Book Appointment
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AppointmentForm;

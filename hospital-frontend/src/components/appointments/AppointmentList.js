import React, { useEffect, useState } from "react";
import { getAppointments, deleteAppointment } from "../../api/hospitalService";
import { Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaCalendarAlt, FaUserInjured, FaUserMd, FaTrash } from "react-icons/fa";

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = () => {
    getAppointments().then(res => setAppointments(res.data));
  };

  const handleDelete = (id) => {
    deleteAppointment(id).then(() => fetchAppointments());
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div>
      <h3 className="mb-4"><FaCalendarAlt className="me-2" />Appointment List</h3>
      <Row>
        {appointments.map(a => (
          <Col md={6} lg={4} key={a.appointment_id} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="d-flex align-items-center">
                  <FaCalendarAlt className="me-2 text-primary" />
                  Appointment #{a.appointment_id}
                </Card.Title>
                <Card.Text>
                  <div className="mb-2">
                    <FaUserInjured className="me-2 text-info" />
                    <strong>Patient:</strong> {a.patient_id.patient_name}
                  </div>
                  <div className="mb-2">
                    <FaUserMd className="me-2 text-success" />
                    <strong>Doctor:</strong> {a.doctor_id.doctor_name}
                  </div>
                  <div className="mb-3">
                    <Badge bg="secondary" className="p-2">
                      <FaCalendarAlt className="me-1" />
                      {new Date(a.appointment_date).toLocaleDateString()}
                    </Badge>
                  </div>
                </Card.Text>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(a.appointment_id)}
                  className="w-100"
                >
                  <FaTrash className="me-1" />
                  Delete Appointment
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {appointments.length === 0 && (
        <Card className="text-center p-4">
          <Card.Body>
            <FaCalendarAlt size={50} className="text-muted mb-3" />
            <Card.Text className="text-muted">No appointments scheduled yet.</Card.Text>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default AppointmentList;

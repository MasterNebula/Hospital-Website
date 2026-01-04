import React, { useEffect, useState } from "react";
import { getDoctors, deleteDoctor } from "../../api/hospitalService";
import { Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaUserMd, FaTrash, FaStethoscope } from "react-icons/fa";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);

  const fetchDoctors = () => {
    getDoctors().then(res => setDoctors(res.data));
  };

  const handleDelete = (id) => {
    deleteDoctor(id).then(() => fetchDoctors());
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div>
      <h3 className="mb-4"><FaUserMd className="me-2" />Doctor List</h3>
      <Row>
        {doctors.map(d => (
          <Col md={6} lg={4} key={d.doctor_id} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="d-flex align-items-center">
                  <FaUserMd className="me-2 text-success" />
                  Dr. {d.doctor_name}
                </Card.Title>
                <Card.Text>
                  <div className="mb-3">
                    <Badge bg="success" className="p-2">
                      <FaStethoscope className="me-1" />
                      {d.specialization}
                    </Badge>
                  </div>
                </Card.Text>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(d.doctor_id)}
                  className="w-100"
                >
                  <FaTrash className="me-1" />
                  Remove Doctor
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {doctors.length === 0 && (
        <Card className="text-center p-4">
          <Card.Body>
            <FaUserMd size={50} className="text-muted mb-3" />
            <Card.Text className="text-muted">No doctors registered yet.</Card.Text>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default DoctorList;

import React, { useEffect, useState } from "react";
import { getPatients, deletePatient } from "../../api/hospitalService";
import { Card, Button, Row, Col, Badge } from "react-bootstrap";
import { FaUserInjured, FaTrash, FaVenus, FaMars, FaBirthdayCake } from "react-icons/fa";

const PatientList = () => {
  const [patients, setPatients] = useState([]);

  const fetchPatients = () => {
    getPatients().then(res => setPatients(res.data));
  };

  const handleDelete = (id) => {
    deletePatient(id).then(() => fetchPatients());
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div>
      <h3 className="mb-4"><FaUserInjured className="me-2" />Patient List</h3>
      <Row>
        {patients.map(p => (
          <Col md={6} lg={4} key={p.patient_id} className="mb-4">
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="d-flex align-items-center">
                  <FaUserInjured className="me-2 text-info" />
                  {p.patient_name}
                </Card.Title>
                <Card.Text>
                  <div className="mb-2">
                    <FaBirthdayCake className="me-2 text-warning" />
                    <strong>Age:</strong> {p.age} years
                  </div>
                  <div className="mb-3">
                    <Badge bg={p.gender === 'Male' ? 'primary' : 'danger'} className="p-2">
                      {p.gender === 'Male' ? <FaMars className="me-1" /> : <FaVenus className="me-1" />}
                      {p.gender}
                    </Badge>
                  </div>
                </Card.Text>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(p.patient_id)}
                  className="w-100"
                >
                  <FaTrash className="me-1" />
                  Remove Patient
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {patients.length === 0 && (
        <Card className="text-center p-4">
          <Card.Body>
            <FaUserInjured size={50} className="text-muted mb-3" />
            <Card.Text className="text-muted">No patients registered yet.</Card.Text>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default PatientList;

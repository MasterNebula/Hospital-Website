import axios from "axios";

const API_URL = "http://localhost:8081/api/hospital";

export const getPatients = () => axios.get(`${API_URL}/patients`);
export const addPatient = (patient) => axios.post(`${API_URL}/patients`, patient);
export const deletePatient = (id) => axios.delete(`${API_URL}/patients/${id}`);

export const getDoctors = () => axios.get(`${API_URL}/doctors`);
export const addDoctor = (doctor) => axios.post(`${API_URL}/doctors`, doctor);
export const deleteDoctor = (id) => axios.delete(`${API_URL}/doctors/${id}`);

export const getAppointments = () => axios.get(`${API_URL}/appointments`);
export const addAppointment = (appointment) => axios.post(`${API_URL}/appointments`, appointment);
export const deleteAppointment = (id) => axios.delete(`${API_URL}/appointments/${id}`);

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

/* Patient */
import Hospitals from "./pages/Hospitals";
import DoctorAvailability from "./pages/DoctorAvailability";
import BookAppointment from "./pages/BookAppointment";
import UploadReport from "./pages/UploadReport";
import Chatbot from "./pages/Chatbot";

/* Doctor */
import DoctorAppointments from "./pages/DoctorAppointments";
import ManageAvailability from "./pages/ManageAvailability";
import PatientCases from "./pages/PatientCases";
import UpdateRecords from "./pages/UpdateRecords";

/* Admin */
import ManageDoctors from "./pages/ManageDoctors";
import AdminAppointments from "./pages/AdminAppointments";
import AdminMedicalCases from "./pages/AdminMedicalCases";
import HospitalProfile from "./pages/HospitalProfile";

function App() {
  return (
    <Router>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Patient */}
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/hospitals" element={<Hospitals />} />
        <Route path="/doctor-availability" element={<DoctorAvailability />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/upload-report" element={<UploadReport />} />
        <Route path="/chatbot" element={<Chatbot />} />

        {/* Doctor */}
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor-appointments" element={<DoctorAppointments />} />
        <Route path="/manage-availability" element={<ManageAvailability />} />
        <Route path="/patient-cases" element={<PatientCases />} />
        <Route path="/update-records" element={<UpdateRecords />} />

        {/* Admin */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-doctors" element={<ManageDoctors />} />
        <Route path="/admin-appointments" element={<AdminAppointments />} />
        <Route path="/admin-medical-cases" element={<AdminMedicalCases />} />
        <Route path="/hospital-profile" element={<HospitalProfile />} />

      </Routes>
    </Router>
  );
}

export default App;
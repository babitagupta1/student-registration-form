import React from "react";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import StudentRegistrationForm from "./components/StudentRegistrationForm";
import StudentList from "./components/students/StudentList";
import EditStudent from "./components/students/EditStudent";
import StudentDetails from "./components/students/StudentDetails";

const App: React.FC = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<StudentRegistrationForm />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/view-student/:id" element={<StudentDetails />} />
        <Route path="/edit-student/:id" element={<EditStudent />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;


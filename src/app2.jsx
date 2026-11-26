import { Routes, Route } from "react-router-dom";

import Home from "./home2";
import Login from "./login2";
import Dashboard from "./Dashboard2";
import Students from "./student2";
import StudentDetails from "./StudentDetails2";
import AddStudent from "./AddStudent2";
import EditStudent from "./EditStudent2";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/students" element={<Students />} />

      <Route path="/students/add" element={<AddStudent />} />

      <Route path="/students/:id" element={<StudentDetails />} />

      <Route path="/students/edit/:id" element={<EditStudent />} />
    </Routes>
  );
}

export default App;
// import { Container } from '@mui/material'
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Componets/Navbar";
import EmployeeForm from "./Componets/EmployeeForm";
import EmployeeList from "./Componets/EmployeeList";
// import EmployeeList from "./Componets/EmployeeList";

const App = () => {
  const [employee, setEmployee] = useState([]);
  const [editId, setEditid] = useState(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    salary: "",
  });
  useEffect(() => {
    axios.get("http://localhost:3000/employees").then((res) => {
      setEmployee(res.data);
    });
  }, []);

  return (
    <>
      <Navbar setOpen={setOpen}/>
      <EmployeeForm
        employee={employee}
        setEmployee={setEmployee}
        form={form}
        setForm={setForm}
        editId={editId}
        setEditid={setEditid}
        setOpen={setOpen}
        open={open}
      />
      <EmployeeList
        employee={employee}
        setEmployee={setEmployee}
        setForm={setForm}
        setEditid={setEditid}
         setOpen={setOpen}
      />
    </>
  );
};

export default App;

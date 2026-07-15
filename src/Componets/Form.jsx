import {
  Container,
  TextField,
  Typography,
  Box,
  Button,
  CardContent,
  Card,
  emphasize,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from "axios";

const Form = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    salary: "",
  });
  const [employee, setEmployee] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/employees").then((res) => {
      setEmployee(res.data);
    });
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };
  const handleClick = () => {
    if (editId) {
      axios
        .put(`http://localhost:3000/employees/${editId}`, form)
        .then((res) => {
          const EditEmployee = employee.map((emp) =>
            emp.id === editId ? res.data : emp,
          );
          setEmployee(EditEmployee);
          setEditId(null);
          setForm({
            name: "",
            email: "",
            department: "",
            salary: "",
          });
        });
    } else {
      axios.post("http://localhost:3000/employees", form).then((res) => {
        setEmployee([...employee, res.data]);
      });
      setForm({
        name: "",
        email: "",
        department: "",
        salary: "",
      });
      console.log(employee);
    }
  };
  const handledelete = (id) => {
    axios.delete(`http://localhost:3000/employees/${id}`).then(() => {
      const updateEmployee = employee.filter((emp) => emp.id !== id);
      setEmployee(updateEmployee);
    });
  };
  const handleEdit = (emp) => {
    setForm(emp);
    setEditId(emp.id);
  };

  return (
    <Container>
      <Box>
        <Typography>Name:{form.name}</Typography>
        <TextField
          label="Name"
          value={form.name}
          name="name"
          onChange={handleInput}
        />
        <TextField
          label="Enail"
          value={form.email}
          name="email"
          onChange={handleInput}
        />
        <TextField
          label="Department"
          value={form.department}
          name="department"
          onChange={handleInput}
        />
        <TextField
          label="Salary"
          value={form.salary}
          name="salary"
          onChange={handleInput}
        />
        <Button onClick={handleClick}>Submit</Button>
      </Box>
      <Box>
        {employee.map((emp) => (
          <Card key={emp.id}>
            <CardContent>
              <Typography>Name : {emp.name}</Typography>
              <Typography>Email : {emp.email}</Typography>
              <Typography>Department : {emp.department}</Typography>
              <Typography>Salary : {emp.salary}</Typography>{" "}
              <Button color="error" onClick={() => handledelete(emp.id)}>
                Delete
              </Button>
              <Button onClick={() => handleEdit(emp)}>Edit</Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
};

export default Form;

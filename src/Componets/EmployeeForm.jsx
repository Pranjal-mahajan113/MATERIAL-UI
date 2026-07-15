import {
  Container,
  Typography,
  Box,
  TextField,
  Stack,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import React, { useState } from "react";

const EmployeeForm = () => {
  const [employee, setEmployee] = useState([]);
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    department: "",
    salary: "",
  });
  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = () => {
    setEmployee([...employee, form]);
    setForm({ fullname: "", email: "", department: "", salary: "" });
    // console.log(employee)
  };
  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card sx={{ width: "100%", p: 3 }}>
        <CardContent>
          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
            sx={{ mb: 3 }}
          >
            Employee Registration Form
          </Typography>
          <Stack spacing={2}>
            <TextField
              label="Full Name"
              name="fullname"
              onChange={handleInput}
              value={form.fullname}
              type="text"
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              onChange={handleInput}
              value={form.email}
            />
            <TextField
              label="Department"
              name="department"
              onChange={handleInput}
              value={form.department}
              type="text"
            />
            <TextField
              label="Salary"
              name="salary"
              type="number"
              onChange={handleInput}
              value={form.salary}
            />
            <Button variant="contained" onClick={handleSubmit}>
              Submit
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};

export default EmployeeForm;

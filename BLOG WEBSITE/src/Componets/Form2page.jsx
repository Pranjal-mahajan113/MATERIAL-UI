import { Box, Button, Container, TextField, Typography } from "@mui/material";
import React, { useState } from "react";

const Form2page = () => {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
  });
  const handleInput = (e) => {
    const { name, value } = e.target;
    setEmployee({
      ...employee,
      [name]: value,
    });
  };
  const handleClick = () => {
    setEmployee({
      name: "",
      email: "",
      department: "",
    });
  };
  return (
    <Container>
      <Box>
        <Typography>EMPLOYEE MANAGEMENT</Typography>
        <TextField
          label="Name"
          onChange={handleInput}
          value={employee.name}
          name="name"
        />
        <TextField
          label="Email"
          onChange={handleInput}
          value={employee.email}
          name="email"
        />
        <TextField
          label="Department"
          onChange={handleInput}
          value={employee.department}
          name="department"
        />
      </Box>
      <h3>{employee.email}</h3>
      <Button onClick={handleClick}>Submit</Button>
    </Container>
  );
};

export default Form2page;

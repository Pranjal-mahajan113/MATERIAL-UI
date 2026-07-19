import { CardContent, Card, Typography, Button, Grid } from "@mui/material";
import axios from "axios";

const EmployeeList = ({ employee, setForm, setEditid, setEmployee }) => {
  const handleEdit = (emp) => {
    setForm(emp);
    setEditid(emp.id);
  };
  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/employees/${id}`).then((res) => {
      const deleteEmployee = employee.filter((emp) => emp.id !== id);
      setEmployee(deleteEmployee);
    });
  };

  return (
    <Grid container spacing={2} sx={{ mt: 4 }}>
      {employee.map((emp) => (
        <Grid item xs={12} sm={6} md={4} key={emp.id}>
          <Card>
            <CardContent>
              <Typography>Name:{emp.name}</Typography>
              <Typography>Email :{emp.email}</Typography>
              <Typography> Department:{emp.department}</Typography>
              <Typography> Salary:{emp.salary}</Typography>
              <Button onClick={() => handleEdit(emp)}>Edit</Button>
              <Button onClick={() => handleDelete(emp.id)}>Delete</Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default EmployeeList;

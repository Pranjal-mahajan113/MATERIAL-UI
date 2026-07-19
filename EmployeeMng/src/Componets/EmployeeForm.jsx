import {
  Container,
  Card,
  CardContent,
  Stack,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import axios from "axios";

const EmployeeForm = ({
  employee,
  setEmployee,
  form,
  setForm,
  editId,
  setEditid,
  open,
  setOpen
}) => {
  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const createuser = () => {
    try {
      if (editId) {
        axios
          .put(`http://localhost:3000/employees/${editId}`, form)
          .then((res) => {
            const editEmployee = employee.map((emp) =>
              emp.id === editId ? res.data : emp,
            );
            setEmployee(editEmployee);
            setEditid(null);
            setForm({
              name: "",
              email: "",
              department: "",
              salary: "",
            });
            setOpen(false)
          });
      } else {
        axios.post("http://localhost:3000/employees", form).then((res) => {
          setEmployee([...employee, res.data]);
          console.log(employee);
          setForm({
            name: "",
            email: "",
            department: "",
            salary: "",
          });
          setOpen(false)
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Container>
      <Dialog open={open}>
        <DialogTitle>Employee Form</DialogTitle>
        <DialogContent>
          <Card>
            <CardContent>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInput}
                />
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInput}
                />
                <TextField
                  fullWidth
                  label="Department"
                  type="text"
                  name="department"
                  value={form.department}
                  onChange={handleInput}
                />
                <TextField
                  fullWidth
                  label="Salary"
                  type="number"
                  name="salary"
                  value={form.salary}
                  onChange={handleInput}
                />
                <Button variant="outlined" color="inherit" onClick={createuser}>
                  Save
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default EmployeeForm;

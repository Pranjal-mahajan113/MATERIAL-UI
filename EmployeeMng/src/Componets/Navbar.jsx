import { AppBar, Button, Toolbar, Typography } from "@mui/material";

const Navbar = ({ setOpen }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }}>Employee Management</Typography>
        <Button variant="outlined" color="inherit" onClick={()=>setOpen(true)}>
          Add Employee
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

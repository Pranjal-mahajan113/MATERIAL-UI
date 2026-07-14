import React from "react";
import { Button, Typography, Box, Container, TextField,Stack } from "@mui/material";
import CardPage from "./Componets/CardPage";
import Form from "./Componets/Form";
import Form2page from "./Componets/Form2page";

const App = () => {
  return (
    // <Container>
    //   <Box>
    //     <Typography>Add Employee</Typography>
    //     <Button variant="outlined">+</Button>
    //   </Box>
    //   <Box>
    //   <Stack spacing={2}>
    //     <Typography>Add Employee</Typography>
    //     <TextField label="Name" fullWidth />
    //     <TextField label="Email" />
    //     <TextField label="Department" />
    //     <TextField label="Salary" />
    //     <Button variant="contained">Save</Button>
    //     </Stack>
    //   </Box>
    // </Container>
    // <CardPage/>
    <Form/>
    // <Form2page/>
  );
};

export default App;

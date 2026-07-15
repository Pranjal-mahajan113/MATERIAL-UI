import {
  Container,
  Card,
  Typography,
  Box,
  CardContent,
  Button,
  Stack,
} from "@mui/material";
import React, { useState } from "react";

const CardPage = () => {
  const [name, setname] = useState("");
  return (
    <Container>
      <Box>
        <Card>
          <CardContent>
            <Typography>Name</Typography>

            <Typography>Email</Typography>
            <Typography>Department</Typography>
            <Typography>Salary</Typography>

            <Button>Edit</Button>
            <Button>Delete</Button>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default CardPage;

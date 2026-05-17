import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  AppBar,
  Toolbar,
  Typography,
  Link,
  Box,
  TextField,
  Button,
  Stack,
  IconButton,
  Checkbox,
  Snackbar,
  Alert,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const token = localStorage.getItem("token");
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks", authHeader)
      .then((res) => setTasks(res.data))
      .catch(() => setError("Failed to fetch tasks."));
  }, []);

  const showSnack = (message, severity = "success") => {
    setSnack({ open: true, message, severity });
  };

  const handleAddTask = () => {
    if (input.trim() === "") return;
    axios
      .post("http://localhost:5000/api/tasks", { title: input }, authHeader)
      .then((res) => {
        setTasks([...tasks, res.data]);
        setInput("");
        showSnack("Task added successfully!");
      })
      .catch(() => showSnack("Failed to add task.", "error"));
  };

  const handleToggle = (id, currentStatus) => {
    axios
      .put(
        `http://localhost:5000/api/tasks/${id}`,
        { status: !currentStatus },
        authHeader
      )
      .then((res) =>
        setTasks(tasks.map((task) => (task._id === id ? res.data : task)))
      )
      .catch(() => showSnack("Failed to update task.", "error"));
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:5000/api/tasks/${id}`, authHeader)
      .then(() => {
        setTasks(tasks.filter((task) => task._id !== id));
        showSnack("Task deleted.");
      })
      .catch(() => showSnack("Failed to delete task.", "error"));
  };

  return (
    <>
      <AppBar
        position="static"
        elevation={1}
        sx={{ bgcolor: "#fff", color: "#000" }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight="bold">
            TaskTracker
          </Typography>
          <Box display="flex" gap={3}>
            <Link href="/" underline="none" color="inherit">
              Home
            </Link>
            <Link href="/dashboard" underline="none" color="inherit">
              Dashboard
            </Link>
          </Box>
        </Toolbar>
      </AppBar>

      <Box maxWidth={600} mx="auto" px={2} py={4}>
        <Typography variant="h6" textAlign="center" fontWeight={600} mb={2}>
          Dashboard
        </Typography>
        {error && (
          <Typography color="error" textAlign="center" mb={2}>
            {error}
          </Typography>
        )}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
          <TextField
            fullWidth
            placeholder="Enter your task..."
            variant="outlined"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            variant="contained"
            onClick={handleAddTask}
            sx={{
              minWidth: 160,
              height: "56px",
              fontWeight: "bold",
              textTransform: "none",
              bgcolor: "#00bcd4", // sky blue
              "&:hover": {
                bgcolor: "#2cb0bfff",
              },
            }}
          >
            Add Task
          </Button>
        </Stack>

        {tasks.map((task) => (
          <Box
            key={task._id}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={1}
            px={2}
            py={1}
            borderRadius={1}
            bgcolor="#f5f5f5"
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Checkbox
                checked={task.status}
                onChange={() => handleToggle(task._id, task.status)}
                sx={{ color: "#203b3fff" }}
              />
              <Typography
                sx={{
                  textDecoration: task.status ? "line-through" : "none",
                  color: task.status ? "gray" : "black",
                  fontSize: "15px",
                }}
              >
                {task.title}
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={() => handleDelete(task._id)}
              sx={{ color: "#ef5350" }}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        ))}
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        textAlign="center"
        py={2}
        sx={{ borderTop: "1px solid #eee", fontSize: "13px" }}
      >
        © {new Date().getFullYear()} TaskTracker. All rights reserved.
      </Typography>

      <Snackbar
        open={snack.open}
        autoHideDuration={2000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack.severity}
          sx={{ width: "100%", fontWeight: "bold" }}
          onClose={() => setSnack({ ...snack, open: false })}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Dashboard;

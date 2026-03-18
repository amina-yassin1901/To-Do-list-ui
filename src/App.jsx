import "./App.css";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Checkbox from "@mui/material/Checkbox";
import InfoIcon from "@mui/icons-material/Info";
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") {
      return;
    }
    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTask("");
  };
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };
  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">To-Do List</Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm">
        <Box mt={4}>
          <Paper elevation={3} sx={{ padding: 3 }}>
            <Typography variant="h6" gutterBottom>
              Add a New Task
            </Typography>

            <Box display="flex" gap={2} mb={2}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Enter a task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <Button variant="contained" color="primary" onClick={addTask}>
                ADD
              </Button>
            </Box>

            <List>
              {tasks.length === 0 ? (
                <ListItem>
                  <InfoIcon sx={{ color: "gray", marginRight: "10px" }} />
                  <ListItemText
                    primary="No tasks yet! The To-Do List is empty."
                    sx={{ fontStyle: "italic", color: "gray" }}
                  />
                </ListItem>
              ) : (
                tasks.map((t) => (
                  <ListItem
                    key={t.id}
                    sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Checkbox
                      edge="start"
                      checked={t.completed}
                      onChange={() => toggleTask(t.id)}
                    />
                    <ListItemText
                      primary={t.text}
                      sx={{
                        textDecoration: t.completed ? "line-through" : "none",
                      }}
                    />
                    <Button
                      variant="outlined"
                      color="inherit"
                      onClick={() => deleteTask(t.id)}
                      sx={{ marginLeft: "auto" }}
                    >
                      Delete
                    </Button>
                  </ListItem>
                ))
              )}
            </List>
          </Paper>
        </Box>
      </Container>
    </div>
  );
}

export default App;

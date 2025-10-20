import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TextField from "@mui/material/TextField";
// import icon
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";

import ToDo from "./ToDo";
import Grid from "@mui/material/GridLegacy";

import { useState } from "react";
import { useContext } from "react";
import { TodosContext } from "../context/todosContext";
import { useEffect } from "react";

import { v4 as uuidv4 } from "uuid";

export default function ToDoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");

  //filteration array
  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });

  //filteration array
  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });

  let todostoBeRender = todos;
  if (displayedTodosType == "completed") {
    todostoBeRender = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todostoBeRender = notCompletedTodos;
  } else {
    todostoBeRender = todos;
  }

  const todosJsx = todostoBeRender.map((t) => {
    return <ToDo key={t.id} todo={t} />;
  });

  useEffect(() => {
    console.log("jkbjhv");
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos);
  }, []);

  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTitleInput("");
  }
  // const storageTodos = JSON.parse(localStorage.getItem("todos"));
  // setTodos(storageTodos);
  return (
    <Container maxWidth="sm">
      <Card
        sx={{ minWidth: 275 }}
        style={{ maxHeight: "80vh", overflow: "scroll" }}
      >
        <CardContent>
          <Typography variant="h2" style={{ fontWeight: "bold" }}>
            مهامي
          </Typography>
          <Divider />
          {/* FILTER BUTTON */}
          <ToggleButtonGroup
            style={{ direction: "ltr", marginTop: "30px" }}
            value={displayedTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="text alignment"
            color="primary"
          >
            <ToggleButton value="non-completed">غير المنجز </ToggleButton>
            <ToggleButton value="completed">المنجز </ToggleButton>
            <ToggleButton value="all">الكل </ToggleButton>
          </ToggleButtonGroup>
          {/* ===== FILTER BUTTON ====== */}

          {/* all todos */}
          {todosJsx}
          {/* ==== all todos */}

          {/* input + add button */}
          <Grid container style={{ marginTop: "20px" }}>
            <Grid xs={8} style={{}}>
              <TextField
                value={titleInput}
                onChange={(e) => {
                  setTitleInput(e.target.value);
                }}
                style={{ width: "100%" }}
                id="outlined-basic"
                label="عنوان المهمه"
                variant="outlined"
              />{" "}
            </Grid>
            <Grid
              xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
              style={{}}
            >
              <Button
                onClick={() => {
                  handleAddClick();
                }}
                disabled={titleInput.length == 0}
                variant="contained"
                style={{ width: "100%", height: "100%", marginRight: "20px" }}
              >
                اضافه
              </Button>
            </Grid>
          </Grid>
          {/* ==== input + add button */}
        </CardContent>
      </Card>
    </Container>
  );
}

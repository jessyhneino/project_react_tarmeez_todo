import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import ToDoList from "./component/ToDoList";
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./context/todosContext";
import { v4 as uuidv4 } from "uuid";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#ff4081",
    },
  },
});
const initialTodos = [
  {
    id: uuidv4(),
    title: "قراءة الكتاب",
    details: "bklmdklmksdfm",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: " الكتاب",
    details: "jklmdklmksdfm",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: " الكتاب",
    details: "zklmdklmksdfm",
    isCompleted: false,
  },
];
function App() {
  const [todos, setTodos] = useState(initialTodos);

  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          // padding: "20px 0px",
          background: "#191b1f",
          direction: "rtl",
        }}
      >
        <TodosContext.Provider value={{ todos: todos, setTodos: setTodos }}>
          <ToDoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;

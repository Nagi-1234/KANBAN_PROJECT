import { useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState(
    localStorage.getItem("user")
  );
  const [tasks, setTasks] = useState({
    todo: [],
    progress: [],
    done: []
  });

  const login = () => {
    const u = prompt("Username");
    const p = prompt("Password");
    if (localStorage.getItem(u) === p) {
      localStorage.setItem("user", u);
      setUser(u);
    } else alert("Invalid");
  };

  const signup = () => {
    const u = prompt("Username");
    const p = prompt("Password");
    localStorage.setItem(u, p);
    alert("Signup done");
  };

  const addTask = (col) => {
    const t = prompt("Task");
    setTasks({ ...tasks, [col]: [...tasks[col], t] });
  };

  if (!user)
    return (
      <div className="auth">
        <button onClick={signup}>Signup</button>
        <button onClick={login}>Login</button>
      </div>
    );

  return (
    <div>
      <h2>Welcome {user}</h2>
      <button onClick={() => {
        localStorage.removeItem("user");
        setUser(null);
      }}>Logout</button>

      <div className="board">
        {Object.keys(tasks).map(col => (
          <div className="column" key={col}>
            <h3>{col}</h3>
            {tasks[col].map((t, i) =>
              <div className="task" key={i}>{t}</div>
            )}
            <button onClick={() => addTask(col)}>Add</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

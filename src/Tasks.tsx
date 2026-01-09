import { useEffect, useState } from "react";
import { supabase } from "./supabase";

interface Task {
  id: number;
  title: string;
  is_done: boolean;
  created_at: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const { data } = await supabase.from("tasks").select("*");
    if (data) setTasks(data);
  };

  useEffect(() => {
    let mounted = true;
    supabase
      .from("tasks")
      .select("*")
      .then(({ data }) => {
        if (mounted && data) {
          setTasks(data);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  async function addTask() {
    if (!title.trim()) return;
    await supabase.from("tasks").insert({ title });
    setTitle("");
    fetchTasks();
  }

  async function toggleTask(task: Task) {
    await supabase
      .from("tasks")
      .update({ is_done: !task.is_done })
      .eq("id", task.id);
    fetchTasks();
  }

  async function deleteTask(id: number) {
    await supabase.from("tasks").delete().eq("id", id);
    fetchTasks();
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>My Tasks</h2>
        <button onClick={() => supabase.auth.signOut()}>Logout</button>
      </div>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <span
              onClick={() => toggleTask(task)}
              style={{
                textDecoration: task.is_done ? "line-through" : "",
                cursor: "pointer",
              }}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

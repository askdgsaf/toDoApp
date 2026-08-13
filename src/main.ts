interface Task {
    id: number;
    title: string;
    completed: boolean;
}

const tasks: Task[] = [];
let nextId = 1;


const taskInput = document.querySelector("#taskInput") as HTMLInputElement;
const addTaskButton = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

addTaskButton?.addEventListener("click", () => {
  const title = taskInput?.value;

  if (!title) {
    return;
  }

  const newTask: Task = {
    id: nextId++,
    title,
    completed: false
  };

  tasks.push(newTask);

  const taskItem = document.createElement("li");
  taskItem.textContent = title;

  taskList?.appendChild(taskItem);

  taskInput.value = "";
});


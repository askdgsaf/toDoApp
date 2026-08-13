interface Task {
    id: number;
    title: string;
    completed: boolean;
}

const tasks: Task[] = [];
let nextId = 1;


const taskInput = document.querySelector("#taskInput") as HTMLInputElement;
const addTaskButton = document.querySelector("#addTask") as HTMLButtonElement;
const taskList = document.querySelector("#taskList") as HTMLUListElement;

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    //taking input
    const taskItem = document.createElement("li");
    taskItem.textContent = task.title;
    taskList.appendChild(taskItem);

    //delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    taskItem.appendChild(deleteButton);

    deleteButton.addEventListener("click", () =>
    {
      const index = tasks.findIndex((item) => item.id === task.id);

      if (index !== -1){
        tasks.splice(index, 1);
        renderTasks();
      }
    })
  });
}

addTaskButton.addEventListener("click", () => {
  const title = taskInput?.value;

  if (!title) {
    return;
  }

  const newTask: Task = {
    id: nextId++,
    title: title,
    completed: false
  };

  tasks.push(newTask);

  renderTasks();

  taskInput.value = "";
});


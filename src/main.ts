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
    
    //checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    //task title
    const titleElement = document.createElement("span");
    titleElement.textContent = task.title;

    if(task.completed) {
      titleElement.style.textDecoration = "line-through";
    }

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;

      if (task.completed) {
        titleElement.style.textDecoration = "line-through";
      } else {
        titleElement.style.textDecoration = "none";
      }
    });
        
    //delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    
    deleteButton.addEventListener("click", () =>
    {
      const index = tasks.findIndex((item) => item.id === task.id);

      if (index !== -1){
        tasks.splice(index, 1);
        renderTasks();
      }
    });

    //put everything inside <li>
    taskItem.appendChild(checkbox);
    taskItem.appendChild(titleElement);
    taskItem.appendChild(deleteButton);
    taskList.appendChild(taskItem);
  });
}

addTaskButton.addEventListener("click", () => {
  const title = taskInput.value.trim();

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


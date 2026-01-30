if (!localStorage.getItem("loggedUser")) {
  window.location.href = "index.html";
}

function addTask(col) {
  let task = prompt("Enter task");
  if (!task) return;

  let div = document.createElement("div");
  div.className = "task";
  div.innerText = task;

  div.onclick = () => moveTask(div);

  document.querySelector(`#${col} .list`).appendChild(div);
}

function moveTask(task) {
  let parent = task.parentElement.parentElement.id;

  if (parent === "todo")
    document.querySelector("#progress .list").appendChild(task);
  else if (parent === "progress")
    document.querySelector("#done .list").appendChild(task);
}

function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "index.html";
}

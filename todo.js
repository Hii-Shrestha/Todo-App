 function addTodo() {
        const input = document.getElementById("todoInput");
        const task = input.value.trim();

        if (task === "") return;

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task;
        span.onclick = () => span.classList.toggle("completed");

        const delBtn = document.createElement("button");
        delBtn.textContent = "✖";
        delBtn.className = "delete";
        delBtn.onclick = () => li.remove();

        li.appendChild(span);
        li.appendChild(delBtn);

        document.getElementById("todoList").appendChild(li);
        input.value = "";
    }
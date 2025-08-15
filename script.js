document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const pendingTasksList = document.getElementById("pendingTasks");
    const completedTasksList = document.getElementById("completedTasks");

    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addTask();
        }
    });

    function getCurrentDateTime() {
        return new Date().toLocaleString();
    }

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        const li = createTaskElement(taskText, getCurrentDateTime(), false);
        pendingTasksList.appendChild(li);
        taskInput.value = "";
    }

    function createTaskElement(taskText, timeText, isCompleted) {
        const li = document.createElement("li");

        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";
        taskInfo.innerHTML = `<span>${taskText}</span>
                            <div class="task-time">Added: ${timeText}</div>`;

        const actions = document.createElement("div");
        actions.className = "actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏ Edit";
        editBtn.addEventListener("click", () => {
            const newText = prompt("Edit task:", taskText);
            if (newText && newText.trim() !== "") {
                taskInfo.querySelector("span").textContent = newText.trim();
            }
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑 Delete";
        deleteBtn.addEventListener("click", () => {
            li.remove();
        });

        if (!isCompleted) {
            const completeBtn = document.createElement("button");
            completeBtn.textContent = "✅ Complete";
            completeBtn.addEventListener("click", () => {
                taskInfo.querySelector("span").classList.add("completed");
                const completionTime = document.createElement("div");
                completionTime.className = "task-time";
                completionTime.textContent = "Completed: " + getCurrentDateTime();
                taskInfo.appendChild(completionTime);
                completedTasksList.appendChild(li);
                completeBtn.remove();
            });
            actions.appendChild(completeBtn);
        }

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        li.appendChild(taskInfo);
        li.appendChild(actions);

        return li;
    }
});

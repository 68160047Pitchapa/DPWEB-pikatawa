const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("newBtn");

function saveTodosToCookie() {
    const todos = [];
    const items = ftList.querySelectorAll("div");
    items.forEach(item => {
        todos.push(item.textContent);
    });
    const jsonStr = encodeURIComponent(JSON.stringify(todos));
    document.cookie = `ft_todos=${jsonStr}; path=/; max-age=31536000`;
}

function loadTodosFromCookie() {
    const cookies = document.cookie.split("; ");
    const todoCookie = cookies.find(row => row.startsWith("ft_todos="));
    if (todoCookie) {
        try {
            const jsonStr = decodeURIComponent(todoCookie.split("=")[1]);
            const todos = JSON.parse(jsonStr);
            for (let i = todos.length - 1; i >= 0; i--) {
                addTodoElement(todos[i], false);
            }
        } catch (e) {
            console.error("Failed to parse cookie", e);
        }
    }
}

function addTodoElement(text, save = true) {
    const todoDiv = document.createElement("div");
    todoDiv.textContent = text;

    todoDiv.addEventListener("click", function() {
        const isConfirmed = confirm(`Do you want to remove "${text}"?`);
        if (isConfirmed) {
            ftList.removeChild(todoDiv);
            saveTodosToCookie();
        }
    });

    ftList.prepend(todoDiv);

    if (save) {
        saveTodosToCookie();
    }
}

newBtn.addEventListener("click", function() {
    const task = prompt("Enter a new TO DO:");
    if (task !== null && task.trim() !== "") {
        addTodoElement(task.trim(), true);
    }
});

window.addEventListener("DOMContentLoaded", loadTodosFromCookie);

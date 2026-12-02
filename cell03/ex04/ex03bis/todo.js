$(document).ready(function() {
    function saveTodosToCookie() {
        const todos = [];
        $("#ft_list div").each(function() {
            todos.push($(this).text());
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
        const $todoDiv = $("<div></div>").text(text);

        $todoDiv.click(function() {
            if (confirm(`Do you want to remove "${text}"?`)) {
                $(this).remove();
                saveTodosToCookie();
            }
        });

        $("#ft_list").prepend($todoDiv);

        if (save) {
            saveTodosToCookie();
        }
    }

    $("#newBtn").click(function() {
        const task = prompt("Enter a new TO DO:");
        if (task !== null && $.trim(task) !== "") {
            addTodoElement($.trim(task), true);
        }
    });

    loadTodosFromCookie();
});

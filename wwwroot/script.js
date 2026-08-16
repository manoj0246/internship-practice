const apiUrl = "http://localhost:5160/api/Todo";

let editingId = null;

window.onload = function () {
    loadTodos();
};

function loadTodos() {

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {

            const todoList = document.getElementById("todoList");
            todoList.innerHTML = "";

            data.forEach(todo => {

                todoList.innerHTML += `
                <div class="todo">

                    <div>
                        <h3>${todo.title}</h3>

                        <p class="${todo.isCompleted ? "completed" : "pending"}">
                            ${todo.isCompleted ? "✅ Completed" : "❌ Pending"}
                        </p>
                    </div>

                    <div class="actions">

                        <button onclick="editTodo(${todo.id})">
                            Edit
                        </button>

                        <button onclick="deleteTodo(${todo.id})">
                            Delete
                        </button>

                    </div>

                </div>
                `;

            });

        });

}

function saveTodo() {

    if (editingId == null) {
        addTodo();
    }
    else {
        updateTodo();
    }

}

function addTodo() {

    const title = document.getElementById("title").value.trim();

    if (title === "") {

        alert("Please enter a Todo title.");
        return;

    }

    const todo = {

        title: title,
        isCompleted: document.getElementById("completed").checked

    };

    fetch(apiUrl, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(todo)

    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to create Todo");
        }

        return response.json();

    })
    .then(() => {

        clearForm();
        loadTodos();

    })
    .catch(error => {

        console.log(error);
        alert(error.message);

    });

}

function editTodo(id) {

    fetch(apiUrl + "/" + id)

        .then(response => response.json())

        .then(todo => {

            editingId = id;

            document.getElementById("title").value = todo.title;

            document.getElementById("completed").checked = todo.isCompleted;

            document.getElementById("saveButton").innerText = "Update Todo";

        });

}

function updateTodo() {

    const title = document.getElementById("title").value.trim();

    if (title === "") {

        alert("Please enter a Todo title.");
        return;

    }

    const todo = {

        id: editingId,

        title: title,

        isCompleted: document.getElementById("completed").checked

    };

    fetch(apiUrl + "/" + editingId, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(todo)

    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to update Todo");
        }

        return response.text();

    })
    .then(() => {

        editingId = null;

        clearForm();

        document.getElementById("saveButton").innerText = "Add Todo";

        loadTodos();

    })
    .catch(error => {

        console.log(error);
        alert(error.message);

    });

}

function deleteTodo(id) {

    if (!confirm("Are you sure you want to delete this Todo?"))
        return;

    fetch(apiUrl + "/" + id, {

        method: "DELETE"

    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to delete Todo");
        }

        loadTodos();

    })
    .catch(error => {

        console.log(error);
        alert(error.message);

    });

}

function clearForm() {

    document.getElementById("title").value = "";

    document.getElementById("completed").checked = false;

}
using Microsoft.AspNetCore.Mvc;
using ToDoAPI.Models;

namespace ToDoAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TodoController : ControllerBase
{
    private static List<Todo> todos = new List<Todo>()
    {
        new Todo
        {
            Id = 1,
            Title = "Homework",
            IsCompleted = false
        },
        new Todo
        {
            Id = 2,
            Title = "Build Frontend Page",
            IsCompleted = false
        },
        new Todo
        {
            Id = 3,
            Title = "Build Login Page",
            IsCompleted = true
        },
        new Todo
        {
            Id = 4,
            Title = "Build Admin Page",
            IsCompleted = false
        }
    };
    [HttpGet]
    public IActionResult GetAllTodos()
    {
        return Ok(todos);
    }
    [HttpGet("{id}")]
    public IActionResult GetTodoById(int id)
    {
        var todo = todos.FirstOrDefault(t => t.Id == id);

        if (todo == null)
        {
            return NotFound("Todo not found");
        }

        return Ok(todo);
    }
   [HttpPost]
public IActionResult CreateTodo([FromBody] Todo todo)
{
    todo.Id = todos.Count == 0 ? 1 : todos.Max(t => t.Id) + 1;

    todos.Add(todo);

    return Ok(todo);
}
    [HttpPut("{id}")]
    public IActionResult UpdateTodo(int id, [FromBody] Todo updatedTodo)
    {
        var todo = todos.FirstOrDefault(t => t.Id == id);

        if (todo == null)
        {
            return NotFound("Todo not found");
        }

        todo.Title = updatedTodo.Title;
        todo.IsCompleted = updatedTodo.IsCompleted;

        return Ok(todo);
    }
    [HttpDelete("{id}")]
    public IActionResult DeleteTodo(int id)
    {
        var todo = todos.FirstOrDefault(t => t.Id == id);

        if (todo == null)
        {
            return NotFound("Todo not found");
        }

        todos.Remove(todo);

        return Ok("Todo Deleted Successfully");
    }
}
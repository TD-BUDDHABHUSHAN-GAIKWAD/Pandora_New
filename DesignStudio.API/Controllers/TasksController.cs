using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using DesignStudio.Application.DTOs;
using DesignStudio.Application.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DesignStudio.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly ITaskService _taskService;

        public TasksController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        [HttpGet]
        public async Task<IActionResult> GetTasks()
        {
            var tasks = await _taskService.GetAllTasksAsync();
            var mapped = tasks.Select(t => new
            {
                id = t.TaskId,
                title = t.TaskName,
                assignee = t.AssignedTo,
                priority = t.Priority,
                type = t.Status,
                dueDate = t.DueDate,
                description = t.Description
            });
            return Ok(mapped);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetTask(int id)
        {
            var t = await _taskService.GetTaskByIdAsync(id);
            if (t == null)
            {
                return NotFound();
            }
            return Ok(new
            {
                id = t.TaskId,
                title = t.TaskName,
                assignee = t.AssignedTo,
                priority = t.Priority,
                type = t.Status,
                dueDate = t.DueDate,
                description = t.Description
            });
        }

        [HttpPost]
        public async Task<IActionResult> CreateTask([FromBody] TaskInput input)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var createDto = new CreateTaskDto
            {
                TaskName = input.Title,
                Status = input.Type ?? "New",
                DueDate = input.DueDate ?? DateTime.UtcNow.AddDays(7),
                Priority = input.Priority ?? "Medium",
                AssignedTo = input.Assignee ?? "Unassigned",
                Description = input.Description,
                AssignedBy = "System",
                Remarks = ""
            };

            var created = await _taskService.CreateTaskAsync(createDto);
            return CreatedAtAction(nameof(GetTask), new { id = created.TaskId }, new
            {
                id = created.TaskId,
                title = created.TaskName,
                assignee = created.AssignedTo,
                priority = created.Priority,
                type = created.Status,
                dueDate = created.DueDate,
                description = created.Description
            });
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateTask(int id, [FromBody] TaskInput input)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existing = await _taskService.GetTaskByIdAsync(id);
            if (existing == null)
            {
                return NotFound();
            }

            var updateDto = new UpdateTaskDto
            {
                TaskId = id,
                TaskName = input.Title ?? existing.TaskName,
                Status = input.Type ?? existing.Status,
                DueDate = input.DueDate ?? existing.DueDate,
                Priority = input.Priority ?? existing.Priority,
                AssignedTo = input.Assignee ?? existing.AssignedTo,
                Description = input.Description ?? existing.Description,
                AssignedBy = existing.AssignedBy,
                Remarks = existing.Remarks
            };

            var updated = await _taskService.UpdateTaskAsync(id, updateDto);
            return Ok(new
            {
                id = updated.TaskId,
                title = updated.TaskName,
                assignee = updated.AssignedTo,
                priority = updated.Priority,
                type = updated.Status,
                dueDate = updated.DueDate,
                description = updated.Description
            });
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteTask(int id)
        {
            try
            {
                await _taskService.DeleteTaskAsync(id);
                return NoContent();
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
        }
    }

    public class TaskInput
    {
        public string Title { get; set; } = string.Empty;
        public string? Type { get; set; }
        public DateTime? DueDate { get; set; }
        public string? Priority { get; set; }
        public string? Assignee { get; set; }
        public string? Description { get; set; }
    }
}

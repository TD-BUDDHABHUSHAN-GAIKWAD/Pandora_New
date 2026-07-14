using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FluentValidation;
using DesignStudio.Application.DTOs;
using DesignStudio.Application.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DesignStudio.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WorkqueueController : ControllerBase
    {
        private readonly ITaskService _taskService;
        private readonly IValidator<CreateTaskDto> _createValidator;
        private readonly IValidator<UpdateTaskDto> _updateValidator;
        private readonly IValidator<ReassignTaskDto> _reassignValidator;

        public WorkqueueController(
            ITaskService taskService,
            IValidator<CreateTaskDto> createValidator,
            IValidator<UpdateTaskDto> updateValidator,
            IValidator<ReassignTaskDto> reassignValidator)
        {
            _taskService = taskService;
            _createValidator = createValidator;
            _updateValidator = updateValidator;
            _reassignValidator = reassignValidator;
        }

        [HttpGet("tasks")]
        [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(IEnumerable<TaskDto>))]
        public async Task<IActionResult> GetAllTasks()
        {
            var tasks = await _taskService.GetAllTasksAsync();
            return Ok(tasks);
        }

        [HttpGet("tasks/{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(TaskDto))]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetTaskById(int id)
        {
            var task = await _taskService.GetTaskByIdAsync(id);
            if (task == null)
            {
                return NotFound(new { Message = $"Task with ID {id} was not found." });
            }
            return Ok(task);
        }

        [HttpPost("tasks")]
        [ProducesResponseType(StatusCodes.Status201Created, Type = typeof(TaskDto))]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> CreateTask([FromBody] CreateTaskDto createTaskDto)
        {
            var validationResult = await _createValidator.ValidateAsync(createTaskDto);
            if (!validationResult.IsValid)
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine("\n[API VALIDATION FAILURE - CREATE TASK]");
                foreach (var failure in validationResult.Errors)
                {
                    Console.WriteLine($"Property: {failure.PropertyName} | Error: {failure.ErrorMessage}");
                }
                Console.WriteLine();
                Console.ResetColor();

                return BadRequest(validationResult.ToDictionary());
            }

            var createdTask = await _taskService.CreateTaskAsync(createTaskDto);
            return Created($"/api/workqueue/tasks/{createdTask.TaskId}", createdTask);
        }

        [HttpPut("tasks/{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(TaskDto))]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateTask(int id, [FromBody] UpdateTaskDto updateTaskDto)
        {
            if (id != updateTaskDto.TaskId)
            {
                return BadRequest(new { Message = "Task ID in URL path does not match Task ID in request body." });
            }

            var validationResult = await _updateValidator.ValidateAsync(updateTaskDto);
            if (!validationResult.IsValid)
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine($"\n[API VALIDATION FAILURE - UPDATE TASK {id}]");
                foreach (var failure in validationResult.Errors)
                {
                    Console.WriteLine($"Property: {failure.PropertyName} | Error: {failure.ErrorMessage}");
                }
                Console.WriteLine();
                Console.ResetColor();

                return BadRequest(validationResult.ToDictionary());
            }

            try
            {
                var updatedTask = await _taskService.UpdateTaskAsync(id, updateTaskDto);
                return Ok(updatedTask);
            }
            catch (KeyNotFoundException ex)
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine($"\n[API ERROR - TASK NOT FOUND] {ex.Message}\n");
                Console.ResetColor();
                return NotFound(new { Message = ex.Message });
            }
        }

        [HttpDelete("tasks/{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeleteTask(int id)
        {
            try
            {
                await _taskService.DeleteTaskAsync(id);
                return NoContent();
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { Message = ex.Message });
            }
        }

        [HttpPut("tasks/{id:int}/reassign")]
        [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(TaskDto))]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> ReassignTask(int id, [FromBody] ReassignTaskDto reassignTaskDto)
        {
            var validationResult = await _reassignValidator.ValidateAsync(reassignTaskDto);
            if (!validationResult.IsValid)
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine($"\n[API VALIDATION FAILURE - REASSIGN TASK {id}]");
                foreach (var failure in validationResult.Errors)
                {
                    Console.WriteLine($"Property: {failure.PropertyName} | Error: {failure.ErrorMessage}");
                }
                Console.WriteLine();
                Console.ResetColor();

                return BadRequest(validationResult.ToDictionary());
            }

            try
            {
                var updatedTask = await _taskService.ReassignTaskAsync(id, reassignTaskDto);
                return Ok(updatedTask);
            }
            catch (KeyNotFoundException ex)
            {
                Console.ForegroundColor = ConsoleColor.Yellow;
                Console.WriteLine($"\n[API ERROR - TASK NOT FOUND] {ex.Message}\n");
                Console.ResetColor();
                return NotFound(new { Message = ex.Message });
            }
        }
    }
}


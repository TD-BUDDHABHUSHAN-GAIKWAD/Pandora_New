using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using AutoMapper;
using DesignStudio.Application.DTOs;
using DesignStudio.Application.Interfaces;
using TaskEntity = DesignStudio.Domain.Entities.Task;

namespace DesignStudio.Application.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;
        private readonly IMapper _mapper;

        public TaskService(ITaskRepository taskRepository, IMapper mapper)
        {
            _taskRepository = taskRepository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<TaskDto>> GetAllTasksAsync()
        {
            var tasks = await _taskRepository.GetAllAsync();
            return _mapper.Map<IEnumerable<TaskDto>>(tasks);
        }

        public async Task<TaskDto?> GetTaskByIdAsync(int id)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            if (task == null) return null;
            return _mapper.Map<TaskDto>(task);
        }

        public async Task<TaskDto> CreateTaskAsync(CreateTaskDto createTaskDto)
        {
            var task = _mapper.Map<TaskEntity>(createTaskDto);
            task.DueDate = DateTime.SpecifyKind(task.DueDate, DateTimeKind.Utc);
            task.CreatedAt = DateTime.UtcNow;
            task.UpdatedAt = DateTime.UtcNow;
            
            var createdTask = await _taskRepository.AddAsync(task);
            return _mapper.Map<TaskDto>(createdTask);
        }

        public async Task<TaskDto> UpdateTaskAsync(int id, UpdateTaskDto updateTaskDto)
        {
            var existingTask = await _taskRepository.GetByIdAsync(id);
            if (existingTask == null)
            {
                throw new KeyNotFoundException($"Task with ID {id} not found.");
            }

            _mapper.Map(updateTaskDto, existingTask);
            existingTask.DueDate = DateTime.SpecifyKind(existingTask.DueDate, DateTimeKind.Utc);
            existingTask.UpdatedAt = DateTime.UtcNow;

            await _taskRepository.UpdateAsync(existingTask);
            return _mapper.Map<TaskDto>(existingTask);
        }

        public async System.Threading.Tasks.Task DeleteTaskAsync(int id)
        {
            var existingTask = await _taskRepository.GetByIdAsync(id);
            if (existingTask == null)
            {
                throw new KeyNotFoundException($"Task with ID {id} not found.");
            }

            await _taskRepository.DeleteAsync(existingTask);
        }

        public async Task<TaskDto> ReassignTaskAsync(int id, ReassignTaskDto reassignTaskDto)
        {
            var existingTask = await _taskRepository.GetByIdAsync(id);
            if (existingTask == null)
            {
                throw new KeyNotFoundException($"Task with ID {id} not found.");
            }

            var oldAssignee = existingTask.AssignedTo;
            existingTask.AssignedTo = reassignTaskDto.NewAssignee;
            existingTask.Remarks = $"Reassigned from '{oldAssignee}' to '{reassignTaskDto.NewAssignee}' on {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss} UTC. Reason: {reassignTaskDto.Reason}. \n{existingTask.Remarks}";
            existingTask.UpdatedAt = DateTime.UtcNow;

            await _taskRepository.UpdateAsync(existingTask);
            return _mapper.Map<TaskDto>(existingTask);
        }

        public async Task<DashboardSummaryDto> GetDashboardSummaryAsync(string currentUser)
        {
            var allTasks = await _taskRepository.GetAllAsync();
            var taskList = System.Linq.Enumerable.ToList(allTasks);

            var summary = new DashboardSummaryDto
            {
                TotalTasksCount = taskList.Count,
                MyPendingTasksCount = System.Linq.Enumerable.Count(taskList, t => t.AssignedTo == currentUser && t.Status != "Completed"),
                CriticalTasksCount = System.Linq.Enumerable.Count(taskList, t => t.Priority == "Critical" || t.Priority == "High"),
                OverdueTasksCount = System.Linq.Enumerable.Count(taskList, t => t.DueDate < DateTime.UtcNow && t.Status != "Completed"),
                TasksByPriority = System.Linq.Enumerable.ToDictionary(
                    System.Linq.Enumerable.GroupBy(taskList, t => t.Priority),
                    g => g.Key,
                    g => System.Linq.Enumerable.Count(g)
                ),
                TasksByStatus = System.Linq.Enumerable.ToDictionary(
                    System.Linq.Enumerable.GroupBy(taskList, t => t.Status),
                    g => g.Key,
                    g => System.Linq.Enumerable.Count(g)
                ),
                RecentTasks = System.Linq.Enumerable.ToList(
                    System.Linq.Enumerable.Select(
                        System.Linq.Enumerable.Take(
                            System.Linq.Enumerable.OrderBy(
                                System.Linq.Enumerable.Where(taskList, t => t.Status != "Completed"),
                                t => t.DueDate
                            ),
                            5
                        ),
                        t => _mapper.Map<TaskDto>(t)
                    )
                )
            };

            return summary;
        }
    }
}


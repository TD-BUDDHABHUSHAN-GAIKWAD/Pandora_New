using System.Collections.Generic;
using System.Threading.Tasks;
using DesignStudio.Application.DTOs;

namespace DesignStudio.Application.Interfaces
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskDto>> GetAllTasksAsync();
        Task<TaskDto?> GetTaskByIdAsync(int id);
        Task<TaskDto> CreateTaskAsync(CreateTaskDto createTaskDto);
        Task<TaskDto> UpdateTaskAsync(int id, UpdateTaskDto updateTaskDto);
        Task DeleteTaskAsync(int id);
        Task<TaskDto> ReassignTaskAsync(int id, ReassignTaskDto reassignTaskDto);
        Task<DashboardSummaryDto> GetDashboardSummaryAsync(string currentUser);
    }
}


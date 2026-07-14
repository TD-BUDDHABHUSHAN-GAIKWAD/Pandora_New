using System.Collections.Generic;

namespace DesignStudio.Application.DTOs
{
    public class DashboardSummaryDto
    {
        public int TotalTasksCount { get; set; }
        public int MyPendingTasksCount { get; set; }
        public int CriticalTasksCount { get; set; }
        public int OverdueTasksCount { get; set; }
        public Dictionary<string, int> TasksByPriority { get; set; } = new();
        public Dictionary<string, int> TasksByStatus { get; set; } = new();
        public List<TaskDto> RecentTasks { get; set; } = new();
    }
}


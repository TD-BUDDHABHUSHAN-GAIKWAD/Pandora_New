using System;

namespace DesignStudio.Application.DTOs
{
    public class CreateTaskDto
    {
        public string TaskName { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string AssignedTo { get; set; } = string.Empty;
        public string AssignedBy { get; set; } = string.Empty;
        public string Priority { get; set; } = "Medium";
        public string Status { get; set; } = "New";
        public DateTime DueDate { get; set; }
        public string? Remarks { get; set; }
    }
}


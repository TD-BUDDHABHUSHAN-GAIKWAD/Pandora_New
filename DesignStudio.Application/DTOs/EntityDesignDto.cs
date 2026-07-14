using System;

namespace DesignStudio.Application.DTOs
{
    public class EntityDesignDto
    {
        public int EntityDesignId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Status { get; set; } = "Draft";
        public string Version { get; set; } = "1.0.0";
        public string FieldsJson { get; set; } = "[]";
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }
}


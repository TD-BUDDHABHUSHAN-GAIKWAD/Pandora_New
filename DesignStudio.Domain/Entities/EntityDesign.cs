using System;

namespace DesignStudio.Domain.Entities
{
    public class EntityDesign
    {
        public int EntityDesignId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty; // Policy, Claim, Member, Quote
        public string? Description { get; set; }
        public string Status { get; set; } = "Draft"; // Draft, Active, Terminated
        public string Version { get; set; } = "1.0.0";
        public string FieldsJson { get; set; } = "[]"; // Serialized attribute fields JSON
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}


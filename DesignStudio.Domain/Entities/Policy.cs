using System;

namespace DesignStudio.Domain.Entities
{
    public class Policy
    {
        public int PolicyId { get; set; }
        public string PolicyName { get; set; } = string.Empty;
        public decimal Premium { get; set; }
        public string? Description { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}

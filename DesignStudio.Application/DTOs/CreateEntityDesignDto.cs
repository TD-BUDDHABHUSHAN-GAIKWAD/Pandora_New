namespace DesignStudio.Application.DTOs
{
    public class CreateEntityDesignDto
    {
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Version { get; set; } = "1.0.0";
        public string FieldsJson { get; set; } = "[]";
    }
}


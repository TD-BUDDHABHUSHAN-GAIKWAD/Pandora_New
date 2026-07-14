using System;
using System.Collections.Generic;
using System.Text;
using System.Text.Json;

namespace DesignStudio.Application.DTO
{
    public class BusinessEntityDesignDTO
    {
        public int Id { get; set; }
        public string Name { get; set; }

        public string DesignJson { get; set; } = string.Empty;

        public string JsonData { get; set; } = string.Empty;

        public string SearchJson { get; set; } = string.Empty;

        public string RelationJson { get; set; } = string.Empty;

        public string RepostJson { get; set; } = string.Empty;

        public string RuleJson { get; set; } = string.Empty;

        public DateOnly EffectiveDate { get; set; }

        public int Type { get; set; }

        public int Category { get; set; }

        public int Status { get; set; }

        public DateOnly TermDate { get; set; }

        public int TermReason { get; set; }

        public int WorkFlow { get; set; }

        public bool IsTemplate { get; set; }

        public float VersionNumber { get; set; }

        public bool IsAnchor { get; set; }
    }
}

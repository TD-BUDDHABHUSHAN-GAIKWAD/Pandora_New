using DesignStudio.Domain.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace DesignStudio.Domain.Entities
{
    public class BusinessEntityDesign:BaseEntity
    {
        [Column(TypeName ="jsonb")]
        public string DesignJson { get; set; } = string.Empty;

        [Column(TypeName = "jsonb")]
        public string JsonData { get; set; } = string.Empty;

        [Column(TypeName = "jsonb")]
        public string SearchJson { get; set; } = string.Empty;

        [Column(TypeName = "jsonb")]
        public string RelationJson { get; set; } = string.Empty;

        [Column(TypeName = "jsonb")]
        public string RepostJson { get; set; } = string.Empty;

        [Column(TypeName = "jsonb")]
        public string RuleJson { get; set; } = string.Empty;

        public DateOnly EffectiveDate { get; set; }
        public int Type { get; set; }
        public int Category { get; set; }
        public int Status { get; set; }
        public  DateOnly TermDate { get; set; }
        public int TermReason {  get; set; }
        public int WorkFlow {  get; set; }
        public bool IsTemplate {  get; set; }
        public float VersionNumber { get; set; }
        public bool IsAnchor { get; set; }
        


       

       
    }
}

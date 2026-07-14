using DesignStudio.Domain.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Net.NetworkInformation;
using System.Text;

namespace DesignStudio.Domain.Entities
{
    public class BusinessEntityInstance : BaseEntity
    {
      public DateOnly EffectiveDate {  get; set; }
       public float VersionNumber { get; set; }
       public int  DesignID { get; set; }
        [Column(TypeName = "jsonb")]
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
        public int Status { get; set; }
        public DateOnly TermDate { get; set; }
        public int TermReason { get; set; }
        public int WorkFlow { get; set; }
        public bool IsTemplate { get; set; }

    }
}

using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text;

namespace DesignStudio.Domain.Common
{
    public abstract class BaseEntity
    {
        [Key]
        public int ID { get; set; }

        [Column(TypeName = "varchar(100)")]
        public string Name { get; set; } = string.Empty;

        [Column(TypeName = "varchar(500)")]
        public string Description { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }= DateTime.UtcNow;

        public DateTime LastUpdatedAt {  get; set; }= DateTime.UtcNow;

        public  int LastUpdatedBy {  get; set; }

        public DateTime? ModifiedAt { get; set; }

        public int? ModifiedBy { get; set; }

        public bool IsActive { get; set; } = true;



    }
}

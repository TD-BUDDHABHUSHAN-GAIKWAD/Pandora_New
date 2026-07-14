using Microsoft.EntityFrameworkCore;
using DesignStudio.Domain.Entities;

namespace DesignStudio.Persistence.Context
{
    public class InsuranceDbContext : DbContext
    {
        public InsuranceDbContext(DbContextOptions<InsuranceDbContext> options) : base(options)
        {
        }

        public DbSet<DesignStudio.Domain.Entities.Task> Tasks { get; set; }
        public DbSet<EntityDesign> EntityDesigns { get; set; }
        public DbSet<Policy> Policies { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<DesignStudio.Domain.Entities.Task>(entity =>
            {
                entity.HasKey(e => e.TaskId);
                entity.Property(e => e.TaskName).IsRequired().HasMaxLength(150);
                entity.Property(e => e.AssignedTo).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Priority).IsRequired().HasMaxLength(20);
                entity.Property(e => e.Status).IsRequired().HasMaxLength(20);
                entity.Property(e => e.DueDate).IsRequired();
            });

            modelBuilder.Entity<EntityDesign>(entity =>
            {
                entity.HasKey(e => e.EntityDesignId);
                entity.Property(e => e.Name).IsRequired().HasMaxLength(150);
                entity.Property(e => e.Type).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Status).IsRequired().HasMaxLength(20);
                entity.Property(e => e.Version).IsRequired().HasMaxLength(20);
                entity.Property(e => e.FieldsJson).IsRequired().HasDefaultValue("[]");
            });

            modelBuilder.Entity<Policy>(entity =>
            {
                entity.HasKey(e => e.PolicyId);
                entity.Property(e => e.PolicyName).IsRequired().HasMaxLength(150);
                entity.Property(e => e.Premium).IsRequired();
            });
        }
    }
}


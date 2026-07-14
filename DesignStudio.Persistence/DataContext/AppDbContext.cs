using DesignStudio.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace DesignStudio.Persistence.DataContext
{
    public class AppDbContext :DbContext
    {
        public AppDbContext(DbContextOptions options) : base(options)
        {
        }

        public DbSet<BusinessEntityDesign> Tbl_BusinessEntityDesign { get; set; }
        public DbSet<BusinessEntityInstance> Tbl_BusinessEntityInstance {  get; set; }
    }
}

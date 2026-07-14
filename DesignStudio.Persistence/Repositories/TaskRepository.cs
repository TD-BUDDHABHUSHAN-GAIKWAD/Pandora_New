using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using DesignStudio.Application.Interfaces;
using TaskEntity = DesignStudio.Domain.Entities.Task;
using DesignStudio.Persistence.Context;

namespace DesignStudio.Persistence.Repositories
{
    public class TaskRepository : ITaskRepository
    {
        private readonly InsuranceDbContext _dbContext;

        public TaskRepository(InsuranceDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<IEnumerable<TaskEntity>> GetAllAsync()
        {
            return await _dbContext.Tasks.ToListAsync();
        }

        public async Task<TaskEntity?> GetByIdAsync(int id)
        {
            return await _dbContext.Tasks.FindAsync(id);
        }

        public async Task<TaskEntity> AddAsync(TaskEntity task)
        {
            await _dbContext.Tasks.AddAsync(task);
            await _dbContext.SaveChangesAsync();
            return task;
        }

        public async System.Threading.Tasks.Task UpdateAsync(TaskEntity task)
        {
            _dbContext.Tasks.Update(task);
            await _dbContext.SaveChangesAsync();
        }

        public async System.Threading.Tasks.Task DeleteAsync(TaskEntity task)
        {
            _dbContext.Tasks.Remove(task);
            await _dbContext.SaveChangesAsync();
        }
    }
}


using DesignStudio.Domain.Common;
using DesignStudio.Persistence.DataContext;
using DesignStudio.Persistence.Repositeries.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using System.Text;

namespace DesignStudio.Persistence.Repositeries.Implimentations
{
    public class GenericRepository<T> : IGenericRepository<T> where T : BaseEntity
    {
        private readonly AppDbContext db;
        private readonly DbSet<T> dbset;

        public GenericRepository(AppDbContext db)
        {
            this.db = db;
            this.dbset = db.Set<T>();

        }

        public async Task AddAsync(T entity,CancellationToken ct = default)
        {
          await dbset.AddAsync(entity,ct);
        }

        

        public async Task<bool> DeleteAsync(int id,CancellationToken ct = default)
        {
            var entiity = await dbset.FindAsync(new object[] {id});
            if(entiity == null)
            {
                return false;
            }
            dbset.Remove(entiity);
            return true;
        }
        public void Update(T entity)
            => dbset.Update(entity);

     

        public async Task<IEnumerable<T>> FindAsync(Expression<Func<T, bool>> predicate, bool asNoTracking = true, CancellationToken ct = default)
        {
            IQueryable<T> query = dbset.Where(predicate);
            if(asNoTracking) query = query.AsNoTracking();
            return await query.ToListAsync(ct);

        }

        public async Task<IEnumerable<T>> GetAllAsync(bool asNoTracking = true, CancellationToken ct = default)
        {
            IQueryable<T> query = dbset;
            if (asNoTracking) query = query.AsNoTracking();
            return  await query.ToListAsync(ct);
        }



        public async Task<T?> GetByIdAsync(int id, CancellationToken ct = default)

            => await dbset.FindAsync(new object[] { id }, ct);
        

        public async Task<PageResult<T>> GetPagedAsync(int PageNumber, int PageSize,  CancellationToken ct = default)
        {
            IQueryable<T> query = dbset.AsNoTracking();

          

            var totalCount = await query.CountAsync(ct);

            var items = await query
                 .Skip((PageNumber -1) * PageSize)
                 .Take(PageSize)
                 .ToListAsync();

            return new PageResult<T>
            {
                Items = items,
                TotalCount = totalCount,
                PageNumber = PageNumber,
                PageSize = PageSize
            };

        }

        
          

        public async Task<int> SaveChnagesAsync(CancellationToken ct = default)
        
             => await db.SaveChangesAsync(ct);
        
    }
}


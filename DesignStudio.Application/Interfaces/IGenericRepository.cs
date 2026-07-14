using DesignStudio.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace DesignStudio.Persistence.Repositeries.Interfaces
{
    public interface IGenericRepository<T> where T : BaseEntity
    {
        public Task AddAsync(T entity, CancellationToken ct = default);
        
        public Task<T?> GetByIdAsync(int id, CancellationToken ct = default);
        public Task<IEnumerable<T>> GetAllAsync(bool asNoTracking = true, CancellationToken ct = default);

        public void Update(T entity);

        public Task<bool> DeleteAsync(int id, CancellationToken ct = default);
     
        public Task<IEnumerable<T>> FindAsync(
            Expression<Func<T, bool>> predicate,
            bool asNoTracking = true,
            CancellationToken ct = default);

        public Task<PageResult<T>> GetPagedAsync(
             int PageNumber,
              int PageSize,
              CancellationToken ct = default);

        public Task<int> SaveChnagesAsync(CancellationToken ct = default);
    }
}

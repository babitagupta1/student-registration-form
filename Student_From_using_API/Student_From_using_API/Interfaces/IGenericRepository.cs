using System.Linq.Expressions;

namespace Student_From_using_API.Data
{
    public interface IGenericRepository<T> where T : class
    {
        Task<T?> GetByIdAsync(int id);

        Task<IEnumerable<T>> FindAsync(
            Expression<Func<T, bool>> expression,
            string? includeProperties = null
        );

        Task<IEnumerable<T>> GetAllAsync();

        void Add(T entity);
        void AddRange(IEnumerable<T> entities);
        void Update(T entity);
        void Remove(T entity);
        void RemoveRange(IEnumerable<T> entities);
    }
}

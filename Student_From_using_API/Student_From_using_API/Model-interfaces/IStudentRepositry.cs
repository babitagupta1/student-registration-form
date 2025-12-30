using Student_From_using_API.Data;
using Student_From_using_API.Entities;
using System.Threading.Tasks;

namespace Student_From_using_API.Model_interfaces
{
    public interface IStudentRepositry : IGenericRepository<Student>
    {
        Task<Student?> GetByPidAsync(Guid id);
        Task<Student?> GetByIntIdAsync(int id);
        Task<List<Student>> GetAllDataAsync();
    }
}

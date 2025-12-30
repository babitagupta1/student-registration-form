using Student_From_using_API.Data;
using Student_From_using_API.Entities;

namespace Student_From_using_API.Model_interfaces
{
    // Interface for repository
    public interface ITransportationRepository : IGenericRepository<Transportation>
    {
        // You can add custom methods here if needed
        // Example:
        // Task<List<Transportation>> GetByRouteAsync(string route);
    }
}

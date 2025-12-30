using Student_From_using_API.Data;
using Student_From_using_API.Entities;
using Student_From_using_API.Model_interfaces;

namespace Student_From_using_API.Model_repositry
{
    public class TransportationRepository
        : GenericRepository<Transportation>, ITransportationRepository
    {
        public TransportationRepository(AppDbContext context) : base(context)
        {
        }

        // Optional: Implement custom methods here
        // public async Task<List<Transportation>> GetByRouteAsync(string route)
        // {
        //     return await _context.Set<Transportation>()
        //                          .Where(t => t.Route == route)
        //                          .ToListAsync();
        // }
    }
}

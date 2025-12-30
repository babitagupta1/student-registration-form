using Student_From_using_API.Data;
using Student_From_using_API.Entities;
using Student_From_using_API.Model_interfaces;

namespace Student_From_using_API.Model_repositry
{
    public class DisabilityRepository
        : GenericRepository<Disability>, IDisabilityRepositry
    {
        public DisabilityRepository(AppDbContext context) : base(context)
        {
        }
    }
}

using Student_From_using_API.Data;
using Student_From_using_API.Entities;
using Student_From_using_API.Model_interfaces;

namespace Student_From_using_API.Model_repositry
{
    public class FinancialRepository
        : GenericRepository<Financial>, IFinancialRepository
    {
        public FinancialRepository(AppDbContext context) : base(context)
        {
        }
    }
}

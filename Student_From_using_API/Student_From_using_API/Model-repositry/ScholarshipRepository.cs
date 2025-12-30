using Student_From_using_API.Data;
using Student_From_using_API.Entities;
using Student_From_using_API.Model_interfaces;

namespace Student_From_using_API.Model_repositry
{
    public class ScholarshipRepository : GenericRepository<Scholarship>, IscholarshipRepository
    {
        

        public ScholarshipRepository(AppDbContext context) : base(context)
        {
           
        }

       
    }
}

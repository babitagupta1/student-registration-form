
using Student_From_using_API.Data;
using Student_From_using_API.Entities;
using Student_From_using_API.Model_interfaces;

namespace Student_From_using_API.Model_repositry
{
    public class AddressRepositry : GenericRepository<Address>,IAddressRepositry
    {
        public AddressRepositry(AppDbContext context) : base(context)
        {
        }

      
    }
}

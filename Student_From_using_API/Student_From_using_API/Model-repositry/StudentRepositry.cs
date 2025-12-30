using Microsoft.EntityFrameworkCore;
using Student_From_using_API.Data;
using Student_From_using_API.Entities;
using Student_From_using_API.Model_interfaces;

namespace Student_From_using_API.Model_repositry
{
    public class StudentRepositry
        : GenericRepository<Student>, IStudentRepositry
    {
        public StudentRepositry(AppDbContext context)
            : base(context)
        {
        }

        public async Task<Student?> GetByPidAsync(Guid id)
        {
            return await _dbSet
                .Include(s => s.PersonalDetails)
                    .ThenInclude(p => p.CitizenshipInfo)
                .Include(s => s.ContactInfo)
                .Include(s => s.Addresses)
                .Include(s => s.Guardians)
                .Include(s => s.EmergencyContact)
                .Include(s => s.Enrollment)
                .Include(s => s.Documents)
                .Include(s => s.Financial)
                    .ThenInclude(f => f.Scholarship)
                .Include(s => s.Disability)
                .Include(s => s.EthnicityInfo)
                .Include(s => s.Transportation)
                .Include(s => s.Extracurriculars)
                .Include(s => s.Achievements)
                .Include(s => s.AcademicHistories)
                .FirstOrDefaultAsync(s => s.Pid == id);
        }

        public async Task<Student?> GetByIntIdAsync(int id)
        {
            return await _dbSet
                .Include(s => s.PersonalDetails)
                    .ThenInclude(p => p.CitizenshipInfo)
                .Include(s => s.ContactInfo)
                .Include(s => s.Addresses)
                .Include(s => s.Guardians)
                .Include(s => s.EmergencyContact)
                .Include(s => s.Enrollment)
                .Include(s => s.Documents)
                .Include(s => s.Financial)
                    .ThenInclude(f => f.Scholarship)
                .Include(s => s.Disability)
                .Include(s => s.EthnicityInfo)
                .Include(s => s.Transportation)
                .Include(s => s.Extracurriculars)
                .Include(s => s.Achievements)
                .Include(s => s.AcademicHistories)
                .FirstOrDefaultAsync(s => s.Id == id);
        }

        public async Task<List<Student>> GetAllDataAsync()
        {
            return _dbSet
                .Include(s => s.PersonalDetails)
                    .ThenInclude(p => p.CitizenshipInfo)
                .Include(s => s.ContactInfo)
                .Include(s => s.Addresses)
                .Include(s => s.Guardians)
                .Include(s => s.EmergencyContact)
                .Include(s => s.Enrollment)
                .Include(s => s.Documents)
                .Include(s => s.Financial)
                    .ThenInclude(f => f.Scholarship)
                .Include(s => s.Disability)
                .Include(s => s.EthnicityInfo)
                .Include(s => s.Transportation)
                .Include(s => s.Extracurriculars)
                .Include(s => s.Achievements)
                .Include(s => s.AcademicHistories)
                .ToList();
        }
    }
}

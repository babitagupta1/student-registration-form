using Student_From_using_API.DTOs;
using Student_From_using_API.Entities;
using System;

namespace Student_From_using_API.Services
{
    public interface IStudentService
    {
        Task<IEnumerable<Student>> GetAllStudentsAsync();
        Task<Student?> GetStudentByIdAsync(Guid id);
        Task<Student?> GetStudentByIntIdAsync(int id);
        Task<Student> CreateStudentAsync(StudentCreationDto studentDto);
        Task<Student?> UpdateStudentAsync(Guid id, StudentCreationDto studentDto);
        Task<Student?> UpdateStudentByIntIdAsync(int id, StudentCreationDto studentDto);
        Task<bool> DeleteStudentAsync(Guid id);
        Task<bool> DeleteStudentByIntIdAsync(int id);
    }
}

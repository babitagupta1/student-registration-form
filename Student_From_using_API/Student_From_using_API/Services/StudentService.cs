using AutoMapper;
using Student_From_using_API.Data;
using Student_From_using_API.DTOs;
using Student_From_using_API.Entities;

namespace Student_From_using_API.Services
{
    public class StudentService : IStudentService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment _env;

        public StudentService(IUnitOfWork unitOfWork, IMapper mapper, IWebHostEnvironment env)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _env = env;
        }

        // Get all students
        public async Task<IEnumerable<Student>> GetAllStudentsAsync() =>
            await _unitOfWork.StudentRepositry.GetAllDataAsync();

        // Get student by GUID
        public async Task<Student?> GetStudentByIdAsync(Guid id) =>
            await _unitOfWork.StudentRepositry.GetByPidAsync(id);

        // Get student by integer ID
        public async Task<Student?> GetStudentByIntIdAsync(int id) =>
            await _unitOfWork.StudentRepositry.GetByIntIdAsync(id);

        // Create new student
        public async Task<Student> CreateStudentAsync(StudentCreationDto dto)
        {
            // Map basic fields
            var student = _mapper.Map<Student>(dto);

            // Handle Photo
            if (dto.Photo != null)
            {
                student.PhotoPath = await SaveFileAsync(dto.Photo, "photos");
            }

            // Handle Documents
            if (dto.Documents != null && dto.Documents.Any())
            {
                student.Documents = new List<Document>();
                foreach (var file in dto.Documents)
                {
                    var path = await SaveFileAsync(file, "documents");
                    student.Documents.Add(new Document { Type = file.FileName, FilePath = path });
                }
            }

            _unitOfWork.StudentRepositry.Add(student);
            await _unitOfWork.SaveChangeAsync();

            return student;
        }

        // Update existing student by GUID
        public async Task<Student?> UpdateStudentAsync(Guid id, StudentCreationDto dto)
        {
            var student = await _unitOfWork.StudentRepositry.GetByPidAsync(id);
            if (student == null) return null;

            return await UpdateStudentEntityAsync(student, dto);
        }

        // Update existing student by integer ID
        public async Task<Student?> UpdateStudentByIntIdAsync(int id, StudentCreationDto dto)
        {
            var student = await _unitOfWork.StudentRepositry.GetByIntIdAsync(id);
            if (student == null) return null;

            return await UpdateStudentEntityAsync(student, dto);
        }

        // Helper method for updating student entity
        private async Task<Student> UpdateStudentEntityAsync(Student student, StudentCreationDto dto)
        {
            // Update basic fields
            student.FirstName = dto.FirstName;
            student.MiddleName = dto.MiddleName;
            student.LastName = dto.LastName;
            student.Email = dto.Email;
            student.Gender = _mapper.Map<Student>(new StudentCreationDto { Gender = dto.Gender }).Gender;

            // Update or create PersonalDetails
            if (dto.PersonalDetails != null)
            {
                if (student.PersonalDetails == null)
                {
                    student.PersonalDetails = _mapper.Map<PersonalDetails>(dto.PersonalDetails);
                }
                else
                {
                    _mapper.Map(dto.PersonalDetails, student.PersonalDetails);
                    
                    // Update nested CitizenshipInfo
                    if (dto.PersonalDetails.CitizenshipInfo != null)
                    {
                        if (student.PersonalDetails.CitizenshipInfo == null)
                        {
                            student.PersonalDetails.CitizenshipInfo = _mapper.Map<CitizenshipInfo>(dto.PersonalDetails.CitizenshipInfo);
                        }
                        else
                        {
                            _mapper.Map(dto.PersonalDetails.CitizenshipInfo, student.PersonalDetails.CitizenshipInfo);
                        }
                    }
                }
            }

            // Update ContactInfo
            if (dto.ContactInfo != null)
            {
                if (student.ContactInfo == null)
                    student.ContactInfo = _mapper.Map<ContactInfo>(dto.ContactInfo);
                else
                    _mapper.Map(dto.ContactInfo, student.ContactInfo);
            }

            // Update EmergencyContact
            if (dto.EmergencyContact != null)
            {
                if (student.EmergencyContact == null)
                    student.EmergencyContact = _mapper.Map<EmergencyContact>(dto.EmergencyContact);
                else
                    _mapper.Map(dto.EmergencyContact, student.EmergencyContact);
            }

            // Update Enrollment
            if (dto.Enrollment != null)
            {
                if (student.Enrollment == null)
                    student.Enrollment = _mapper.Map<Enrollment>(dto.Enrollment);
                else
                    _mapper.Map(dto.Enrollment, student.Enrollment);
            }

            // Update Financial
            if (dto.Financial != null)
            {
                if (student.Financial == null)
                {
                    student.Financial = _mapper.Map<Financial>(dto.Financial);
                }
                else
                {
                    _mapper.Map(dto.Financial, student.Financial);
                    
                    // Update nested Scholarship
                    if (dto.Financial.Scholarship != null)
                    {
                        if (student.Financial.Scholarship == null)
                        {
                            student.Financial.Scholarship = _mapper.Map<Scholarship>(dto.Financial.Scholarship);
                        }
                        else
                        {
                            _mapper.Map(dto.Financial.Scholarship, student.Financial.Scholarship);
                        }
                    }
                }
            }

            // Update Disability
            if (dto.Disability != null)
            {
                if (student.Disability == null)
                    student.Disability = _mapper.Map<Disability>(dto.Disability);
                else
                    _mapper.Map(dto.Disability, student.Disability);
            }

            // Update EthnicityInfo
            if (dto.EthnicityInfo != null)
            {
                if (student.EthnicityInfo == null)
                    student.EthnicityInfo = _mapper.Map<EthnicityInfo>(dto.EthnicityInfo);
                else
                    _mapper.Map(dto.EthnicityInfo, student.EthnicityInfo);
            }

            // Update Transportation
            if (dto.Transportation != null)
            {
                if (student.Transportation == null)
                    student.Transportation = _mapper.Map<Transportation>(dto.Transportation);
                else
                    _mapper.Map(dto.Transportation, student.Transportation);
            }

            // Update collections (Addresses, Guardians, etc.)
            UpdateCollection(student.Addresses, dto.Addresses, student);
            UpdateCollection(student.Guardians, dto.Guardians, student);
            UpdateCollection(student.Extracurriculars, dto.Extracurriculars, student);
            UpdateCollection(student.Achievements, dto.Achievements, student);
            UpdateCollection(student.AcademicHistories, dto.AcademicHistories, student);

            // Handle Photo
            if (dto.Photo != null)
            {
                student.PhotoPath = await SaveFileAsync(dto.Photo, "photos");
            }

            // Handle Documents - add new ones
            if (dto.Documents != null && dto.Documents.Any())
            {
                student.Documents ??= new List<Document>();
                foreach (var file in dto.Documents)
                {
                    var path = await SaveFileAsync(file, "documents");
                    student.Documents.Add(new Document { Type = file.FileName, FilePath = path });
                }
            }

            _unitOfWork.StudentRepositry.Update(student);
            await _unitOfWork.SaveChangeAsync();

            return student;
        }

        // Helper method to update collections
        private void UpdateCollection<TEntity, TDto>(List<TEntity>? existingList, List<TDto>? dtoList, Student student)
            where TEntity : class
        {
            if (dtoList == null || !dtoList.Any()) return;

            if (existingList == null)
            {
                var newList = _mapper.Map<List<TEntity>>(dtoList);
                
                // Set the student reference for new items
                if (typeof(TEntity) == typeof(Address))
                    student.Addresses = newList as List<Address>;
                else if (typeof(TEntity) == typeof(Guardian))
                    student.Guardians = newList as List<Guardian>;
                else if (typeof(TEntity) == typeof(Extracurricular))
                    student.Extracurriculars = newList as List<Extracurricular>;
                else if (typeof(TEntity) == typeof(Achievement))
                    student.Achievements = newList as List<Achievement>;
                else if (typeof(TEntity) == typeof(AcademicHistory))
                    student.AcademicHistories = newList as List<AcademicHistory>;
            }
            else
            {
                // Clear existing and add new items
                existingList.Clear();
                var newItems = _mapper.Map<List<TEntity>>(dtoList);
                foreach (var item in newItems)
                {
                    existingList.Add(item);
                }
            }
        }

        // Delete student by GUID
        public async Task<bool> DeleteStudentAsync(Guid id)
        {
            var student = await _unitOfWork.StudentRepositry.GetByPidAsync(id);
            if (student == null) return false;

            _unitOfWork.StudentRepositry.Remove(student);
            await _unitOfWork.SaveChangeAsync();
            return true;
        }

        // Delete student by integer ID
        public async Task<bool> DeleteStudentByIntIdAsync(int id)
        {
            var student = await _unitOfWork.StudentRepositry.GetByIntIdAsync(id);
            if (student == null) return false;

            _unitOfWork.StudentRepositry.Remove(student);
            await _unitOfWork.SaveChangeAsync();
            return true;
        }

        // Save uploaded file to server
        private async Task<string> SaveFileAsync(IFormFile file, string folderName)
        {
            var uploadsFolder = Path.Combine(_env.WebRootPath, "uploads", folderName);
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            var fileName = Guid.NewGuid() + Path.GetExtension(file.FileName);
            var filePath = Path.Combine(uploadsFolder, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            // Return relative path for storing in DB
            return $"/uploads/{folderName}/{fileName}";
        }
    }
}

using AutoMapper;
using Student_From_using_API.DTOs;
using Student_From_using_API.Entities;
using Student_From_using_API.Enums;

namespace Student_From_using_API.Profiles
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
           
            CreateMap<StudentCreationDto, Student>()
                 .ForMember(dest => dest.Documents, opt => opt.Ignore()) 
                 .ForMember(dest => dest.Gender, opt => opt.MapFrom(src => GetGenderSafely(src.Gender)))
                 .ForMember(dest => dest.PhotoPath, opt => opt.Ignore())
                 .ForMember(dest => dest.Id, opt => opt.Ignore())
                 .ForMember(dest => dest.Pid, opt => opt.Ignore());

            CreateMap<PersonalDetailsDto, PersonalDetails>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<PersonalDetails, PersonalDetailsDto>();

            CreateMap<CitizenshipInfoDto, CitizenshipInfo>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.PersonalId, opt => opt.Ignore());
            
            CreateMap<CitizenshipInfo, CitizenshipInfoDto>();

            CreateMap<ContactInfoDto, ContactInfo>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<ContactInfo, ContactInfoDto>();

            CreateMap<EmergencyContactDto, EmergencyContact>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<EmergencyContact, EmergencyContactDto>();

            CreateMap<EnrollmentDto, Enrollment>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<Enrollment, EnrollmentDto>();

            CreateMap<DisabilityDto, Disability>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<Disability, DisabilityDto>();

            CreateMap<EthnicityInfoDto, EthnicityInfo>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<EthnicityInfo, EthnicityInfoDto>();

            CreateMap<TransportationDto, Transportation>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<Transportation, TransportationDto>();

            CreateMap<FinancialDto, Financial>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<Financial, FinancialDto>();

            CreateMap<ScholarshipDto, Scholarship>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.FinancialId, opt => opt.Ignore());
            
            CreateMap<Scholarship, ScholarshipDto>();

            CreateMap<Guardian, GuardianDto>()
                .ForMember(dest => dest.GuardianType,
                    opt => opt.MapFrom(src => src.GuardianType.ToString()));
            
            CreateMap<GuardianDto, Guardian>()
                .ForMember(dest => dest.GuardianType, opt => opt.MapFrom(src => GetGuardianTypeSafely(src.GuardianType)))
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());

            CreateMap<AcademicHistoryDto, AcademicHistory>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<AcademicHistory, AcademicHistoryDto>();

            CreateMap<DocumentDto, Document>()
                .ForMember(dest => dest.FilePath, opt => opt.Ignore())
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());

            CreateMap<Document, DocumentDto>()
                .ForMember(dest => dest.FilePath, opt => opt.Ignore());

            CreateMap<ExtracurricularDto, Extracurricular>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<Extracurricular, ExtracurricularDto>();

            CreateMap<AchievementDto, Achievement>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
            
            CreateMap<Achievement, AchievementDto>();

            CreateMap<Address, AddressDto>()
                .ForMember(dest => dest.Type, opt => opt.MapFrom(src => src.AddressType.ToString()));
            
            CreateMap<AddressDto, Address>()
                .ForMember(dest => dest.AddressType, opt => opt.MapFrom(src => GetAddressTypeSafely(src.Type)))
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.StudentId, opt => opt.Ignore());
        }

        private Gender GetGenderSafely(string? genderString)
        {
            if (string.IsNullOrWhiteSpace(genderString))
                return Gender.Other;

            if (Enum.TryParse<Gender>(genderString, true, out var result))
                return result;

            return Gender.Other;
        }

        private AddressType GetAddressTypeSafely(string typeString)
        {
            if (Enum.TryParse<AddressType>(typeString, true, out var result))
                return result;

            return AddressType.Permanent;
        }

        private GuardianType GetGuardianTypeSafely(string typeString)
        {
            switch (typeString?.ToLower())
            {
                case "father": return GuardianType.Father;
                case "mother": return GuardianType.Mother;
                case "guardian": return GuardianType.Guardian;
                default: return GuardianType.Other;
            }
        }
    }
}

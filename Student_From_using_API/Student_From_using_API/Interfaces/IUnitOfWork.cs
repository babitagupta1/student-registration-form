
using Student_From_using_API.Model_interfaces;
using Student_From_using_API.Model_repositry; // Entities imported here


namespace Student_From_using_API.Data
{
    public interface IUnitOfWork : IDisposable
    {
        IStudentRepositry StudentRepositry { get; }
        IDocumentRepository DocumentRepository { get; }
        IDisabilityRepositry DisabilityRepository { get; }
        IAddressRepositry AddressRepository { get; }
        IAchievementRepositry AchievementRepository { get; }
        ICitizenshipInfoRepository CitizenshipInfoRepository { get; }
        IContactInfoRepositry ContactInfoRepository { get; }
        IEmergencyContactRepository EmergencyContactRepository { get; }
        IEnrollmentRepository EnrollmentRepository { get; }
       
        IExtracurricularRepository ExtracurricularRepository { get; }
        IFinancialRepository FinancialRepository { get; }
        IGuardianRepository GuardianRepository { get; }
        IPersonalDetailsRepository PersonalDetailsRepository { get; }
        IscholarshipRepository ScholarshipRepository { get; }
        ITransportationRepository TransportationRepository { get; }

        IAcademicHistoryRepositry AcademicHistoryRepository { get; }



        Task<int> SaveChangeAsync(CancellationToken cancellationToken = default);
        Task BegintransactionAsync(CancellationToken cancellationToken = default);
        Task Committransation(CancellationToken cancellationToken = default);
        Task RollbackTransactionAsync(CancellationToken cancellationToken = default);
        Task ExecuteTransactionAsync(Action action, CancellationToken cancellationToken = default);
        Task ExecutionTransactionAsync(Func<Task> action, CancellationToken cancellationToken = default);
    }
}
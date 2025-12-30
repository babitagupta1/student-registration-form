using Student_From_using_API.Data;
using Student_From_using_API.Model_interfaces;
using Student_From_using_API.Model_repositry;

namespace Student_From_using_API.Repositories
{
    public class UnitOfWork : IUnitOfWork, IAsyncDisposable
    {
        // Repositories
        public IStudentRepositry StudentRepositry { get; private set; }
        public IDocumentRepository DocumentRepository { get; private set; }
        public IDisabilityRepositry DisabilityRepository { get; private set; }
        public IAddressRepositry AddressRepository { get; private set; }
        public IAchievementRepositry AchievementRepository { get; private set; }
        public ICitizenshipInfoRepository CitizenshipInfoRepository { get; private set; }
        public IContactInfoRepositry ContactInfoRepository { get; private set; }
        public IEmergencyContactRepository EmergencyContactRepository { get; private set; }
        public IEnrollmentRepository EnrollmentRepository { get; private set; }
        public IExtracurricularRepository ExtracurricularRepository { get; private set; }
        public IFinancialRepository FinancialRepository { get; private set; }
        public IGuardianRepository GuardianRepository { get; private set; }
        public IPersonalDetailsRepository PersonalDetailsRepository { get; private set; }
        public ITransportationRepository TransportationRepository { get; private set; }
        public IAcademicHistoryRepositry AcademicHistoryRepository { get; private set; }
        public IscholarshipRepository ScholarshipRepository { get; private set; }

        private readonly AppDbContext _context;
        private bool _disposed;

        // Constructor
        public UnitOfWork(AppDbContext context)
        {
            _context = context;

            // Initialize repositories
            StudentRepositry = new StudentRepositry(_context);
            DocumentRepository = new DocumentRepository(_context);
            DisabilityRepository = new DisabilityRepository(_context);
            AddressRepository = new AddressRepositry(_context);
            AchievementRepository = new AchievementRepository(_context);
            CitizenshipInfoRepository = new CitizenshipInfoRepository(_context);
            ContactInfoRepository = new ContactInfoRepositry(_context);
            EmergencyContactRepository = new EmergencyContactRepository(_context);
            EnrollmentRepository = new EnrollmentRepository(_context);
            ExtracurricularRepository = new ExtracurricularRepository(_context);
            FinancialRepository = new FinancialRepository(_context);
            GuardianRepository = new GuardianRepository(_context);
            PersonalDetailsRepository = new PersonalDetailsRepository(_context);
            TransportationRepository = new TransportationRepository(_context);
            AcademicHistoryRepository = new AcademicHistoryRepositry(_context);
            ScholarshipRepository = new ScholarshipRepository(_context);
        }

        // Save all changes
        public async Task<int> SaveChangeAsync(CancellationToken cancellationToken = default)
        {
            return await _context.SaveChangesAsync(cancellationToken);
        }

        // Begin transaction
        public async Task BegintransactionAsync(CancellationToken cancellationToken = default)
        {
            await _context.Database.BeginTransactionAsync(cancellationToken);
        }

        // Commit transaction
        public async Task Committransation(CancellationToken cancellationToken = default)
        {
            var transaction = _context.Database.CurrentTransaction;
            if (transaction != null)
            {
                await transaction.CommitAsync(cancellationToken);
            }
        }

        // Rollback transaction
        public async Task RollbackTransactionAsync(CancellationToken cancellationToken = default)
        {
            var transaction = _context.Database.CurrentTransaction;
            if (transaction != null)
            {
                await transaction.RollbackAsync(cancellationToken);
            }
        }

        // Execute synchronous action in a transaction
        public async Task ExecuteTransactionAsync(Action action, CancellationToken cancellationToken = default)
        {
            await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);
            try
            {
                action();
                await _context.SaveChangesAsync(cancellationToken);
                await transaction.CommitAsync(cancellationToken);
            }
            catch
            {
                await transaction.RollbackAsync(cancellationToken);
                throw;
            }
        }

        // Execute asynchronous action in a transaction
        public async Task ExecutionTransactionAsync(Func<Task> action, CancellationToken cancellationToken = default)
        {
            await using var transaction = await _context.Database.BeginTransactionAsync(cancellationToken);
            try
            {
                await action();
                await _context.SaveChangesAsync(cancellationToken);
                await transaction.CommitAsync(cancellationToken);
            }
            catch
            {
                await transaction.RollbackAsync(cancellationToken);
                throw;
            }
        }

        // Async dispose
        public async ValueTask DisposeAsync()
        {
            if (!_disposed)
            {
                await _context.DisposeAsync();
                _disposed = true;
            }
        }

        // Synchronous dispose
        public void Dispose()
        {
            if (!_disposed)
            {
                _context.Dispose();
                _disposed = true;
            }
        }
    }
}

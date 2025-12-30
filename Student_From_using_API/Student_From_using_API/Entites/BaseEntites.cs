using System.ComponentModel.DataAnnotations;

namespace Student_From_using_API.Entites
{
    public class BaseEntites
    {
        
        [Key]
        public int Id { get; set; }
        public Guid Pid { get; set; } = Guid.NewGuid();
        public bool IsDeleted { get; set; } = false;
        public bool IsActive { get; set; } = true;
        public DateTime AddedOn { get; set; } = DateTime.Now;
        public DateTime UpdatedOn { get; set; } = DateTime.Now;
        public DateTime DeletedOn { get; set; } = DateTime.Now;
    }
}

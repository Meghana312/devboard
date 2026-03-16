namespace DevBoard.API.Models
{
    public class Project
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Status { get; set; } = "active";
        public int CreatedBy { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public User? Creator { get; set; }
        public ICollection<Task> Tasks { get; set; } = new List<Task>();
    }
}
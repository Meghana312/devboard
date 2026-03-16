namespace DevBoard.API.Models
{
    public class Task
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Status { get; set; } = "New";
        public string Priority { get; set; } = "Medium";
        public int ProjectId { get; set; }
        public int? AssignedTo { get; set; }
        public int CreatedBy { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        public Project? Project { get; set; }
        public User? AssignedUser { get; set; }
        public User? Creator { get; set; }
        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
    }
}
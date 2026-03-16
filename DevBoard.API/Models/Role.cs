namespace DevBoard.API.Models
{
    public class Role
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public Dictionary<string, bool> Permissions { get; set; } = new Dictionary<string, bool>();
    }
}
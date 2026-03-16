namespace DevBoard.API.DTOs
{
    public class CreateCommentDTO
    {
        public string Content { get; set; } = string.Empty;
        public int TaskId { get; set; }
    }

    public class CommentResponseDTO
    {
        public int Id { get; set; }
        public string Content { get; set; } = string.Empty;
        public string CreatedBy { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }
}
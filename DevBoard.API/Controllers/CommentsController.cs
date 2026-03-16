using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using DevBoard.API.Data;
using DevBoard.API.DTOs;
using DevBoard.API.Models;
using System.Security.Claims;

namespace DevBoard.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CommentsController : ControllerBase
    {
        private readonly DevBoardContext _context;

        public CommentsController(DevBoardContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateCommentDTO dto)
        {
            var userId = int.Parse(User.Claims
                .FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier)!.Value);

            var comment = new Comment
            {
                Content = dto.Content,
                TaskId = dto.TaskId,
                CreatedBy = userId,
                CreatedAt = DateTime.UtcNow
            };

            _context.Comments.Add(comment);
            await _context.SaveChangesAsync();

            var user = await _context.Users.FindAsync(userId);

            return Ok(new CommentResponseDTO
            {
                Id = comment.Id,
                Content = comment.Content,
                CreatedBy = comment.Creator?.Username ?? "Unknown",
                CreatedAt = comment.CreatedAt
            });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var comment = await _context.Comments.FindAsync(id);

            if (comment == null)
                return NotFound("Comment not found");

            _context.Comments.Remove(comment);
            await _context.SaveChangesAsync();

            return Ok("Comment deleted successfully");
        }
    }
}
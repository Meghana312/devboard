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
    public class TasksController : ControllerBase
    {
        private readonly DevBoardContext _context;

        public TasksController(DevBoardContext context)
        {
            _context = context;
        }

        [HttpGet("project/{projectId}")]
        public async Task<IActionResult> GetByProject(int projectId)
        {
            var tasks = await _context.Tasks
                .Include(t => t.AssignedUser)
                .Include(t => t.Creator)
                .Include(t => t.Comments)
                    .ThenInclude(c => c.Creator)
                .Where(t => t.ProjectId == projectId)
                .ToListAsync();

            var response = tasks.Select(t => new TaskResponseDTO
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                Status = t.Status,
                Priority = t.Priority,
                ProjectId = t.ProjectId,
                AssignedTo = t.AssignedUser?.Username,
                CreatedBy = t.Creator?.Username ?? "Unknown",
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                Comments = t.Comments.Select(c => new CommentResponseDTO
                {
                    Id = c.Id,
                    Content = c.Content,
                    CreatedBy = c.Creator?.Username ?? "Unknown",
                    CreatedAt = c.CreatedAt
                }).ToList()
            });

            return Ok(response);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateTaskDTO dto)
        {
            var userId = int.Parse(User.Claims
                .FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier)!.Value);

            // Verify assignedTo user exists if provided
            if (dto.AssignedTo.HasValue)
            {
                var assignedUser = await _context.Users.FindAsync(dto.AssignedTo.Value);
                if (assignedUser == null)
                    return BadRequest($"User with ID {dto.AssignedTo.Value} does not exist");
            }

            var task = new Models.Task
            {
                Title = dto.Title,
                Description = dto.Description,
                Priority = dto.Priority,
                ProjectId = dto.ProjectId,
                AssignedTo = dto.AssignedTo,
                CreatedBy = userId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();

            return Ok(new TaskResponseDTO
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                Priority = task.Priority,
                ProjectId = task.ProjectId,
                CreatedBy = task.Creator?.Username ?? "Unknown",
                CreatedAt = task.CreatedAt,
                UpdatedAt = task.UpdatedAt
            });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateTaskDTO dto)
        {
            var task = await _context.Tasks.FindAsync(id);

            if (task == null)
                return NotFound("Task not found");

            if (dto.Title != null) task.Title = dto.Title;
            if (dto.Description != null) task.Description = dto.Description;
            if (dto.Status != null) task.Status = dto.Status;
            if (dto.Priority != null) task.Priority = dto.Priority;
            if (dto.AssignedTo != null) task.AssignedTo = dto.AssignedTo;
            task.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(new TaskResponseDTO
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                Priority = task.Priority,
                ProjectId = task.ProjectId,
                CreatedBy = task.Creator?.Username ?? "Unknown",
                CreatedAt = task.CreatedAt,
                UpdatedAt = task.UpdatedAt
            });
        }

        [HttpPatch("{id}/move")]
        public async Task<IActionResult> MoveTask(int id, [FromBody] MoveTaskDTO dto)
        {
            var task = await _context.Tasks.FindAsync(id);

            if (task == null)
                return NotFound("Task not found");

            task.Status = dto.Status;
            task.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Task moved successfully", status = task.Status });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var task = await _context.Tasks.FindAsync(id);

            if (task == null)
                return NotFound("Task not found");

            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();

            return Ok("Task deleted successfully");
        }
    }
}
using Microsoft.AspNetCore.Mvc;
using API.src.Interfaces;
using API.src.Models;
using API.src.api.DTOs;

namespace API.src.api.Controllers
{
    [ApiController]
    [Route("api/users")]
    public class UsersController(IUserCollection users) : ControllerBase
    {
        private readonly IUserCollection _users = users;

        [HttpPost("login")]
        public IActionResult GetUser(LoginDTO dto)
        {
            try
            {
                var response = _users.GetUser(dto.Email, dto.Password);
                return Ok(new UserResDTO
                {
                    Id = response.Id,
                    Username = response.Username,
                    Email = response.Email
            });
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpPost("register")]
        public IActionResult CreateUser(CreateUserDTO dto)
        {
            try
            {
                var user = new UserModel(dto.Name, dto.Username, dto.Email, dto.Password);
                _users.AddUser(user);
                return CreatedAtAction(nameof(GetUser), new { id = user.Id }, user);
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }
    }
}

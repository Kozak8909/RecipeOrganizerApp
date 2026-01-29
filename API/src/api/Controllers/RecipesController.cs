using Microsoft.AspNetCore.Mvc;
using API.src.Interfaces;
using API.src.Models;
using API.src.api.DTOs;

namespace API.src.api.Controllers
{
    [ApiController]
    [Route("api/recipes")]
    public class RecipesController(IRecipeCollection recipes) : ControllerBase
    {
        private readonly IRecipeCollection _recipes = recipes;

        [HttpGet("all")]
        public IActionResult GetRecipes()
        {
            try {
                var response = _recipes.GetRecipes().Where(r => r.IsPublic == true).Select(r => new ResponseDTO
                {
                Id = r.Id,
                UserId = r.UserId,
                Name = r.Name,
                Desc = r.Desc,
                Ingredients = r.Ingredients,
                CookingMethod = r.CookingMethod,
                IsPublic = r.IsPublic
                }).ToList();
                return Ok(response);
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpGet("public/{userId}")]
        public IActionResult GetPublicRecipes(int userId)
        {
            try {
                var response = _recipes.GetRecipes().Where(r => r.IsPublic == true && r.UserId == userId).Select(r => new ResponseDTO
                {
                Id = r.Id,
                UserId = r.UserId,
                Name = r.Name,
                Desc = r.Desc,
                Ingredients = r.Ingredients,
                CookingMethod = r.CookingMethod,
                IsPublic = r.IsPublic
                }).ToList();
                return Ok(response);
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpGet("user/{userId}")]
        public IActionResult GetUserRecipes(int userId)
        {
            try
            {
                var recipes = _recipes.GetRecipes().Where(r => r.UserId == userId).Select(r => new ResponseDTO
                {
                    Id = r.Id,
                    UserId = r.UserId,
                    Name = r.Name,
                    Desc = r.Desc,
                    Ingredients = r.Ingredients,
                    CookingMethod = r.CookingMethod,
                    IsPublic = r.IsPublic
                }).ToList();
                return Ok(recipes);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("{id}")]
        public IActionResult GetRecipe(int id)
        {
            try
            {
                var response = _recipes.GetRecipe(id);
                return Ok(new ResponseDTO
                {
                    Name = response.Name,
                Desc = response.Desc,
                Ingredients = response.Ingredients,
                CookingMethod = response.CookingMethod,
                IsPublic = response.IsPublic
                });
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpPost]
        public IActionResult AddRecipe(CreateRecipeDTO dto)
        {
            var recipe = new RecipeModel(dto.UserId, dto.Name, dto.Desc, dto.Ingredients, dto.CookingMethod, dto.IsPublic);
            _recipes.AddRecipe(recipe);
            return CreatedAtAction(nameof(GetRecipe), new { id = recipe.Id }, recipe);
        }

        [HttpPatch("{id}")]
        public IActionResult UpdateRecipe(int id, UpdateRecipeDTO dto)
        {
            try
            {
                var response = _recipes.UpdateRecipe(id, dto.Name, dto.Desc, dto.Ingredients, dto.CookingMethod, dto.IsPublic);
                return Ok(new ResponseDTO
                {
                    Name = response.Name,
                    Desc = response.Desc,
                    Ingredients = response.Ingredients,
                    CookingMethod = response.CookingMethod,
                    IsPublic = response.IsPublic
                });
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public IActionResult RemoveRecipe(int id)
        {
            try {
                bool response = _recipes.RemoveRecipe(id);
                return Ok(new { message = "Recipe removed successfully" });
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }
    }
}

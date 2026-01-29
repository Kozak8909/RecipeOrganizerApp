using System.ComponentModel.DataAnnotations;

namespace API.src.api.DTOs
{
    public class ResponseDTO
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Name { get; set; }
        public string Desc { get; set; }
        public string[] Ingredients { get; set; }
        public string CookingMethod { get; set; }
        public bool IsPublic { get; set; }
    }
    public class CreateRecipeDTO
    {
        [Required]
        public int UserId { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public string Desc { get; set; }
        [Required]
        public string[] Ingredients { get; set; }
        [Required]
        public string CookingMethod { get; set; }
        public bool IsPublic { get; set; }
    }

    public class UpdateRecipeDTO
    {
        public string? Name { get; set; }
        public string? Desc { get; set; }
        public string[]? Ingredients { get; set; }
        public string? CookingMethod { get; set; }
        public bool? IsPublic { get; set; }
    }
}

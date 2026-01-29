using API.src.Models;

namespace API.src.Interfaces
{
    public interface IRecipeCollection
    {
        RecipeModel? GetRecipe(int id);
        List<RecipeModel> GetRecipes();
        void AddRecipe(RecipeModel recipe);
        RecipeModel? UpdateRecipe(int id, string name, string desc, string[] ingredients, string cookingMethod, bool? isPublic);
        bool RemoveRecipe(int id);
    }
}



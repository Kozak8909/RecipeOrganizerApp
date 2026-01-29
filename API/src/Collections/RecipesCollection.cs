using API.src.Models;
using API.src.Interfaces;

namespace API.src.Collections
{
    public class RecipeCollection : IRecipeCollection
    {
        private int _nextId = 1;
        private readonly List<RecipeModel> _recipes = [];

        public RecipeModel? GetRecipe(int id)
        {
            var recipe = _recipes.FirstOrDefault(r => r.Id == id);
            if (recipe != null) return recipe;
            throw new Exception("Recipe not found");
        }
        public List<RecipeModel> GetRecipes()
        {
            if (_recipes.Count == 0)
                throw new Exception("No recipes found");
            return _recipes;
        }
        public void AddRecipe(RecipeModel recipe)
        {
            recipe.Id = _nextId++;
            _recipes.Add(recipe);
        }
        public RecipeModel? UpdateRecipe(int id, string name, string desc, string[] ingredients, string cookingMethod, bool? isPublic)
        {
            var recipe = _recipes.FirstOrDefault(r => r.Id == id);
            if (recipe == null)
                throw new Exception("Recipe not found");
            if (name != null)
                recipe.UpdateName(name);
            if (desc != null)
                recipe.UpdateDesc(desc);
            if (ingredients != null)
                recipe.UpdateIngredients(ingredients);
            if (cookingMethod != null)
                recipe.UpdateCookingMethod(cookingMethod);
            if (isPublic != null)
                recipe.UpdateIsPublic(isPublic.Value);
            return recipe;
        }
        public bool RemoveRecipe(int id)
        {
            int index = _recipes.FindIndex(r => r.Id == id);
            if (index == -1)
                throw new Exception("Recipe not found");
            _recipes.RemoveAt(index);
            return true;
        }
    }
}

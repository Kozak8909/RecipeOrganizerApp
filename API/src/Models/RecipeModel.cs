namespace API.src.Models
{
    public class RecipeModel(int UserID, string name, string desc, string[] ingredients, string cookingMethod, bool isPublic)
    {
        public int Id { get; internal set; }
        public int UserId { get; internal set; } = UserID;
        public string Name { get; private set; } = name;
        public string Desc { get; private set; } = desc;
        public string[] Ingredients { get; private set; } = ingredients;
        public string CookingMethod { get; private set; } = cookingMethod;
        public bool IsPublic { get; private set; } = isPublic;

        public void UpdateName(string name)
        {
            Name = name;
        }
        public void UpdateDesc(string desc)
        {
            Desc = desc;
        }
        public void UpdateIngredients(string[] ingredients)
        {
            Ingredients = ingredients;
        }
        public void UpdateCookingMethod(string cookingMethod)
        {
            CookingMethod = cookingMethod;
        }
        public void UpdateIsPublic(bool isPublic)
        {
            IsPublic = isPublic;
        }
    }
}


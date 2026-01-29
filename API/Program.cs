using API.src.Interfaces;
using API.src.Collections;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddSingleton<IRecipeCollection, RecipeCollection>();
builder.Services.AddSingleton<IUserCollection, UserCollection>();

var app = builder.Build();

app.MapControllers();

app.Run();
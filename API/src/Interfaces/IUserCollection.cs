using API.src.Models;

namespace API.src.Interfaces
{
    public interface IUserCollection
    {
        UserModel? GetUser(string email, string password);
        void AddUser(UserModel userModel);
    }
}
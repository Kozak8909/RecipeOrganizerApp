using API.src.Models;
using API.src.Interfaces;

namespace API.src.Collections
{
    public class UserCollection : IUserCollection
    {
        private int _nextId = 1;
        private readonly List<UserModel> _users = [];

        public UserModel? GetUser(string email, string password)
        {
            var user = _users.FirstOrDefault(u => u.Email == email);
            if (user != null)
            {
                if (user.Password == password) return user;
                throw new Exception("Invalid password");
            }
            throw new Exception("User not found");
        }
        public void AddUser(UserModel userModel)
        {
            if (_users.FirstOrDefault(u => u.Email == userModel.Email) != null)
            {
                throw new Exception("User already exists");
            }
            userModel.Id = _nextId++;
            _users.Add(userModel);
        }
    }
}

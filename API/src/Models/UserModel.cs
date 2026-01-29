namespace API.src.Models
{
    public class UserModel(string name, string username, string email, string password)
    {
        public int Id { get; internal set; }
        public string Name { get; private set; } = name;
        public string Username { get; private set; } = username;
        public string Email { get; private set; } = email;
        public string Password { get; private set; } = password;
    }
}
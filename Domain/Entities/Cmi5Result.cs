namespace LmsPoc.Web.Domain.Entities
{
    public class Cmi5Result
    {
        public string Duration { get; set; } = default!;   // 
        public int Progress { get; set; }                  // 
        public bool Completion { get; set; }               // true/false
    }
}

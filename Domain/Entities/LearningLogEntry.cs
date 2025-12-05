using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Domain.Entities
{
    public class LearningLogEntry
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string UserId { get; set; } = default!;
        public ContentType ContentType { get; set; }
        public string ContentId { get; set; } = default!;
        public string Action { get; set; } = default!;  // "play", "pause", "completed" vb.
        public string RawStatementJson { get; set; } = default!;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}

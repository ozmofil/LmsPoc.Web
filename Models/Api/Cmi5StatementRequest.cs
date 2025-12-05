using LmsPoc.Web.Domain.Entities;

namespace LmsPoc.Web.Models.Api
{
    public class Cmi5StatementRequest
    {
        public string UserId { get; set; } = default!;
        public string Verb { get; set; } = default!;
        public string ContentType { get; set; } = default!; // "Mp4"
        public string ContentId { get; set; } = default!;
        public string? Context { get; set; }
        public Cmi5Result? Result { get; set; }
    }
}

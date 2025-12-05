using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Domain.Entities
{
    public class ContentItem
    {
        public string Id { get; set; } = default!;     // S3 key, GUID vs
        public string Title { get; set; } = default!;
        public ContentType Type { get; set; }
        public string Url { get; set; } = default!;    // S3 URL veya presigned URL
        public string? Description { get; set; }
    }
}

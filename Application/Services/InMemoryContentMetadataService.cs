using LmsPoc.Web.Application.Interfaces;
using LmsPoc.Web.Domain.Entities;
using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Application.Services
{
    public class InMemoryContentMetadataService : IContentMetadataService
    {
        // POC için fake data. Normalde burası S3 + metadata DB olur.
        private static readonly List<ContentItem> _items =
        [
            new ContentItem
            {
                Id = "mp4-1",
                Title = "Örnek MP4 Eğitim",
                Type = ContentType.Mp4,
                Url = "/videos/demo.mp4"
            },
            new ContentItem
            {
                Id = "scorm-1",
                Title = "Örnek SCORM Paket",
                Type = ContentType.Scorm,
                 Url = "/scorm/demo-scorm/index.html"
            },
            new ContentItem
            {
                Id = "xapi-1",
                Title = "Örnek xAPI İçerik",
                Type = ContentType.Xapi,
                Url = "https://example.com/xapi1"
            },
            new ContentItem
            {
                Id = "pdf-1",
                Title = "Örnek PDF Eğitim",
                Type = ContentType.Pdf,
                  Url = "/pdfs/demo.pdf"
            }
        ];

        public IReadOnlyList<ContentItem> GetContentsByType(ContentType type)
            => _items.Where(i => i.Type == type).ToList();

        public ContentItem? GetFirstContentByType(ContentType type)
            => _items.FirstOrDefault(i => i.Type == type);
    }
}

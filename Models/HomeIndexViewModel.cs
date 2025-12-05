using LmsPoc.Web.Domain.Entities;

namespace LmsPoc.Web.Models
{
    public class HomeIndexViewModel
    {
        public ContentItem? Mp4Content { get; set; }
        public ContentItem? ScormContent { get; set; }
        public ContentItem? XapiContent { get; set; }
        public ContentItem? PdfContent { get; set; }
    }
}

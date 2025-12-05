using LmsPoc.Web.Domain.Entities;
using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Application.Interfaces
{
    public interface IContentMetadataService
    {
        IReadOnlyList<ContentItem> GetContentsByType(ContentType type);
        ContentItem? GetFirstContentByType(ContentType type);
    }
}

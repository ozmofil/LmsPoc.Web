using LmsPoc.Web.Domain.Entities;
using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Application.Interfaces
{
    public interface IStatementFactory
    {
        Cmi5Statement CreateStatement(
            string userId,
            ContentType contentType,
            string contentId,
            string verb,
            string? context,
            Cmi5Result? result);
    }
}

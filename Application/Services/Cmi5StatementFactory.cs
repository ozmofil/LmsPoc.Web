using LmsPoc.Web.Application.Interfaces;
using LmsPoc.Web.Domain.Entities;
using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Application.Services
{
    public class Cmi5StatementFactory : IStatementFactory
    {
        public Cmi5Statement CreateStatement(
    string userId,
    ContentType contentType,
    string contentId,
    string verb,
    string? context,
    Cmi5Result? result)
        {
            return new Cmi5Statement
            {
                Actor = userId,
                Verb = verb,
                Object = contentId,
                ContentType = contentType.ToString().ToLowerInvariant(),
                Context = context,
                Result = result,
                Timestamp = DateTime.UtcNow
            };
        }

    }
}

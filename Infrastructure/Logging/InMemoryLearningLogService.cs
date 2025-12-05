using System.Text.Json;
using LmsPoc.Web.Application.Interfaces;
using LmsPoc.Web.Domain.Entities;
using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Infrastructure.Logging
{
    public class InMemoryLearningLogService : ILearningLogService
    {
        private static readonly List<LearningLogEntry> _entries = [];

        public void Log(Cmi5Statement statement)
        {
            var entry = new LearningLogEntry
            {
                UserId = statement.Actor,
                ContentType = Enum.Parse<ContentType>(statement.ContentType, true),
                ContentId = statement.Object,
                Action = statement.Verb,
                RawStatementJson = JsonSerializer.Serialize(statement),
                CreatedAt = DateTime.UtcNow
            };

            _entries.Add(entry);

            // Hafif tutmak için, max 500 kayıt kalsın
            if (_entries.Count > 500)
            {
                _entries.RemoveRange(0, _entries.Count - 500);
            }
        }

        public IReadOnlyList<LearningLogEntry> GetLatest(int count = 50)
        {
            return _entries
                .OrderByDescending(e => e.CreatedAt)
                .Take(count)
                .ToList();
        }
    }
}

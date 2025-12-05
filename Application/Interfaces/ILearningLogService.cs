using LmsPoc.Web.Domain.Entities;
using LmsPoc.Web.Domain.Enums;

namespace LmsPoc.Web.Application.Interfaces
{
    public interface ILearningLogService
    {
        void Log(Cmi5Statement statement);
        IReadOnlyList<LearningLogEntry> GetLatest(int count = 50);
    }
}

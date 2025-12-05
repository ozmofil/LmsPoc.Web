using System.Text.Json;
using LmsPoc.Web.Application.Interfaces;
using LmsPoc.Web.Domain.Enums;
using LmsPoc.Web.Models.Api;
using Microsoft.AspNetCore.Mvc;

namespace LmsPoc.Web.Controllers.Api
{
    [ApiController]
    [Route("api/[controller]")]
    public class Cmi5Controller : ControllerBase
    {
        private readonly IStatementFactory _statementFactory;
        private readonly ILearningLogService _learningLogService;

        public Cmi5Controller(
            IStatementFactory statementFactory,
            ILearningLogService learningLogService)
        {
            _statementFactory = statementFactory;
            _learningLogService = learningLogService;
        }

        [HttpPost("statement")]
        public IActionResult PostStatement([FromBody] Cmi5StatementRequest request)
        {
            if (!Enum.TryParse<ContentType>(request.ContentType, true, out var contentType))
            {
                return BadRequest("Invalid contentType");
            }

            var statement = _statementFactory.CreateStatement(
                userId: request.UserId,
                contentType: contentType,
                contentId: request.ContentId,
                verb: request.Verb,
                context: request.Context,
                result: request.Result
            );

            _learningLogService.Log(statement);

            var json = JsonSerializer.Serialize(
                statement,
                new JsonSerializerOptions { WriteIndented = true });

            var response = new Cmi5StatementResponse
            {
                StatementJson = json
            };

            return Ok(response);
        }

        [HttpGet("logs")]
        public IActionResult GetLogs([FromQuery] string? contentType = null)
        {
            ContentType? filter = null;

            if (!string.IsNullOrWhiteSpace(contentType) &&
                Enum.TryParse<ContentType>(contentType, true, out var parsed))
            {
                filter = parsed;
            }

            var logs = _learningLogService.GetLatest(50);

            if (filter.HasValue)
            {
                logs = logs.Where(l => l.ContentType == filter.Value).ToList();
            }

            // JSON loglama: RawStatementJson'u döndürüyoruz
            var result = logs.Select(l => new
            {
                id = l.Id,
                createdAt = l.CreatedAt,
                statementJson = l.RawStatementJson
            });

            return Ok(result);
        }
    }
}

namespace LmsPoc.Web.Domain.Entities
{
    // POC için sade tutulmuş xAPI/cmi5 statement modeli
    public class Cmi5Statement
    {
        public string Actor { get; set; } = default!;   // örn: user id, e-posta
        public string Verb { get; set; } = default!;    // örn: "played", "completed"
        public string Object { get; set; } = default!;  // content id / URL

        // İsteğe göre genişletilecek alanlar:
        public string? Context { get; set; }
        public Cmi5Result? Result { get; set; }

        // Ortak alanlar:
        public string ContentType { get; set; } = default!; // "mp4", "scorm", "xapi", "pdf"
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }
}

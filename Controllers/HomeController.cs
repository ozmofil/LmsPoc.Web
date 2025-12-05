using LmsPoc.Web.Application.Interfaces;
using LmsPoc.Web.Domain.Enums;
using LmsPoc.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace LmsPoc.Web.Controllers
{
    public class HomeController : Controller
    {
        private readonly IContentMetadataService _contentMetadataService;
        private readonly ILearningLogService _learningLogService;

        public HomeController(
            IContentMetadataService contentMetadataService,
            ILearningLogService learningLogService)
        {
            _contentMetadataService = contentMetadataService;
            _learningLogService = learningLogService;
        }

        public IActionResult Index()
        {
            var vm = new HomeIndexViewModel
            {
                Mp4Content = _contentMetadataService.GetFirstContentByType(ContentType.Mp4),
                ScormContent = _contentMetadataService.GetFirstContentByType(ContentType.Scorm),
                XapiContent = _contentMetadataService.GetFirstContentByType(ContentType.Xapi),
                PdfContent = _contentMetadataService.GetFirstContentByType(ContentType.Pdf)
            };

            return View(vm);
        }
    }
}

using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using System.Text.Json;

namespace UI5WebComponentsApp.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        /// <summary>
        /// Display the home page with UI5 Web Components
        /// </summary>
        public IActionResult Index()
        {
            return View();
        }

        /// <summary>
        /// Handle form submission from UI5 components
        /// </summary>
        [HttpPost]
        [Route("Home/SubmitForm")]
        public IActionResult SubmitForm([FromBody] FormModel model)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                // Process the form data
                _logger.LogInformation($"Form submitted: Username={model.Username}, Email={model.Email}");

                // Return success response
                return Ok(new { success = true, message = "Form processed successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing form");
                return StatusCode(500, new { success = false, message = "Error processing form" });
            }
        }

        /// <summary>
        /// Get data for UI5 List or Table components
        /// </summary>
        [HttpGet]
        [Route("Home/GetItems")]
        public IActionResult GetItems()
        {
            var items = new[]
            {
                new { id = 1, name = "Item 1", email = "item1@example.com" },
                new { id = 2, name = "Item 2", email = "item2@example.com" },
                new { id = 3, name = "Item 3", email = "item3@example.com" }
            };

            return Ok(items);
        }

        /// <summary>
        /// Get translated strings for i18n
        /// </summary>
        [HttpGet]
        [Route("Home/GetTranslations")]
        public IActionResult GetTranslations(string language = "en")
        {
            var translations = language switch
            {
                "de" => new
                {
                    appTitle = "UI5 Web Components App",
                    welcomeMessage = "Willkommen zu unserer Anwendung",
                    submitButton = "Absenden",
                    cancelButton = "Abbrechen"
                },
                "fr" => new
                {
                    appTitle = "Application UI5 Web Components",
                    welcomeMessage = "Bienvenue dans notre application",
                    submitButton = "Soumettre",
                    cancelButton = "Annuler"
                },
                _ => new
                {
                    appTitle = "UI5 Web Components App",
                    welcomeMessage = "Welcome to our application",
                    submitButton = "Submit",
                    cancelButton = "Cancel"
                }
            };

            return Ok(translations);
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }

    public class FormModel
    {
        public string? Username { get; set; }
        public string? Email { get; set; }
        public string? Message { get; set; }
    }

    public class ErrorViewModel
    {
        public string? RequestId { get; set; }
        public bool ShowRequestId => !string.IsNullOrEmpty(RequestId);
    }
}

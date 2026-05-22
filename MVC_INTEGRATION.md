# .NET MVC + Razor Integration Guide

Learn how to use UI5 Web Components with ASP.NET Core MVC and Razor views.

## Overview

This template provides a complete setup for using UI5 Web Components in a .NET MVC application with:

- **ASP.NET Core MVC** - Server-side application framework
- **Razor Views** - Template syntax for dynamic HTML
- **UI5 Web Components** - Web Components-based UI library
- **Webpack** - Module bundling and dev server
- **i18n** - Multi-language support
- **REST API** - Communication between frontend and backend

## Project Structure

```
├── Controllers/
│   └── HomeController.cs           # Server-side controller
├── Views/
│   ├── Shared/
│   │   └── _Layout.cshtml          # Master layout
│   └── Home/
│       └── Index.cshtml            # Home page with UI5 components
├── wwwroot/
│   ├── css/
│   │   └── app.css                 # Global styles
│   └── js/
│       └── main.js                 # App initialization
├── src/
│   ├── app/                        # JavaScript modules
│   ├── i18n/                       # Internationalization
│   └── ui5/                        # UI5 Web Components registration
├── Program.cs                      # Application configuration
├── webpack.config.js               # Webpack dev config
└── webpack.config.mvc.js           # Webpack production config
```

## Quick Start

### 1. Prerequisites

```bash
# Required
- .NET 8.0 SDK (or later)
- Node.js 16+ with npm

# Verify installation
dotnet --version
node --version
npm --version
```

### 2. Create New Project from Template

Using NuGet Package Manager:
```powershell
Install-Package UI5.WebComponents.WebpackTemplate
```

Or using .NET CLI:
```bash
dotnet new openui5-webpack --name MyUI5App
cd MyUI5App
```

### 3. Install Dependencies

```bash
# Install npm packages
npm install

# Restore NuGet packages
dotnet restore
```

### 4. Build and Run

**Development Mode:**
```bash
# Terminal 1: Run ASP.NET Core
dotnet run

# Terminal 2: Run Webpack dev server (optional)
npm run dev
```

Access at: `https://localhost:5001`

**Production Build:**
```bash
# Build .NET project
dotnet build -c Release

# This automatically runs: npm run build:mvc
# Output: wwwroot/js/main.js
```

## Using UI5 Components in Razor Views

### Basic Component

```html
<!-- Views/Home/Index.cshtml -->
<ui5-button design="Emphasized" onclick="handleClick()">
    Click Me
</ui5-button>
```

### Form with Data Binding

```html
<ui5-form>
    <ui5-label for="username">Username:</ui5-label>
    <ui5-input id="username" value="" placeholder="Enter username"></ui5-input>

    <ui5-label for="email">Email:</ui5-label>
    <ui5-input id="email" type="Email" value="" placeholder="Enter email"></ui5-input>

    <ui5-button design="Emphasized" onclick="submitForm()">
        Submit
    </ui5-button>
</ui5-form>

<script>
    function submitForm() {
        const data = {
            username: document.getElementById('username').value,
            email: document.getElementById('email').value
        };

        fetch('/Home/SubmitForm', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(r => r.json())
        .then(result => {
            if (result.success) {
                showToast('Form submitted!');
            }
        });
    }
</script>
```

### Data from Server

```html
<!-- Display data from controller -->
<ui5-list id="items-list"></ui5-list>

<script>
    // Load data from server
    async function loadItems() {
        const items = await apiCall('/Home/GetItems');
        const list = document.getElementById('items-list');
        
        list.innerHTML = items.map(item => `
            <ui5-li>${item.name} - ${item.email}</ui5-li>
        `).join('');
    }

    // Load on page load
    window.addEventListener('load', loadItems);
</script>
```

### Internationalization

```html
<!-- Use translations from server -->
<h1 data-i18n="appTitle"></h1>
<p data-i18n="welcomeMessage"></p>
```

Set language:
```javascript
// Load German translations
fetch('/Home/GetTranslations?language=de')
    .then(r => r.json())
    .then(translations => applyTranslations(translations));
```

## Server-Side: ASP.NET Core Controller

### Basic Controller

```csharp
public class HomeController : Controller
{
    [HttpGet]
    public IActionResult Index()
    {
        return View(); // Returns Views/Home/Index.cshtml
    }

    [HttpPost]
    [Route("Home/SubmitForm")]
    public IActionResult SubmitForm([FromBody] FormModel model)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        // Process form data
        // Save to database, call API, etc.

        return Ok(new { success = true });
    }

    [HttpGet]
    [Route("Home/GetItems")]
    public IActionResult GetItems()
    {
        var items = new[] 
        {
            new { id = 1, name = "Item 1", email = "item1@example.com" },
            new { id = 2, name = "Item 2", email = "item2@example.com" }
        };

        return Ok(items);
    }

    [HttpGet]
    [Route("Home/GetTranslations")]
    public IActionResult GetTranslations(string language = "en")
    {
        var translations = language switch
        {
            "de" => new { appTitle = "Meine App", submitButton = "Absenden" },
            "fr" => new { appTitle = "Mon App", submitButton = "Soumettre" },
            _ => new { appTitle = "My App", submitButton = "Submit" }
        };

        return Ok(translations);
    }
}

public class FormModel
{
    public string? Username { get; set; }
    public string? Email { get; set; }
}
```

## Layout and Theming

### Master Layout (_Layout.cshtml)

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8" />
    <title>@ViewData["Title"] - My App</title>
    
    <!-- UI5 Styles -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@ui5/webcomponents@latest/dist/css/fonts.css">
    
    <!-- App Styles -->
    <link rel="stylesheet" href="~/css/app.css" />
</head>
<body>
    <div id="app">
        @RenderBody()
    </div>

    <!-- App Scripts (bundled by Webpack) -->
    <script src="~/js/main.js"></script>
</body>
</html>
```

### Custom Styling

Edit `wwwroot/css/app.css`:

```css
/* Define color scheme */
:root {
    --app-primary: #0a6ed1;
    --app-secondary: #f0f0f0;
}

/* Style components */
ui5-button {
    margin: 0.5rem;
}

ui5-input,
ui5-select {
    width: 100%;
    margin-bottom: 1rem;
}

/* Responsive design */
@media (max-width: 768px) {
    ui5-input,
    ui5-select {
        font-size: 16px; /* Prevent zoom on focus */
    }
}
```

## Common Patterns

### Loading State

```javascript
function loadData() {
    const btn = document.getElementById('load-btn');
    btn.disabled = true;
    btn.textContent = 'Loading...';

    fetch('/api/data')
        .then(r => r.json())
        .then(data => {
            // Update UI
            btn.disabled = false;
            btn.textContent = 'Load Data';
        })
        .catch(error => {
            showToast('Error: ' + error.message, 'Error');
            btn.disabled = false;
            btn.textContent = 'Load Data';
        });
}
```

### Modal Dialog

```javascript
function showDialog() {
    const dialog = document.createElement('ui5-dialog');
    dialog.headerText = 'Confirm Action';
    dialog.innerHTML = `
        <p>Are you sure?</p>
        <div slot="footer">
            <ui5-button id="ok">OK</ui5-button>
            <ui5-button id="cancel">Cancel</ui5-button>
        </div>
    `;
    
    document.body.appendChild(dialog);
    dialog.show();
    
    dialog.querySelector('#ok').addEventListener('click', () => {
        dialog.close();
        dialog.remove();
        // Process action
    });
}
```

### Error Handling

```javascript
async function apiCall(url, options = {}) {
    try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API error:', error);
        showToast(`Error: ${error.message}`, 'Error');
        throw error;
    }
}
```

## Debugging

### Browser DevTools

1. Open DevTools (F12)
2. Go to **Sources** tab
3. Find your JavaScript files
4. Set breakpoints and step through code

### Server-Side Debugging

```csharp
// In your controller
Console.WriteLine($"Processing: {model.Username}");
System.Diagnostics.Debug.WriteLine($"Debug: {model.Email}");

// View in Output window or console
```

### Webpack Dev Server

```bash
npm run dev

# Access at http://localhost:8080
# Automatic reload on file changes
```

## Deployment

### Production Build

```bash
# Build for production
dotnet publish -c Release

# Webpack automatically runs during build
# Output files in: bin/Release/net8.0/publish/
```

### Deploy to IIS

1. **Publish locally:**
   ```bash
   dotnet publish -c Release -o ./publish
   ```

2. **Copy to IIS:**
   - Copy contents of `publish` folder to IIS application directory

3. **Create IIS application:**
   - Create new application in IIS
   - Point to published directory
   - Set application pool to .NET 8.0

### Deploy to Azure App Service

```bash
# Create app service
az appservice plan create --name myplan --resource-group mygroup --sku B1

az webapp create --name myapp --resource-group mygroup --plan myplan --runtime "dotnet|8.0"

# Deploy
dotnet publish -c Release -o ./publish
az webapp deployment source config-zip --resource-group mygroup --name myapp --src ./publish.zip
```

## Troubleshooting

### Webpack not bundling

```bash
# Ensure files are in correct location
npm run build:mvc

# Check output
ls -la wwwroot/js/
```

### UI5 Components not rendering

```javascript
// Check if components are registered
console.log(customElements.get('ui5-button')); // Should not be undefined

// Verify script is loaded
console.log(document.querySelector('script[src*="js/main"]'));
```

### CORS errors

Add to `Program.cs`:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocal", builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

app.UseCors("AllowLocal");
```

## Authentication & Authorization

The template includes built-in authentication using **ASP.NET Core Identity** with the following features:

### Architecture

- **Database-backed**: User data stored in SQLite (configurable)
- **Role-based authorization**: Admin, User, Moderator (plus custom roles)
- **Secure cookies**: HttpOnly, Strict SameSite, HTTPS-only
- **Password policies**: 6+ chars, uppercase, lowercase, digit required
- **Account lockout**: 5 failed attempts lock account for 5 minutes

### Account Controller

Located in `Controllers/AccountController.cs`, provides these endpoints:

```csharp
// GET/POST /Account/Login
// GET/POST /Account/Register
// POST /Account/Logout
// GET /Account/Profile
// POST /Account/UpdateProfile
// GET/POST /Account/ChangePassword
// GET /Account/AccessDenied
// GET /Account/Lockout
```

### Authentication Views

#### Login (`Views/Account/Login.cshtml`)
- Email and password fields
- Remember-me checkbox
- Validation messages
- Styled with UI5 components

#### Register (`Views/Account/Register.cshtml`)
- First name, last name, email
- Password with confirmation
- Password strength validation
- Grid layout with responsive design

#### Profile (`Views/Account/Profile.cshtml`)
- Tabbed interface with three tabs:
  1. **Profile Info** - View/edit first name, last name, phone number
  2. **Security** - Change password with validation
  3. **Account** - Account settings and management

#### Error Pages
- `AccessDenied.cshtml` - Authorization error
- `Lockout.cshtml` - Account lockout warning

### Configuration

Edit `appsettings.json` to customize:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=app.db"  // Change for SQL Server, etc.
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information"
    }
  }
}
```

### Database Setup

The application automatically creates and initializes the database on first run:

```csharp
// In Program.cs - auto-runs on startup
var dbContext = app.Services.CreateScope().ServiceProvider.GetRequiredService<ApplicationDbContext>();
dbContext.Database.EnsureCreated();

// Seeds default roles if they don't exist
var roleManager = app.Services.CreateScope().ServiceProvider.GetRequiredService<RoleManager<ApplicationRole>>();
// Admin, User, Moderator roles created automatically
```

### Using Authentication in Views

Protect pages with `[Authorize]` attribute:

```csharp
[Authorize]
public IActionResult SecretPage()
{
    return View();
}

// Role-based access
[Authorize(Roles = "Admin")]
public IActionResult AdminPanel()
{
    return View();
}
```

Check authentication status in Razor:

```html
@if (User.Identity?.IsAuthenticated ?? false)
{
    <p>Welcome, @User.Identity?.Name!</p>
    <a href="/Account/Logout">Logout</a>
}
else
{
    <a href="/Account/Login">Login</a>
}

<!-- Check role -->
@if (User.IsInRole("Admin"))
{
    <button>Admin Functions</button>
}
```

### User Model

The template provides `ApplicationUser` with these properties:

```csharp
public class ApplicationUser : IdentityUser<int>
{
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public bool IsActive { get; set; } = true;
}
```

### Creating Users Programmatically

```csharp
var userManager = app.Services.CreateScope().ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();

var newUser = new ApplicationUser
{
    UserName = "user@example.com",
    Email = "user@example.com",
    FirstName = "John",
    LastName = "Doe",
    EmailConfirmed = true
};

var result = await userManager.CreateAsync(newUser, "SecurePassword123!");
if (result.Succeeded)
{
    await userManager.AddToRoleAsync(newUser, "User");
}
```

### Password Policy

Default password requirements:
- Minimum 6 characters
- Requires uppercase letter
- Requires lowercase letter
- Requires digit
- Non-alphanumeric character is optional

Customize in `Program.cs`:

```csharp
builder.Services.Configure<IdentityOptions>(options =>
{
    options.Password.RequiredLength = 8;
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireNonAlphanumeric = true;
});
```

### Securing API Endpoints

Protect API controllers:

```csharp
[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DataController : ControllerBase
{
    [HttpGet]
    [Authorize(Roles = "Admin")]
    public IActionResult GetAllUsers()
    {
        // Only admins can access
    }

    [HttpGet("{id}")]
    public IActionResult GetUser(int id)
    {
        // All authenticated users can access
    }
}
```

### Troubleshooting Authentication

**Users can't login**
```csharp
// Check database connection
var context = app.Services.CreateScope().ServiceProvider.GetRequiredService<ApplicationDbContext>();
context.Database.CanConnect(); // Should return true
```

**Password validation failing**
```csharp
// Check password policy
var passwordValidator = app.Services.CreateScope().ServiceProvider.GetRequiredService<IPasswordValidator<ApplicationUser>>();
var result = await passwordValidator.ValidateAsync(userManager, user, "password");
// Review result.Errors
```

**Role assigns not working**
```csharp
// Verify roles exist
var roles = roleManager.Roles.ToList();
Console.WriteLine(string.Join(", ", roles.Select(r => r.Name))); // Should include Admin, User, Moderator
```

## Resources

- **ASP.NET Core Identity**: https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity
- **ASP.NET Core**: https://learn.microsoft.com/en-us/aspnet/core/
- **Razor Views**: https://learn.microsoft.com/en-us/aspnet/core/mvc/views/razor
- **UI5 Web Components**: https://sap.github.io/ui5-webcomponents/
- **Webpack**: https://webpack.js.org/
- **JavaScript**: https://developer.mozilla.org/en-US/docs/Web/JavaScript

## Next Steps

1. Edit `Views/Home/Index.cshtml` to create your UI
2. Add endpoints in `Controllers/HomeController.cs`
3. Style with `wwwroot/css/app.css`
4. Use `[Authorize]` attribute to protect endpoints
5. Test with `dotnet run`
6. Deploy to production with `dotnet publish`

---

See also:
- [GETTING_STARTED.md](GETTING_STARTED.md) - Frontend setup
- [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md) - UI5 components
- [CONFIGURATION.md](CONFIGURATION.md) - App configuration


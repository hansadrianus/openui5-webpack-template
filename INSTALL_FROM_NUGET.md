# Installing from NuGet

Easy installation of the UI5 Web Components Webpack Template via NuGet `dotnet new` command.

## Quick Install

### .NET CLI (Recommended)

```powershell
dotnet new install UI5.WebComponents.WebpackTemplate
```

### Create New Project from Template

```powershell
dotnet new openui5-webpack -n MyCompany.MyApp --appId mycompany.myapp --title "My App Title"
cd MyCompany.MyApp
npm install
npm start
```

### Package Manager Console

```powershell
Install-Package UI5.WebComponents.WebpackTemplate
```

## After Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development

For **frontend-only** development (Webpack dev server):
```bash
npm start
```

For **full-stack development** (ASP.NET Core backend + UI):
```bash
dotnet run
```
Then open `http://localhost:5000`

### 3. Verify Installation

Check that these files exist:

```
Controllers/
├── HomeController.cs
└── AccountController.cs         # Authentication
Views/
├── Shared/_Layout.cshtml
├── Home/Index.cshtml
└── Account/                     # Authentication views
    ├── Login.cshtml
    ├── Register.cshtml
    ├── Profile.cshtml
    └── ...
Data/
└── ApplicationDbContext.cs       # Database context with Identity
Models/
└── AccountViewModels.cs
src/
├── index.html
├── index.js
├── app/
├── i18n/
└── ui5/
wwwroot/
├── css/app.css
└── js/main.js
Program.cs                      # ASP.NET Core configuration with Identity
appsettings.json                # Database connection & configuration
```

## What You Get

**Frontend**:
- **Webpack 5** dev server with hot reload on port 8080
- **UI5 Web Components** (v1.x) from SAP UI5 libraries
- **Declarative data binding** (text, properties, repeating arrays)
- **Internationalization** (i18n) support with multiple locales
- **Production builds** with optimization and source maps

**Backend** (ASP.NET Core MVC):
- **ASP.NET Core 10** MVC framework
- **Razor Views** with UI5 Web Components
- **Entity Framework Core** with SQLite database
- **ASP.NET Core Identity** for authentication & authorization
- **Authentication scaffolding**: Login, Register, Profile management
- **Role-based access control** (Admin, User, Moderator roles)
- **Secure password policies** and account lockout
- **Sample API endpoints** in HomeController

## Getting Help

1. **For MVC + Authentication**: See [MVC_INTEGRATION.md](MVC_INTEGRATION.md)
2. **For Frontend-only development**: See [README.md](README.md)
3. **NuGet issues**: https://www.nuget.org/packages/UI5.WebComponents.WebpackTemplate

### Can't Find Package

Make sure you're searching on nuget.org:
- Update NuGet package manager: Tools → Extensions and Updates
- Clear NuGet cache: `nuget locals all -clear`
- Retry search

### npm install Fails After Extraction

```bash
# Clear cache and reinstall
npm cache clean --force
rmdir /s node_modules
npm install
```

## Package Details

- **Name**: OpenUI5.WebpackTemplate
- **Description**: Production-ready Webpack template for SAP OpenUI5 applications
- **License**: MIT
- **Repository**: See package page on nuget.org
- **Authors**: See package metadata on nuget.org

## Package Contents

The NuGet package includes:

- Complete template source code
- Webpack configuration
- Sample Component, View, Controller
- i18n setup with example translations
- Build and development scripts
- Comprehensive documentation

## Version History

Each version includes:
- Version number
- Release date
- New features
- Bug fixes
- Breaking changes (if any)

See version history on nuget.org package page.

## Support & Documentation

### Getting Started
- [GETTING_STARTED.md](GETTING_STARTED.md) - Installation and first steps

### Customization
- [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md) - Views, Controllers, Models
- [COMPONENTS_GUIDE.md](COMPONENTS_GUIDE.md) - OpenUI5 controls reference
- [CONFIGURATION.md](CONFIGURATION.md) - Manifest, Webpack, settings

### Specific Topics
- [INTERNATIONALIZATION.md](INTERNATIONALIZATION.md) - Multi-language support
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Common issues and solutions
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Commands and snippets

### External Resources
- **OpenUI5 Docs**: https://openui5.hana.ondemand.com/
- **Webpack Guide**: https://webpack.js.org/
- **NuGet Guide**: https://docs.microsoft.com/en-us/nuget/

---

**Ready to build?** Start with [GETTING_STARTED.md](GETTING_STARTED.md)


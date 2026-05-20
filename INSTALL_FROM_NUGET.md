# Installing from NuGet

Easy installation of the OpenUI5 Webpack Template via NuGet Package Manager.

## Quick Install

### Visual Studio (NuGet Package Manager UI)

1. **Open NuGet Package Manager**
   - Tools → NuGet Package Manager → Manage NuGet Packages for Solution

2. **Search for Package**
   - Search: `OpenUI5.WebpackTemplate`
   - Select the package from the list

3. **Click Install**
   - Choose target location
   - Accept and wait for installation

### Package Manager Console

```powershell
Install-Package OpenUI5.WebpackTemplate
```

### .NET CLI

```bash
dotnet add package OpenUI5.WebpackTemplate
```

### Manual Download (Alternative)

1. Download from: https://www.nuget.org/packages/OpenUI5.WebpackTemplate
2. Extract to your project directory
3. Run setup:
   ```bash
   npm install
   npm start
   ```

## After Installation

### 1. Verify Installation

Check that these files exist:

```
src/
├── index.html
├── index.js
└── webapp/
    ├── Component.js
    ├── manifest.json
    ├── controller/
    ├── view/
    └── i18n/
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development

```bash
npm start
```

Access at: `http://localhost:8080`

## What You Get

- **Webpack 5** dev server with hot reload
- **OpenUI5 libraries** (Controls, Fiori, MDC, Suite, Integration Cards)
- **Sample app structure** (Component, View, Controller)
- **OData v4 support** for backend services
- **Internationalization** setup (i18n)
- **Production builds** with optimization
- **Source maps** for debugging

## Next Steps

1. **Quick Start**: See [GETTING_STARTED.md](GETTING_STARTED.md)
2. **Customize UI**: See [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md)
3. **Add Languages**: See [INTERNATIONALIZATION.md](INTERNATIONALIZATION.md)
4. **Configuration**: See [CONFIGURATION.md](CONFIGURATION.md)

## Troubleshooting

### Package Installation Fails

**Solution**: Check NuGet sources
```powershell
nuget sources list
```

Ensure `nuget.org` is in the list.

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


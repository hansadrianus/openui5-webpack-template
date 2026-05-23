# UI5 Web Components .NET API SPA Template

Production-ready starter template for a full-stack application with:

- ASP.NET Core minimal API
- UI5 Web Components SPA
- Webpack 5 production build
- HTML-like UI5 tags such as `<ui5-shellbar>`, `<ui5-input>`, `<ui5-card>`, and `<ui5-list>`
- Declarative API and i18n binding

## Install

```powershell
dotnet new install UI5.WebComponents.WebpackTemplate
dotnet new openui5-webpack -n SalesPortal --appId sales.portal --title "Sales Portal"
cd SalesPortal
npm install
```

## Run Locally

Run the .NET API:

```powershell
dotnet run
```

Run the UI5 SPA dev server in another terminal:

```powershell
$env:API_PROXY_TARGET = "https://localhost:7001"
npm start
```

The SPA uses `/api/view`; Webpack proxies `/api` to the .NET API during frontend development.

## Build for Production

```powershell
npm run build
dotnet run
```

Webpack writes the SPA to `wwwroot/`. ASP.NET Core serves `index.html`, static assets, and falls back to the SPA for client routes.

Publishing also builds the frontend unless `SkipClientBuild=true` is set:

```powershell
dotnet publish -c Release
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Run the UI5 SPA dev server |
| `npm run build` | Build the SPA into `wwwroot/` |
| `npm run clean` | Remove `wwwroot/` and `dist/` |
| `npm run api` | Run the ASP.NET Core API |
| `dotnet run` | Run the API and serve the built SPA |
| `dotnet publish -c Release` | Publish API + SPA |

## Project Structure

```text
Program.cs                  ASP.NET Core minimal API + SPA fallback
UI5WebComponentsApp.csproj  .NET web project
src/
  index.html                UI5 Web Components SPA markup
  index.js                  SPA entry point
  styles.css                SPA styles
  app/
    api.js                  Fetch JSON API data
    binding.js              Dynamic data/i18n binding
    i18n.js                 Properties-file loader
    path.js                 Dot-path resolver
    start.js                App startup
  i18n/
    i18n.properties         Default translations
  public/
    sample-response.json    Optional static sample data
  ui5/
    register-all.js         Registers UI5 Web Components once
```

## API Shape

The template exposes `/api/view`:

```json
{
  "status": 200,
  "messages": [],
  "data": {
    "title": "Hello World",
    "textField": "Initial text from .NET API",
    "products": [
      { "name": "Laptop", "price": 1200 },
      { "name": "Mouse", "price": 25 }
    ]
  }
}
```

## Write UI with UI5 HTML Tags

Edit `src/index.html`:

```html
<ui5-shellbar data-i18n-prop="primaryTitle:appTitle"></ui5-shellbar>

<main data-app-root data-api="/api/view">
  <ui5-title level="H1" data-bind-text="data.title"></ui5-title>

  <ui5-input
    type="Text"
    data-bind-prop="value:data.textField"
    data-i18n-prop="placeholder:textPlaceholder">
  </ui5-input>

  <ui5-list data-repeat="data.products">
    <template>
      <ui5-li data-bind-prop="text:name;additionalText:price"></ui5-li>
    </template>
  </ui5-list>
</main>
```

## Binding Attributes

| Attribute | Purpose |
| --- | --- |
| `data-api="/api/view"` | API endpoint for this view |
| `data-bind-text="data.title"` | Bind text content from API data |
| `data-bind-prop="value:data.textField"` | Bind a UI5 element property |
| `data-bind-prop="text:name;additionalText:price"` | Bind multiple properties |
| `data-repeat="data.products"` | Repeat a `<template>` for each array item |
| `data-i18n-text="appTitle"` | Bind translated text |
| `data-i18n-prop="placeholder:textPlaceholder"` | Bind translated properties |

Paths support dot notation and array indexes.

## Component Registration

All root components from these packages are registered once in `src/ui5/register-all.js`:

```text
@ui5/webcomponents
@ui5/webcomponents-fiori
@ui5/webcomponents-icons
```

That makes common tags ready to use without per-view imports. For smaller production bundles, replace the register-all file with explicit imports for only the components your app uses.

## Styling

Styles live in `src/styles.css` and are imported by `src/index.js`. The production build extracts CSS to a separate file under `wwwroot/assets/`.

## Template Publishing

For template authors:

```powershell
.\publish.ps1 -Version 1.1.0
```

Publish to NuGet:

```powershell
.\publish.ps1 -Version 1.1.0 -ApiKey <your-key> -Publish
```

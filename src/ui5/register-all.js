import "@ui5/webcomponents/dist/Assets.js";
import "@ui5/webcomponents-fiori/dist/Assets.js";
import "@ui5/webcomponents-icons/dist/AllIcons.js";

const mainComponents = require.context("@ui5/webcomponents/dist", false, /\.js$/);
const fioriComponents = require.context("@ui5/webcomponents-fiori/dist", false, /\.js$/);

function register(context) {
  context.keys().forEach((modulePath) => {
    context(modulePath);
  });
}

register(mainComponents);
register(fioriComponents);

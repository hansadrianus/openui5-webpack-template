const path = require("path");
const createConfig = require("./webpack.config");

module.exports = (env, argv) => {
  const config = createConfig(env, { ...argv, mode: "production" });
  const outputPath = process.env.NET_OUTPUT_PATH || "./wwwroot";

  return {
    ...config,
    mode: "production",
    output: {
      ...config.output,
      path: path.resolve(__dirname, outputPath),
      publicPath: process.env.NET_PUBLIC_PATH || "auto"
    },
    devServer: undefined
  };
};

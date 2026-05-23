const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const apiProxyTarget = process.env.API_PROXY_TARGET;

module.exports = (_env, argv) => {
  const isProduction = argv.mode === "production";

  return {
    entry: "./src/index.js",

    output: {
      path: path.resolve(__dirname, process.env.SPA_OUTPUT_PATH || "wwwroot"),
      filename: isProduction ? "assets/[name].[contenthash:8].js" : "assets/[name].js",
      clean: true,
      publicPath: "auto"
    },

    module: {
      rules: [
        {
          test: /\.js$/i,
          include: path.resolve(__dirname, "src"),
          type: "javascript/esm"
        },
        {
          test: /\.properties$/i,
          type: "asset/source"
        },
        {
          test: /\.css$/i,
          use: [MiniCssExtractPlugin.loader, "css-loader"]
        }
      ]
    },

    plugins: [
      new HtmlWebpackPlugin({
        template: "./src/index.html",
        inject: "body",
        minify: isProduction
          ? {
              collapseWhitespace: true,
              removeComments: true,
              removeRedundantAttributes: true,
              useShortDoctype: true,
              removeEmptyAttributes: true,
              removeStyleLinkTypeAttributes: true,
              minifyJS: true,
              minifyCSS: true
            }
          : false,
        templateParameters: {}
      }),

      new MiniCssExtractPlugin({
        filename: isProduction ? "assets/[name].[contenthash:8].css" : "assets/[name].css"
      }),

      new CopyWebpackPlugin({
        patterns: [
          {
            from: "./src/public",
            to: "./",
            globOptions: {
              ignore: ["**/*.map"]
            },
            noErrorOnMissing: true
          },
          {
            from: "./src/i18n",
            to: "./i18n",
            noErrorOnMissing: true
          }
        ]
      })
    ],

    devServer: {
      static: {
        directory: path.join(__dirname, "dist")
      },
      port: Number(process.env.PORT || 8080),
      open: true,
      hot: true,
      historyApiFallback: true,
      compress: true,
      proxy: apiProxyTarget
        ? [
            {
              context: ["/api"],
              target: apiProxyTarget,
              changeOrigin: true,
              secure: false
            }
          ]
        : []
    },

    resolve: {
      extensions: [".js", ".json"]
    },

    devtool: isProduction ? "source-map" : "eval-source-map",

    optimization: {
      minimize: isProduction,
      splitChunks: {
        chunks: "all"
      },
      runtimeChunk: "single"
    },

    performance: {
      hints: isProduction ? "warning" : false,
      maxAssetSize: 100 * 1024 * 1024,
      maxEntrypointSize: 100 * 1024 * 1024
    }
  };
};

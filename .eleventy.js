module.exports = function (eleventyConfig) {
  eleventyConfig.addGlobalData("isProduction", process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production");
  eleventyConfig.addWatchTarget("./styles");
  eleventyConfig.addPassthroughCopy({
    public: ".",
    styles: "styles",
    "node_modules/@fontsource/mona-sans/files": "styles/files",
    "node_modules/@fontsource/jetbrains-mono/files": "styles/files",
  });


  const markdownIt = require("markdown-it");
  const markdownItShiki = require("markdown-it-shiki").default;

  const md = markdownIt({
    html: true,
    breaks: true,
    linkify: true,
  });

  md.use(markdownItShiki, {
    theme: "github-dark",
  });

  eleventyConfig.setLibrary("md", md);

  return {
    dir: {
      input: ".",
      output: "dist",
    },
    passthroughFileCopy: true,
  };
};

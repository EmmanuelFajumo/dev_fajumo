module.exports = function (eleventyConfig) {
	eleventyConfig.addCollection("posts", (collectionApi) =>
		collectionApi
			.getFilteredByGlob("blog/posts/*.md")
			.sort((first, second) => second.date - first.date)
	);

	eleventyConfig.addFilter("readableDate", (value) =>
		new Intl.DateTimeFormat("en", {
			day: "numeric",
			month: "long",
			year: "numeric",
			timeZone: "UTC"
		}).format(new Date(value))
	);
	eleventyConfig.addFilter("dateIso", (value) => new Date(value).toISOString().slice(0, 10));
	eleventyConfig.addFilter("json", (value) => JSON.stringify(value));

	[
		"about.html",
		"favicon.svg",
		"project.webp",
		"robots.txt",
		"_redirects",
		"style.css",
		"blog/blog.css",
		"wordpress-website-design/wordpress-website-design.css",
		"wordpress-website-design/wordpress-website-design.js",
		"bootstrap",
		"fontawesome",
		"media"
	].forEach((path) => eleventyConfig.addPassthroughCopy(path));

	return {
		dir: {
			input: ".",
			includes: "_includes",
			output: "_site"
		},
		templateFormats: ["md", "njk"],
		markdownTemplateEngine: false
	};
};

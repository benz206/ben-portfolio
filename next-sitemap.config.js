/** @type {import('next-sitemap').IConfig} */

async function getBlogSlugs(directoryPath) {
    try {
        const { Octokit } = await import("@octokit/rest");
        const octokit = new Octokit({ auth: process.env.BLOG_PAT });
        const owner = "benz206";
        const repo = "blog";

        const response = await octokit.rest.repos.getContent({
            owner,
            repo,
            path: directoryPath,
        });

        const files = Array.isArray(response.data) ? response.data : [];
        return files.reduce((acc, f) => {
            if (typeof f?.name === "string" && f.name.endsWith(".mdx")) {
                acc.push(f.name.replace(/\.mdx$/, ""));
            }
            return acc;
        }, []);
    } catch {
        return [];
    }
}

module.exports = {
    siteUrl: "https://bzhou.ca",
    generateRobotsTxt: false,
    exclude: [
        "/admin",
        "/messages",
        "/thanks",
        "/robots.txt",
        "/blog/feed.xml",
        "/opengraph-image",
        "**/opengraph-image",
    ],
    additionalPaths: async (config) => {
        const [postSlugs, projectSlugs] = await Promise.all([
            getBlogSlugs("posts"),
            getBlogSlugs("projects"),
        ]);
        const routes = [
            ...postSlugs.map((slug) => `/blog/${slug}`),
            ...projectSlugs.map((slug) => `/projects/${slug}`),
        ];
        return Promise.all(
            routes.map((route) => config.transform(config, route)),
        );
    },
};

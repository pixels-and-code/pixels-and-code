import { MetadataRoute } from "next";
import { getAllPosts, getAllCaseStudies, getAllApps } from "@/lib/content";

const baseUrl = "https://pixels-and-code.co.uk";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const caseStudies = getAllCaseStudies();
  const apps = getAllApps();

  const blogUrls = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.date),
    priority: 0.6 as const,
  }));

  const workUrls = caseStudies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: new Date(study.frontmatter.date),
    priority: 0.7 as const,
  }));

  const appUrls = apps.map((app) => ({
    url: `${baseUrl}/apps/${app.slug}`,
    lastModified: new Date(app.frontmatter.date),
    priority: 0.7 as const,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      priority: 1.0,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${baseUrl}/apps`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${baseUrl}/writing`,
      lastModified: new Date(),
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      priority: 0.7,
    },
    {
      url: `${baseUrl}/cassette/support`,
      lastModified: new Date(),
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cassette/privacy`,
      lastModified: new Date(),
      priority: 0.3,
    },
    {
      url: `${baseUrl}/hardback/support`,
      lastModified: new Date(),
      priority: 0.3,
    },
    {
      url: `${baseUrl}/hardback/privacy`,
      lastModified: new Date(),
      priority: 0.3,
    },
    {
      url: `${baseUrl}/rolecast/support`,
      lastModified: new Date(),
      priority: 0.3,
    },
    {
      url: `${baseUrl}/rolecast/privacy`,
      lastModified: new Date(),
      priority: 0.3,
    },
    ...workUrls,
    ...appUrls,
    ...blogUrls,
  ];
}

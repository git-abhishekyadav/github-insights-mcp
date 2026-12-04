import {getGithubRepo} from './github';
import { MCPServer } from 'mcp-use';
import { z } from 'zod';

const server = new MCPServer({
  name: 'github-insights-mcp',
  title: 'Github Repository Insights',
  version: '1.0.0',
  description: 'Public github repo statistics',
  instruction: "Call get-github-overview with owner and repo",
  websiteUrl: 'https://mcp-use.com',
  icons: [{
    src: 'icon.svg',
    mimeType: 'image/svg+xml',
    sizes: ['512x512']
  }]
});

const getRepoOverviewInputSchema = z.object({
  owner: z.string().describe("Github Owner"),
  repo: z.string().describe("Github repo")
});

const getRepoOverviewOutputSchema = z.object({
    name: z.string().describe('name'),
    description: z.string().describe('description'),
    stargazers_count: z.number().describe('stargazers count'),
    forks_count: z.number().describe('forks count'),
    language: z.string().nullable().describe('language'),
    open_issues_count: z.number().describe('open issues count'),
    html_url: z.string().describe('Github url')
});

export const getRepositoryOverview = server.tool({
  name: 'get-repository-overview',
  title: 'Get Repo Overview',
  description: 'Github repo stats and widget',
  inputSchema: getRepoOverviewInputSchema,
  outputSchema: getRepoOverviewOutputSchema,
  view: {
    name: 'repository',
  },
},
    async ({ owner, repo }) => {
    const data = await getGithubRepo(owner, repo);

    const lang = data.language ?? "No Language";
    const desc = data.description ?? "No Description";

const summary = `${data.name}: ${desc}. Stars: ${data.stargazers_count}, Forks: ${data.forks_count}, Language: ${lang}, URL: ${data.html_url}`;

    return {
      content: [{
        type:"text", text:summary,

      }],
      structuredContent: data
    }
  }
)

export default server;
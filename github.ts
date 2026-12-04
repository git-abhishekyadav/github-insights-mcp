export type GithubRepoInfo = {
    name: string;
    description: string|null;
    stargazers_count: number;
    forks_count: number;
    language: string|null;
    open_issues_count: number;
    html_url: string;

}

export async function getGithubRepo(owner: string, repo: string): Promise<GithubRepoInfo> {
    const trimOwner = owner.trim();
    const trimRepo = repo.trim();

    if(!trimOwner || !trimRepo) {
        throw new Error("Owner and Repo are required");
        
    }
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(trimOwner)}/${encodeURIComponent(trimRepo)}`

    const response = await fetch(apiUrl,{
        headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": "github-insights-mcp"
        }
    })

    if(response.status === 404) {
        throw new Error("Repo not found");
    }

    if(!response.ok) {
        throw new Error(`Github error: ${response.status}`);
    }

    const data = (await response.json()) as GithubRepoInfo;

    return {
        name: data.name,
        description: data.description,
        stargazers_count: data.stargazers_count,
        forks_count: data.forks_count,
        language: data.language,
        open_issues_count: data.open_issues_count,
        html_url: data.html_url

    }
}
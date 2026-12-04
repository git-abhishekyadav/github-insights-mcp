import {ThemeProvider, useOpenExternal, useToolContext} from 'mcp-use/react';

const classes = {
  card: "rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100",
  muted: "text-sm text-zinc-600 dark:text-zinc-400",
  error: "text-sm text-red-600 dark:text-red-400",
  pulse: "animate-pulse rounded bg-zinc-200 dark:bg-zinc-800",
  title: "text-lg font-semibold",
  grid: "grid grid-cols-2 gap-3 text-sm",
  box: "rounded-lg bg-zinc-50 p-3 dark:bg-zinc-900",
  label: "text-zinc-500 dark:text-zinc-400",
  value: "text-base font-semibold",
  link: "text-sm font-medium text-blue-600 hover:underline dark:text-blue-400",
} as const;


export default function RepositoryOverview() {
    const view = useToolContext<"get-github-overview">();
    const openExternal = useOpenExternal();

    const { status, toolOutput: data, error} = view;

    return (
        <ThemeProvider>
            <div className={classes.card}>
                {
                    status == 'error' && (
                        <p className={classes.error}>{error.message}</p>
                    )
                }

                    {
                    status == 'ready' && data && (
                        <div>
                            <div>
                                <h2 className={classes.title}>{data.name}</h2>
                                <p className={classes.muted}>{data.description}</p>
                            </div>

                          <div className={classes.grid}>
  {(
    [
      ["Stars", data.stargazers_count.toLocaleString()],
      ["Forks", data.forks_count.toLocaleString()],
      ["Language", data.language ?? "N/A"],
      ["Open Issues", data.open_issues_count.toLocaleString()],
    ] as const
  ).map(([label, value]) => (
    <div key={label} className={classes.box}>
      <div className={classes.label}>{label}</div>
      <div className={classes.value}>{value}</div>
    </div>
  ))}
</div>

                            <button type="button" className={classes.link} onClick={() => openExternal({url: data.html_url})}>

                                View On Github
                            </button>
                        </div>
                    )
                }

            </div>
        </ThemeProvider>
    )
}   

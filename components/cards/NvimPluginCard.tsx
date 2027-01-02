import { RepoStars } from 'components/RepoStars';

export type NvimPluginCardProps = {
    name: string;
    description: string;
    url: string;
    stars: number;
    topics: string[];
};

export function NvimPluginCard({
    name,
    description,
    url,
    stars,
    topics,
}: NvimPluginCardProps) {
    return (
        <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="group relative bg-base-200/50 rounded-xl p-4 border border-base-300 hover:border-primary/50 transition-all hover:bg-base-200"
        >
            <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-semibold text-base-content group-hover:text-primary transition-colors">
                    {name}
                </h3>
                <RepoStars
                    stars={stars}
                    className="shrink-0 text-xs text-base-content/60"
                />
            </div>
            <p className="text-sm text-base-content/70 line-clamp-2">
                {description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
                {topics.slice(0, 2).map((topic) => (
                    <span key={topic} className="badge badge-outline text-xs">
                        {topic}
                    </span>
                ))}
            </div>
        </a>
    );
}

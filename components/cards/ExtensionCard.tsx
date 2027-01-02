import { RepoStars } from 'components/RepoStars';

export type ExtensionCardProps = {
    name: string;
    description: string;
    url: string;
    stars: number;
};

export function ExtensionCard({
    name,
    description,
    url,
    stars,
}: ExtensionCardProps) {
    return (
        <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
        >
            <div className="card-body">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="card-title text-xl font-semibold">{name}</h3>
                    <RepoStars
                        stars={stars}
                        className="shrink-0 text-xs text-base-content/60"
                    />
                </div>
                <p className="text-sm text-base-content/70 line-clamp-2">
                    {description}
                </p>
            </div>
        </a>
    );
}

import { Button } from 'components/Button';
import { contactLinks } from 'lib/contactLinks';

export function ContactSection() {
    return (
        <section className="py-20 bg-base-200 border-t border-base-300">
            <div className="container mx-auto px-4 text-center max-w-3xl">
                <h2 className="text-4xl font-bold mb-4 text-base-content">
                    Let&apos;s Connect
                </h2>
                <p className="text-lg text-base-content/70 mb-8 leading-relaxed">
                    Have a project in mind or a question about something I
                    wrote? Pick whichever channel works best for you.
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                    {contactLinks.map((link) => (
                        <Button
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            variant={link.primary ? 'primary' : 'outline'}
                            aria-label={link.ariaLabel}
                        >
                            {link.name}
                        </Button>
                    ))}
                </div>
            </div>
        </section>
    );
}

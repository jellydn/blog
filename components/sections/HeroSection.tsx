import { Button } from 'components/Button';
import { contactLinks } from 'lib/contactLinks';
import Image from 'next/image';

export function HeroSection() {
    return (
        <section className="hero min-h-[60vh] bg-base-200">
            <div className="hero-content text-center">
                <div className="max-w-3xl">
                    <div className="avatar mb-6">
                        <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                            <Image
                                src="/avatar.jpg"
                                alt="Dung Huynh Duc"
                                width={128}
                                height={128}
                            />
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold">
                        Hi, I&apos;m{' '}
                        <span className="text-primary">Dung Huynh Duc</span>
                    </h1>
                    <p className="py-6 text-xl text-base-content/70">
                        I build blockchain carbon exchange platforms at ACX with
                        TypeScript, Node.js, and React — and write TIL notes
                        when I figure something out.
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
            </div>
        </section>
    );
}

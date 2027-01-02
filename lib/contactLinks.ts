export type ContactLink = {
    name: string;
    url: string;
    ariaLabel: string;
    primary?: boolean;
};

export const contactLinks: ContactLink[] = [
    {
        name: 'Hire Me',
        url: 'https://www.upwork.com/freelancers/~01b1a6f7c757b5ec48',
        ariaLabel: 'Hire me on Upwork',
        primary: true,
    },
    {
        name: 'Email',
        url: 'mailto:dung@productsway.com',
        ariaLabel: 'Send me an email',
    },
    {
        name: 'GitHub',
        url: 'https://github.com/jellydn',
        ariaLabel: 'View my GitHub profile',
    },
    {
        name: 'Twitter',
        url: 'https://twitter.com/jellydn',
        ariaLabel: 'View my Twitter profile',
    },
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/dung-huynh-duc',
        ariaLabel: 'View my LinkedIn profile',
    },
];

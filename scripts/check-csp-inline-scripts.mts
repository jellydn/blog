// Static pages get no request nonce, so the CSP in proxy.ts can only allow
// their inline scripts by hash. Fail the build when a prerendered page has an
// inline script the CSP would block, because the browser then skips it and
// the page never hydrates.
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const PAGES_DIR = '.next/server/pages';

const proxySource = await readFile('proxy.ts', 'utf8');
const allowedHashes = new Set(
    [...proxySource.matchAll(/'sha256-([A-Za-z0-9+/=]+)'/g)].map(
        (match) => match[1],
    ),
);

const htmlFiles = (await readdir(PAGES_DIR, { recursive: true })).filter(
    (file) => file.endsWith('.html'),
);

const blocked: string[] = [];
for (const file of htmlFiles) {
    const html = await readFile(join(PAGES_DIR, file), 'utf8');
    for (const [, attributes, body] of html.matchAll(
        /<script([^>]*)>([\s\S]*?)<\/script>/g,
    )) {
        const isExecutableInline =
            !/\ssrc=/.test(attributes) &&
            !/type="application\/json"/.test(attributes);
        if (!isExecutableInline) continue;

        const hash = createHash('sha256').update(body).digest('base64');
        if (!allowedHashes.has(hash)) {
            blocked.push(`${file}: sha256-${hash} ${body.slice(0, 60)}`);
        }
    }
}

if (blocked.length > 0) {
    console.error(
        `CSP would block ${blocked.length} inline script(s):\n${blocked.join('\n')}`,
    );
    process.exit(1);
}

console.log(
    `Checked ${htmlFiles.length} pages: every inline script is allowed.`,
);

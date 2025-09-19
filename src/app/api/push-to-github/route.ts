import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { repoName, token } = body;

    if (!repoName || !token) {
      return NextResponse.json({ error: "repoName and token required" }, { status: 400 });
    }

    const files: Record<string, string> = {
        "src/app/layout.tsx": `
        export const metadata = {
        title: "Generated Next.js App",
        description: "Automatically generated project",
        };

        export default function RootLayout({ children }: { children: React.ReactNode }) {
        return (
            <html lang="en">
            <body>{children}</body>
            </html>
        );
        }
        `,
        "src/app/page.tsx": `
        export default function HomePage() {
        return (
            <div style={{ fontFamily: "sans-serif", textAlign: "center", padding: "2rem" }}>
            <h1>Hello from generated Next.js App Router (TypeScript)!</h1>
            <p>This project was created automatically via your app.</p>
            </div>
        );
        }
        `,
        "package.json": `{
        "name": "generated-nextjs-app-ts",
        "version": "1.0.0",
        "private": true,
        "scripts": {
            "dev": "next dev",
            "build": "next build",
            "start": "next start"
        },
        "dependencies": {
            "next": "^14.2.0",
            "react": "^18.2.0",
            "react-dom": "^18.2.0"
        },
        "devDependencies": {
            "typescript": "^5.2.2",
            "@types/react": "^18.2.7",
            "@types/node": "^20.5.1"
        }
        }`,
        "next.config.js": `/** @type {import('next').NextConfig} */\nmodule.exports = {};`,
        "tsconfig.json": `{
        "compilerOptions": {
            "target": "ESNext",
            "lib": ["DOM", "DOM.Iterable", "ESNext"],
            "allowJs": true,
            "skipLibCheck": true,
            "strict": true,
            "forceConsistentCasingInFileNames": true,
            "noEmit": true,
            "incremental": true,
            "esModuleInterop": true,
            "module": "ESNext",
            "moduleResolution": "Node",
            "resolveJsonModule": true,
            "isolatedModules": true,
            "jsx": "preserve"
        },
        "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
        "exclude": ["node_modules"]
        }`,
        "next-env.d.ts": `/// <reference types="next" />
        /// <reference types="next/types/global" />
        /// <reference types="next/image-types/global" />

        // NOTE: This file should not be edited
        // see https://nextjs.org/docs/basic-features/typescript for more info
        `
        };

    const createRepo = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `token ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: repoName, private: false }),
    });
    const repoData = await createRepo.json();

    if (!repoData.id) return NextResponse.json({ error: "Repo creation failed", details: repoData }, { status: 400 });

    for (const [path, content] of Object.entries(files)) {
      await fetch(`https://api.github.com/repos/${repoData.owner.login}/${repoName}/contents/${path}`, {
        method: "PUT",
        headers: {
          Authorization: `token ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: `Add ${path}`,
          content: Buffer.from(content).toString("base64"),
        }),
      });
    }

    return NextResponse.json({
      repoUrl: repoData.html_url,
      vercelDeploy: `https://vercel.com/new?repository=${repoData.owner.login}/${repoName}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

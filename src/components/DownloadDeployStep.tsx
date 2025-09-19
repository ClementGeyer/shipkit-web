"use client";

import React, { useState } from "react";
import Button from "@/components/Button";
import JSZip from "jszip";
import { saveAs } from "file-saver";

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
`,
};

const DownloadDeployStep: React.FC = () => {
  const [repoName, setRepoName] = useState("");
  const [gitHubToken, setGitHubToken] = useState("");
  const [repoLink, setRepoLink] = useState("");
  const [vercelLink, setVercelLink] = useState("");

  const deployProject = async () => {
    const res = await fetch("/api/push-to-github", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ repoName, gitHubToken }),
    });

    const data = await res.json();
    if (data.error) return alert("Error: " + JSON.stringify(data));

    setRepoLink(data.repoUrl);
    setVercelLink(data.vercelDeploy);
  };

  const handleDownload = async () => {
    const zip = new JSZip();

    // Add files to the zip
    for (const [path, content] of Object.entries(files)) {
      zip.file(path, content);
    }

    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, "nextjs-project.zip");
  };

  return (
    <div className="flex flex-row items-center gap-4">
      <Button name="See Informations" />
      <Button name="Deploy to GitHub" onClick={deployProject} />

      {repoLink && (
        <div style={{ marginTop: "2rem" }}>
          <p>
            Repo created:{" "}
            <a href={repoLink} target="_blank">
              {repoLink}
            </a>
          </p>
          <p>
            Deploy to Vercel:{" "}
            <a href={vercelLink} target="_blank">
              {vercelLink}
            </a>
          </p>
        </div>
      )}
      <p>or</p>
      <Button name="Download Project" onClick={handleDownload} />
    </div>
  );
};

export default DownloadDeployStep;

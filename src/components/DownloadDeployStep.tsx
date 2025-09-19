"use client";

import React, { useState } from "react";
import Button from "@/components/Button";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { files } from "@/config/generatedSite";

const DownloadDeployStep: React.FC = () => {
  const [repoName, setRepoName] = useState("test-nextjs-generated");
  const [gitHubToken, setGitHubToken] = useState(process.env.NEXT_PUBLIC_GITHUB_TOKEN || "");
  const [repoLink, setRepoLink] = useState("");
  const [vercelLink, setVercelLink] = useState("");

  const deployProject = async () => {
    const res = await fetch("/api/push-to-github", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ repoName, token: gitHubToken }),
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

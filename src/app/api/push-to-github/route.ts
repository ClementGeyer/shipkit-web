import { NextRequest, NextResponse } from "next/server";
import { files } from "@/config/generatedSite";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { repoName, token } = body;

    if (!repoName || !token) {
      return NextResponse.json(
        { error: "repoName and token required" },
        { status: 400 }
      );
    }

    const createRepo = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `token ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: repoName, private: false }),
    });
    const repoData = await createRepo.json();

    if (!repoData.id)
      return NextResponse.json(
        { error: "Repo creation failed", details: repoData },
        { status: 400 }
      );

    for (const [path, content] of Object.entries(files)) {
      await fetch(
        `https://api.github.com/repos/${repoData.owner.login}/${repoName}/contents/${path}`,
        {
          method: "PUT",
          headers: {
            Authorization: `token ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: `Add ${path}`,
            content: Buffer.from(content).toString("base64"),
          }),
        }
      );
    }

    return NextResponse.json({
      repoUrl: repoData.html_url,
      vercelDeploy: `https://vercel.com/new?repository=${repoData.owner.login}/${repoName}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

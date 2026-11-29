import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getAllPosts } from "@/lib/posts";

describe("blog image assets", () => {
  it("includes the AI-gle article images in deployable source", () => {
    const post = getAllPosts().find(
      ({ slug }) => slug === "ai-gle-is-making-us-slow-from-poker-to-rpgs",
    );
    expect(post).toBeDefined();
    const images = [...post!.body.matchAll(/!\[[^\]]*\]\((\/blog\/[^)]+\.png)\)/g)];
    expect(images).toHaveLength(2);

    for (const [, image] of images) {
      const asset = path.join("public", image);
      expect(existsSync(asset), `${asset} must exist`).toBe(true);
      const result = spawnSync("git", ["check-ignore", "--no-index", "-q", "--", asset]);
      expect(result.error).toBeUndefined();
      expect(result.status, `${asset} must not be ignored by git`).toBe(1);
    }
  });
});

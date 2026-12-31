import { describe, expect, it } from "vitest";

import { vimeoEmbedUrl, vimeoId } from "@/lib/vimeo";

describe("vimeo", () => {
  it("extrae el id de números y de distintos links", () => {
    expect(vimeoId("1006823245")).toBe("1006823245");
    expect(vimeoId("https://vimeo.com/1006823245")).toBe("1006823245");
    expect(vimeoId("https://vimeo.com/manage/videos/1006823245")).toBe("1006823245");
    expect(vimeoId("https://player.vimeo.com/video/1006823245?h=abc")).toBe("1006823245");
    expect(vimeoId("https://example.com/123")).toBeNull();
  });

  it("arma la URL del reproductor, con hash opcional", () => {
    expect(vimeoEmbedUrl("1006823245")).toBe("https://player.vimeo.com/video/1006823245?dnt=1");
    expect(vimeoEmbedUrl("1006823245", "abc123")).toBe("https://player.vimeo.com/video/1006823245?dnt=1&h=abc123");
    expect(vimeoEmbedUrl("nada")).toBeNull();
  });
});

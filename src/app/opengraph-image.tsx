import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

export const alt = profile.seo.title;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

async function loadGoogleFont(
  family: string,
  weight: number,
  text: string,
): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const cssResponse = await fetch(cssUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; SatoriFontLoader/1.0)",
      },
    });
    if (!cssResponse.ok) return null;

    const css = await cssResponse.text();
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\(['"](?:truetype|opentype)['"]\)/);
    if (!match?.[1]) return null;

    const fontResponse = await fetch(match[1]);
    if (!fontResponse.ok) return null;
    return await fontResponse.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const displayText = `${profile.nome}${profile.cargoHeadline}${profile.focoHeadline}·`;
  const bodyText = `${profile.seo.ogSummary}${profile.seo.ogStack.join("·")}`;
  const monoText = `${profile.seo.ogEyebrow}${profile.seo.ogLocation}`;

  const [bricolageBold, bricolageMedium, sourceSansRegular, firaCodeMedium] =
    await Promise.all([
      loadGoogleFont("Bricolage Grotesque", 700, displayText),
      loadGoogleFont("Bricolage Grotesque", 500, displayText),
      loadGoogleFont("Source Sans 3", 400, bodyText),
      loadGoogleFont("Fira Code", 500, monoText),
    ]);

  const fonts: Array<{
    name: string;
    data: ArrayBuffer;
    weight: 400 | 500 | 700;
    style: "normal";
  }> = [];

  if (bricolageBold) {
    fonts.push({
      name: "Bricolage Grotesque",
      data: bricolageBold,
      weight: 700,
      style: "normal",
    });
  }
  if (bricolageMedium) {
    fonts.push({
      name: "Bricolage Grotesque",
      data: bricolageMedium,
      weight: 500,
      style: "normal",
    });
  }
  if (sourceSansRegular) {
    fonts.push({
      name: "Source Sans 3",
      data: sourceSansRegular,
      weight: 400,
      style: "normal",
    });
  }
  if (firaCodeMedium) {
    fonts.push({
      name: "Fira Code",
      data: firaCodeMedium,
      weight: 500,
      style: "normal",
    });
  }

  const displayFont =
    bricolageBold || bricolageMedium ? "Bricolage Grotesque, sans-serif" : "sans-serif";
  const bodyFont = sourceSansRegular ? "Source Sans 3, sans-serif" : "sans-serif";
  const monoFont = firaCodeMedium ? "Fira Code, monospace" : "monospace";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F4EE",
          color: "#171614",
          paddingTop: 72,
          paddingRight: 80,
          paddingBottom: 64,
          paddingLeft: 80,
          fontFamily: bodyFont,
        }}
      >
        {/* Eyebrow com filete 44×3px #C2491D */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontFamily: monoFont,
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: "0.08em",
            color: "#A63B14",
          }}
        >
          <div
            style={{
              width: 44,
              height: 3,
              backgroundColor: "#C2491D",
              display: "flex",
              flexShrink: 0,
            }}
          />
          <span>{profile.seo.ogEyebrow}</span>
        </div>

        {/* Bloco editorial central */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: "#171614",
            }}
          >
            {profile.nome}
          </div>

          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 12,
              fontFamily: displayFont,
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.25,
              letterSpacing: "-0.012em",
            }}
          >
            <span style={{ color: "#171614" }}>{profile.cargoHeadline}</span>
            <span style={{ color: "#A63B14" }}>·</span>
            <span style={{ color: "#C2491D" }}>{profile.focoHeadline}</span>
          </div>

          <div
            style={{
              marginTop: 24,
              fontFamily: bodyFont,
              fontSize: 22,
              fontWeight: 400,
              lineHeight: 1.5,
              color: "#45423C",
              maxWidth: 820,
            }}
          >
            {profile.seo.ogSummary}
          </div>
        </div>

        {/* Rodapé separado por fio 1px #D8D2C6 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #D8D2C6",
            paddingTop: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: bodyFont,
              fontSize: 20,
              fontWeight: 400,
              color: "#171614",
            }}
          >
            {profile.seo.ogStack.map((item, index) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                {index > 0 ? <span style={{ color: "#A63B14" }}>·</span> : null}
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: monoFont,
              fontSize: 15,
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: "#5E5A52",
            }}
          >
            {profile.seo.ogLocation}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length > 0 ? fonts : undefined,
    },
  );
}

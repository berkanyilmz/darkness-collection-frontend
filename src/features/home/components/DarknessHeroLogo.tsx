"use client";

import { useEffect, useRef } from "react";
import { createDrawable, createScope, createTimeline, stagger } from "animejs";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { visuallyHidden } from "@mui/utils";
import {
  COLLECTION_LOGO_GLYPHS,
  DARKNESS_LOGO_GLYPHS,
  HERO_GLYPH_HEIGHT,
  type HeroLetterGlyph,
} from "../data/heroLogoGlyphs";

interface DarknessHeroLogoProps {
  primaryWord: string;
  secondaryWord: string;
}

const VIEWBOX_PADDING = 0.15;

const renderWordRow = (
  word: string,
  glyphs: Record<string, HeroLetterGlyph>,
  rowClassName: string,
  strokeColor: string,
  heightSx: { xs: number; sm: number; md: number },
  gapSx: { xs: number; sm: number; md: number }
) => {
  const letters = word.toUpperCase().split("");
  const vbHeight = HERO_GLYPH_HEIGHT + VIEWBOX_PADDING * 2;

  return (
    <Stack
      direction="row"
      aria-hidden="true"
      sx={{
        alignItems: "flex-end",
        flexWrap: "nowrap",
        gap: gapSx,
      }}
    >
      {letters.map((char, index) => {
        const glyph = glyphs[char];
        if (!glyph) return null;

        const vbWidth = glyph.width + VIEWBOX_PADDING * 2;
        const aspectRatio = vbWidth / vbHeight;

        return (
          <Box
            key={`${rowClassName}-${char}-${index}`}
            sx={{
              width: {
                xs: Number((heightSx.xs * aspectRatio).toFixed(2)),
                sm: Number((heightSx.sm * aspectRatio).toFixed(2)),
                md: Number((heightSx.md * aspectRatio).toFixed(2)),
              },
              height: heightSx,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg
              viewBox={`${-VIEWBOX_PADDING} ${-VIEWBOX_PADDING} ${vbWidth} ${vbHeight}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                width: "100%",
                height: "100%",
                display: "block",
                overflow: "visible",
              }}
            >
              <path
                className={rowClassName}
                d={glyph.path}
                fill="#F5F5F7"
                fillOpacity={0}
                stroke={strokeColor}
                strokeWidth={0.26}
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </Box>
        );
      })}
    </Stack>
  );
};

const DarknessHeroLogo = ({
  primaryWord,
  secondaryWord,
}: DarknessHeroLogoProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let scope: ReturnType<typeof createScope> | null = null;
    let frameId = 0;

    const startTimer = window.setTimeout(() => {
      frameId = window.requestAnimationFrame(() => {
        const primaryPaths =
          root.querySelectorAll<SVGPathElement>(".hero-word-primary");
        const secondaryPaths = root.querySelectorAll<SVGPathElement>(
          ".hero-word-secondary"
        );

        if (!primaryPaths.length && !secondaryPaths.length) return;

        scope = createScope({ root }).add(() => {
          const primaryDrawables = createDrawable(primaryPaths);
          const secondaryDrawables = createDrawable(secondaryPaths);

          root.style.opacity = "1";

          const timeline = createTimeline({
            defaults: {
              ease: "inOutQuart",
            },
          });

          timeline
            .add(
              primaryDrawables,
              {
                draw: ["0 0", "0 1"],
                duration: 1200,
                delay: stagger(65),
              },
              0
            )
            .add(
              secondaryDrawables,
              {
                draw: ["0 0", "0 1"],
                duration: 1200,
                delay: stagger(55),
              },
              0
            )
            .add(
              primaryPaths,
              {
                fillOpacity: [0, 1],
                strokeOpacity: [1, 0.15],
                duration: 650,
                delay: stagger(40),
                ease: "outQuad",
              },
              "-=550"
            )
            .add(
              secondaryPaths,
              {
                fillOpacity: [0, 0.96],
                strokeOpacity: [1, 0.2],
                duration: 650,
                delay: stagger(35),
                ease: "outQuad",
              },
              "<"
            );
        });
      });
    }, 180);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(frameId);
      scope?.revert();
    };
  }, [primaryWord, secondaryWord]);

  return (
    <Box ref={rootRef} sx={{ opacity: 0 }}>
      <Typography variant="h1" sx={visuallyHidden}>
        {primaryWord} {secondaryWord}
      </Typography>

      <Stack spacing={{ xs: 1.25, sm: 1.75, md: 2 }} sx={{ alignItems: "flex-start" }}>
        {renderWordRow(
          primaryWord,
          DARKNESS_LOGO_GLYPHS,
          "hero-word-primary",
          "#F5F5F7",
          { xs: 30, sm: 48, md: 68 },
          { xs: 0.2, sm: 0.2, md: 0.2 }
        )}
        {renderWordRow(
          secondaryWord,
          COLLECTION_LOGO_GLYPHS,
          "hero-word-secondary",
          "#FF868B",
          { xs: 30, sm: 48, md: 68 },
          { xs: 0, sm: 0, md: 0 }
        )}
      </Stack>
    </Box>
  );
};

export default DarknessHeroLogo;

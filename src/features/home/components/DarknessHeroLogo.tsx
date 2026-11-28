"use client";

import { useEffect, useRef } from "react";
import { createDrawable, createScope, createTimeline, stagger } from "animejs";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { visuallyHidden } from "@mui/utils";
import { HERO_LOGO_GLYPHS } from "../data/heroLogoGlyphs";

interface DarknessHeroLogoProps {
  primaryWord: string;
  secondaryWord: string;
}

const VIEWBOX_PADDING = 0.45;

const renderWordRow = (
  word: string,
  rowClassName: string,
  strokeColor: string,
  heightSx: { xs: number; sm: number; md: number },
  gapSx: { xs: number; sm: number; md: number }
) => {
  const letters = word.toUpperCase().split("");

  return (
    <Stack
      direction="row"
      aria-hidden="true"
      sx={{
        alignItems: "center",
        flexWrap: "nowrap",
        gap: gapSx,
      }}
    >
      {letters.map((char, index) => {
        const glyph = HERO_LOGO_GLYPHS[char];
        if (!glyph) return null;

        const vbWidth = glyph.width + VIEWBOX_PADDING * 2;
        const vbHeight = glyph.height + VIEWBOX_PADDING * 2;
        const aspectRatio = vbWidth / vbHeight;

        return (
          <Box
            key={`${rowClassName}-${char}-${index}`}
            sx={{
              height: heightSx,
              aspectRatio: `${aspectRatio}`,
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
              style={{ width: "100%", height: "100%", overflow: "visible" }}
            >
              <path
                className={rowClassName}
                d={glyph.path}
                fill="#F5F5F7"
                fillOpacity={0}
                stroke={strokeColor}
                strokeWidth={1.25}
                strokeLinecap="square"
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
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

    const primaryPaths = root.querySelectorAll<SVGPathElement>(".hero-word-primary");
    const secondaryPaths = root.querySelectorAll<SVGPathElement>(".hero-word-secondary");

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      [...primaryPaths, ...secondaryPaths].forEach((el) => {
        el.style.fillOpacity = "1";
        el.style.strokeOpacity = "0.35";
      });
      return;
    }

    const scope = createScope({ root }).add(() => {
      const primaryDrawables = createDrawable(primaryPaths);
      const secondaryDrawables = createDrawable(secondaryPaths);

      const timeline = createTimeline({
        defaults: {
          ease: "inOutQuart",
        },
      });

      timeline
        .add(primaryDrawables, {
          draw: ["0 0", "0 1"],
          duration: 1100,
          delay: stagger(75),
        })
        .add(
          secondaryDrawables,
          {
            draw: ["0 0", "0 1"],
            duration: 1050,
            delay: stagger(60),
          },
          "-=650"
        )
        .add(
          primaryPaths,
          {
            fillOpacity: [0, 1],
            strokeOpacity: [1, 0.3],
            duration: 650,
            delay: stagger(45),
            ease: "outQuad",
          },
          "-=550"
        )
        .add(
          secondaryPaths,
          {
            fillOpacity: [0, 0.94],
            strokeOpacity: [1, 0.4],
            duration: 650,
            delay: stagger(40),
            ease: "outQuad",
          },
          "-=450"
        );
    });

    return () => {
      scope.revert();
    };
  }, [primaryWord, secondaryWord]);

  return (
    <Box ref={rootRef}>
      <Typography variant="h1" sx={visuallyHidden}>
        {primaryWord} {secondaryWord}
      </Typography>

      <Stack spacing={{ xs: 1.5, sm: 2, md: 2.5 }} sx={{ alignItems: "flex-start" }}>
        {renderWordRow(
          primaryWord,
          "hero-word-primary",
          "#F5F5F7",
          { xs: 34, sm: 50, md: 68 },
          { xs: 1, sm: 1.5, md: 2 }
        )}
        {renderWordRow(
          secondaryWord,
          "hero-word-secondary",
          "#FF868B",
          { xs: 24, sm: 36, md: 48 },
          { xs: 1, sm: 1.5, md: 2 }
        )}
      </Stack>
    </Box>
  );
};

export default DarknessHeroLogo;

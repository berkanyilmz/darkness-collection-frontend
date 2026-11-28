"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { bodoni } from "@/utils/theme/Typography";
import { HERO_MOCK_DATA } from "../data/homeMockData";
import type { HeroData } from "../types/homeTypes";

interface HeroSectionProps {
  data?: HeroData;
}

const HeroSection = ({ data = HERO_MOCK_DATA }: HeroSectionProps) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Box
      component="section"
      aria-label="Darkness Collection Hero"
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        bgcolor: "background.default",
        backgroundImage:
          "radial-gradient(circle at 65% 40%, rgba(61, 15, 24, 0.4), #0A0A0A 72%)",
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minHeight: { xs: 620, md: "calc(100vh - 112px)" },
          display: "flex",
          alignItems: "flex-end",
          pt: { xs: 14, md: 18 },
          pb: { xs: 9, md: 12 },
        }}
      >
        {/* Background Editorial Image */}
        {!imageError && (
          <Box
            component="img"
            src={data.imageUrl}
            alt={data.imageAlt}
            onError={() => setImageError(true)}
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              filter: "brightness(0.95) contrast(1.05)",
            }}
          />
        )}

        {/* Vertical & Horizontal Scrim Overlays */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, #0A0A0A 0%, rgba(10, 10, 10, 0.5) 50%, rgba(10, 10, 10, 0.3) 100%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.4) 55%, transparent 100%)",
          }}
        />

        {/* Hero Content */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: 1440,
            mx: "auto",
            px: { xs: 2.5, md: 8 },
          }}
        >
          <Stack spacing={2.5} sx={{ alignItems: "flex-start" }}>
            {/* Season Badge */}
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: "center",
                bgcolor: "rgba(23, 23, 23, 0.8)",
                backdropFilter: "blur(10px)",
                px: 1.5,
                py: 0.5,
                border: "1px solid #3D151D",
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50% !important",
                  bgcolor: "primary.main",
                  boxShadow: "0 0 6px #7A1825",
                }}
              />
              <Typography
                variant="overline"
                sx={{ color: "#E5D0D3", letterSpacing: "0.28em" }}
              >
                {data.badge}
              </Typography>
            </Stack>

            {/* Editorial Headline & Subtitle */}
            <Stack spacing={1.5} sx={{ maxWidth: 680 }}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: bodoni.style.fontFamily,
                  fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.875rem" },
                  fontWeight: 500,
                  lineHeight: 0.96,
                  letterSpacing: "-0.02em",
                  textTransform: "uppercase",
                  color: "text.primary",
                }}
              >
                {data.titlePrimary}
                <Box
                  component="span"
                  sx={{
                    display: "block",
                    fontStyle: "italic",
                    fontWeight: 400,
                  }}
                >
                  {data.titleAccent}
                </Box>
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: "1rem", md: "1.125rem" },
                  fontWeight: 300,
                  lineHeight: 1.65,
                  letterSpacing: "0.02em",
                  color: "#D4CFCB",
                  maxWidth: 520,
                  pt: 0.5,
                }}
              >
                {data.description}
              </Typography>
            </Stack>

            {/* CTA Buttons */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ pt: 1.5, width: { xs: "100%", sm: "auto" } }}
            >
              <Button
                variant="contained"
                size="large"
                href={data.primaryCta.href}
                sx={{ px: 4 }}
              >
                {data.primaryCta.label}
              </Button>

              <Button
                variant="outlined"
                size="large"
                href={data.secondaryCta.href}
                sx={{
                  px: 4,
                  bgcolor: "rgba(20, 20, 21, 0.8)",
                  backdropFilter: "blur(8px)",
                  color: "text.primary",
                  borderColor: "#2A1A1E",
                  "&:hover": {
                    bgcolor: "#201C1E",
                    borderColor: "primary.main",
                  },
                }}
              >
                {data.secondaryCta.label}
              </Button>
            </Stack>
          </Stack>
        </Box>

        {/* Scroll Down Cue */}
        <Stack
          direction="row"
          spacing={1}
          sx={{
            position: "absolute",
            bottom: 24,
            right: { xs: 20, md: 64 },
            zIndex: 1,
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: "text.secondary", letterSpacing: "0.25em" }}
          >
            {data.scrollLabel}
          </Typography>
          <ArrowDownwardIcon sx={{ fontSize: 14, color: "error.main" }} />
        </Stack>
      </Box>
    </Box>
  );
};

export default HeroSection;

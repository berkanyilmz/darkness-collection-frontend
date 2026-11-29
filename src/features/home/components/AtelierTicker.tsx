"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { bodoni } from "@/utils/theme/Typography";
import { ATELIER_TICKER_MOCK_DATA } from "../data/homeMockData";
import type { AtelierTickerItem } from "../types/homeTypes";

interface AtelierTickerProps {
  items?: AtelierTickerItem[];
  id?: string;
}

const AtelierTicker = ({
  items = ATELIER_TICKER_MOCK_DATA,
  id,
}: AtelierTickerProps) => {
  return (
    <Box
      component="section"
      id={id}
      aria-label="Darkness Collection Atölye Değerleri"
      sx={{
        width: "100%",
        bgcolor: "background.paper",
        borderTop: "1px solid #2A1A1E",
        borderBottom: "1px solid #2A1A1E",
        py: { xs: 3, md: 3.5 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1440,
          mx: "auto",
          px: { xs: 2.5, md: 8 },
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(5, 1fr)",
          },
          gap: { xs: 2.5, md: 3 },
          textAlign: "center",
        }}
      >
        {items.map((item, index) => {
          const isLastOddMobile =
            items.length % 2 === 1 && index === items.length - 1;

          return (
            <Stack
              key={item.title}
              spacing={0.5}
              sx={{
                alignItems: "center",
                justifyContent: "center",
                gridColumn: isLastOddMobile
                  ? { xs: "span 2", md: "span 1" }
                  : undefined,
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontFamily: bodoni.style.fontFamily,
                  fontSize: { xs: "1rem", sm: "1.125rem", lg: "1.15rem", xl: "1.3rem" },
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                  lineHeight: 1.3,
                  whiteSpace: "nowrap",
                  color: item.accent ? "error.main" : "text.primary",
                }}
              >
                {item.title}
              </Typography>
              <Typography
                variant="overline"
                sx={{
                  fontSize: "0.5625rem",
                  letterSpacing: "0.2em",
                  color: "text.secondary",
                }}
              >
                {item.subtitle}
              </Typography>
            </Stack>
          );
        })}
      </Box>
    </Box>
  );
};

export default AtelierTicker;

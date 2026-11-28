"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Drawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import MuiLink from "@mui/material/Link";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { RootState } from "@/store/store";
import { bodoni } from "@/utils/theme/Typography";
import { STOREFRONT_NAV_ITEMS } from "./navItems";

const Header = () => {
    const pathname = usePathname();
    const isAuthenticated = useSelector(
        (state: RootState) => state.auth.isAuthenticated
    );

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActiveRoute = (href: string) => {
        if (href === "/") {
            return pathname === "/";
        }
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const accountHref = isAuthenticated ? "/dashboard" : "/auth/login";

    return (
        <>
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: "rgba(10, 10, 10, 0.92)",
                    backdropFilter: "blur(12px)",
                    borderBottom: "1px solid #2A1A1E",
                }}
            >
                <Toolbar
                    disableGutters
                    sx={{
                        width: "100%",
                        maxWidth: 1440,
                        mx: "auto",
                        minHeight: { xs: 68, md: 80 },
                        px: { xs: 2.5, md: 8 },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    {/* Left: Mobile Menu Trigger + Brand */}
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <IconButton
                            aria-label="Menüyü aç"
                            onClick={() => setMobileMenuOpen(true)}
                            sx={{ display: { xs: "inline-flex", lg: "none" } }}
                        >
                            <MenuIcon fontSize="small" />
                        </IconButton>

                        <MuiLink
                            href="/"
                            underline="none"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                "&:hover .brand-dot": { transform: "scale(1.2)" },
                                "&:hover .brand-name": { color: "error.main" },
                            }}
                        >
                            <Box
                                className="brand-dot"
                                sx={{
                                    width: 10,
                                    height: 10,
                                    borderRadius: "50% !important",
                                    bgcolor: "primary.main",
                                    boxShadow: "0 0 10px #641C2A",
                                    transition: "transform 0.25s ease",
                                }}
                            />
                            <Typography
                                className="brand-name"
                                component="span"
                                sx={{
                                    fontFamily: bodoni.style.fontFamily,
                                    fontSize: { xs: "1.125rem", sm: "1.375rem" },
                                    fontWeight: 500,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.2em",
                                    color: "text.primary",
                                    transition: "color 0.25s ease",
                                }}
                            >
                                DARKNESS
                            </Typography>
                        </MuiLink>
                    </Stack>

                    {/* Center: Desktop Navigation */}
                    <Stack
                        component="nav"
                        aria-label="Ana menü"
                        direction="row"
                        spacing={2.5}
                        sx={{
                            display: { xs: "none", lg: "flex" },
                            alignItems: "center",
                        }}
                    >
                        {STOREFRONT_NAV_ITEMS.map((item, index) => {
                            const active = isActiveRoute(item.href);
                            return (
                                <React.Fragment key={item.href}>
                                    <MuiLink
                                        href={item.href}
                                        underline="none"
                                        aria-current={active ? "page" : undefined}
                                        sx={{
                                            fontSize: "0.6875rem",
                                            fontWeight: active ? 600 : 500,
                                            textTransform: "uppercase",
                                            letterSpacing: "0.22em",
                                            color: active ? "text.primary" : "text.secondary",
                                            borderBottom: "1px solid",
                                            borderColor: active ? "primary.main" : "transparent",
                                            pb: 0.5,
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                color: "text.primary",
                                                borderColor: "primary.main",
                                            },
                                        }}
                                    >
                                        {item.label}
                                    </MuiLink>

                                    {index < STOREFRONT_NAV_ITEMS.length - 1 && (
                                        <Typography
                                            component="span"
                                            sx={{
                                                color: "#3A2228",
                                                fontWeight: 300,
                                                userSelect: "none",
                                            }}
                                        >
                                            /
                                        </Typography>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </Stack>

                    {/* Right: Action Icons */}
                    <Stack direction="row" spacing={{ xs: 0.5, sm: 1 }} sx={{ alignItems: "center" }}>
                        <IconButton aria-label="Arama" title="Arama">
                            <SearchOutlinedIcon sx={{ fontSize: 20 }} />
                        </IconButton>

                        <IconButton
                            aria-label="Hesabım"
                            title="Hesabım"
                            href={accountHref}
                        >
                            <PersonOutlineIcon sx={{ fontSize: 20 }} />
                        </IconButton>

                        <IconButton aria-label="Favorilerim" title="Favorilerim">
                            <FavoriteBorderIcon sx={{ fontSize: 20 }} />
                        </IconButton>

                        <IconButton aria-label="Sepet" title="Sepet">
                            <Badge
                                badgeContent={0}
                                showZero
                                color="primary"
                                sx={{
                                    "& .MuiBadge-badge": {
                                        minWidth: 15,
                                        height: 15,
                                        fontSize: "0.5625rem",
                                        fontWeight: 600,
                                        boxShadow: "0 0 8px rgba(122, 24, 37, 0.8)",
                                    },
                                }}
                            >
                                <ShoppingBagOutlinedIcon sx={{ fontSize: 20 }} />
                            </Badge>
                        </IconButton>
                    </Stack>
                </Toolbar>
            </AppBar>

            {/* Mobile Navigation Drawer */}
            <Drawer
                anchor="left"
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                slotProps={{
                    paper: {
                        sx: {
                            width: 300,
                            bgcolor: "background.default",
                            borderRight: "1px solid",
                            borderColor: "divider",
                            p: 3,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                        },
                    },
                }}
            >
                <Box>
                    <Stack
                        direction="row"
                        sx={{ alignItems: "center", justifyContent: "space-between", mb: 2.5 }}
                    >
                        <Typography
                            sx={{
                                fontFamily: bodoni.style.fontFamily,
                                fontSize: "1.125rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.2em",
                                color: "text.primary",
                            }}
                        >
                            DARKNESS
                        </Typography>
                        <IconButton
                            aria-label="Menüyü kapat"
                            size="small"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <CloseIcon fontSize="small" />
                        </IconButton>
                    </Stack>

                    <Divider sx={{ mb: 3 }} />

                    <Stack component="nav" aria-label="Mobil menü" spacing={2}>
                        {STOREFRONT_NAV_ITEMS.map((item) => {
                            const active = isActiveRoute(item.href);
                            return (
                                <MuiLink
                                    key={item.href}
                                    href={item.href}
                                    underline="none"
                                    onClick={() => setMobileMenuOpen(false)}
                                    aria-current={active ? "page" : undefined}
                                    sx={{
                                        fontSize: "0.75rem",
                                        fontWeight: active ? 600 : 500,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.22em",
                                        color: active ? "text.primary" : "text.secondary",
                                        pl: 1.5,
                                        borderLeft: "2px solid",
                                        borderColor: active ? "primary.main" : "transparent",
                                        py: 0.5,
                                        transition: "all 0.2s ease",
                                        "&:hover": {
                                            color: "text.primary",
                                            borderColor: "primary.main",
                                        },
                                    }}
                                >
                                    {item.label}
                                </MuiLink>
                            );
                        })}
                    </Stack>
                </Box>

                <Box>
                    <Divider sx={{ mb: 2 }} />
                    <MuiLink
                        href={accountHref}
                        underline="none"
                        onClick={() => setMobileMenuOpen(false)}
                        sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 1,
                            fontSize: "0.6875rem",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.2em",
                            color: "text.secondary",
                            "&:hover": { color: "text.primary" },
                        }}
                    >
                        <PersonOutlineIcon sx={{ fontSize: 18 }} />
                        {isAuthenticated ? "HESABIM" : "GİRİŞ YAP / KAYIT OL"}
                    </MuiLink>
                </Box>
            </Drawer>
        </>
    );
};

export default Header;

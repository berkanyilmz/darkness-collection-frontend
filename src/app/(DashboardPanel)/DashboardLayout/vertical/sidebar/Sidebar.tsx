"use client";

import React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import MuiLink from "@mui/material/Link";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { useDispatch, useSelector } from "@/store/useTypedHooks";
import type { AppState } from "@/store/rootReducer";
import {
    hoverSidebar,
    setMobileSidebar,
} from "@/features/customizer/CustomizerSlice";
import { bodoni } from "@/utils/theme/Typography";
import SidebarItems from "./SideBarItems";

const Sidebar = () => {
    const theme = useTheme();
    const lgUp = useMediaQuery(theme.breakpoints.up("lg"));
    const customizer = useSelector((state: AppState) => state.customizer);
    const dispatch = useDispatch();

    const isMini = Boolean(lgUp && customizer.isCollapse && !customizer.isSidebarHover);
    const drawerWidth = isMini ? customizer.MiniSidebarWidth : customizer.SidebarWidth;

    const sidebarContent = (
        <Box
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.paper",
                color: "text.primary",
            }}
        >
            {/* Brand Header */}
            <Box
                sx={{
                    height: customizer.TopbarHeight,
                    px: isMini ? 1.5 : 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: isMini ? "center" : "flex-start",
                    flexShrink: 0,
                }}
            >
                <MuiLink
                    href="/dashboard"
                    underline="none"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        "&:hover .sidebar-brand": { color: "error.main" },
                    }}
                >
                    <Box
                        sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50% !important",
                            bgcolor: "primary.main",
                            boxShadow: "0 0 10px #641C2A",
                            flexShrink: 0,
                        }}
                    />
                    {!isMini && (
                        <Typography
                            className="sidebar-brand"
                            component="span"
                            sx={{
                                fontFamily: bodoni.style.fontFamily,
                                fontSize: "1.125rem",
                                fontWeight: 500,
                                textTransform: "uppercase",
                                letterSpacing: "0.2em",
                                color: "text.primary",
                                transition: "color 0.2s ease",
                            }}
                        >
                            DARKNESS
                        </Typography>
                    )}
                </MuiLink>
            </Box>

            <Divider />

            {/* Scrollable Navigation */}
            <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
                <SidebarItems />
            </Box>

            {/* Bottom Storefront Link */}
            <Divider />
            <Box sx={{ p: isMini ? 1.5 : 2 }}>
                <MuiLink
                    href="/"
                    underline="none"
                    onClick={() => !lgUp && dispatch(setMobileSidebar(false))}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: isMini ? "center" : "flex-start",
                        gap: 1.25,
                        px: isMini ? 0 : 1.5,
                        py: 1,
                        border: "1px solid",
                        borderColor: "divider",
                        color: "text.secondary",
                        transition: "all 0.2s ease",
                        "&:hover": {
                            borderColor: "primary.main",
                            color: "text.primary",
                            bgcolor: "action.hover",
                        },
                    }}
                >
                    <StorefrontOutlinedIcon sx={{ fontSize: 18 }} />
                    {!isMini && (
                        <Typography
                            component="span"
                            sx={{
                                fontSize: "0.6875rem",
                                fontWeight: 600,
                                textTransform: "uppercase",
                                letterSpacing: "0.18em",
                            }}
                        >
                            Mağazaya Dön
                        </Typography>
                    )}
                </MuiLink>
            </Box>
        </Box>
    );

    if (lgUp) {
        return (
            <Box
                component="aside"
                sx={{
                    width: customizer.isCollapse
                        ? customizer.MiniSidebarWidth
                        : customizer.SidebarWidth,
                    flexShrink: 0,
                    transition: theme.transitions.create("width", {
                        duration: theme.transitions.duration.shortest,
                    }),
                }}
            >
                <Drawer
                    anchor="left"
                    open
                    variant="permanent"
                    onMouseEnter={() => customizer.isCollapse && dispatch(hoverSidebar(true))}
                    onMouseLeave={() => customizer.isCollapse && dispatch(hoverSidebar(false))}
                    slotProps={{
                        paper: {
                            sx: {
                                width: drawerWidth,
                                boxSizing: "border-box",
                                bgcolor: "background.paper",
                                borderRight: "1px solid",
                                borderColor: "divider",
                                borderRadius: 0,
                                transition: theme.transitions.create("width", {
                                    duration: theme.transitions.duration.shortest,
                                }),
                                overflowX: "hidden",
                            },
                        },
                    }}
                >
                    {sidebarContent}
                </Drawer>
            </Box>
        );
    }

    return (
        <Drawer
            anchor="left"
            open={customizer.isMobileSidebar}
            onClose={() => dispatch(setMobileSidebar(false))}
            variant="temporary"
            slotProps={{
                paper: {
                    sx: {
                        width: customizer.SidebarWidth,
                        bgcolor: "background.paper",
                        borderRight: "1px solid",
                        borderColor: "divider",
                        borderRadius: 0,
                    },
                },
            }}
        >
            <Stack sx={{ height: "100%" }}>{sidebarContent}</Stack>
        </Drawer>
    );
};

export default Sidebar;

"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { useDispatch, useSelector } from "@/store/useTypedHooks";
import type { AppState } from "@/store/rootReducer";
import {
    toggleMobileSidebar,
    toggleSidebar,
} from "@/features/customizer/CustomizerSlice";
import { useLogoutMutation } from "@/features/auth/auth";
import { logOut } from "@/features/auth/slices/authSlices";
import { usePermission } from "@/hooks/usePermission";
import { useSnackbar } from "@/context/SnackbarContext";

const DashboardHeader = () => {
    const theme = useTheme();
    const router = useRouter();
    const dispatch = useDispatch();
    const lgUp = useMediaQuery(theme.breakpoints.up("lg"));
    const customizer = useSelector((state: AppState) => state.customizer);
    const { user, role } = usePermission();
    const { showSnackbar } = useSnackbar();
    const [logoutMutation, { isLoading: isLoggingOut }] = useLogoutMutation();

    const handleToggleMenu = () => {
        if (lgUp) {
            dispatch(toggleSidebar());
        } else {
            dispatch(toggleMobileSidebar());
        }
    };

    const handleLogout = async () => {
        try {
            await logoutMutation().unwrap();
        } catch {
            // Sunucu oturumu zaten sonlanmış olsa bile istemci oturumu temizlenir
        } finally {
            dispatch(logOut());
            showSnackbar("Oturumunuz kapatıldı.", "info");
            router.replace("/auth/login");
        }
    };

    const fullName = user
        ? `${user.userFirstName} ${user.userLastName}`.trim()
        : "";

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                bgcolor: "rgba(10, 10, 10, 0.92)",
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid",
                borderColor: "divider",
                color: "text.primary",
            }}
        >
            <Toolbar
                sx={{
                    minHeight: `${customizer.TopbarHeight}px !important`,
                    px: { xs: 2, md: 3 },
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                }}
            >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <IconButton
                        aria-label="Menüyü aç veya daralt"
                        onClick={handleToggleMenu}
                    >
                        {lgUp && !customizer.isCollapse ? (
                            <MenuOpenIcon fontSize="small" />
                        ) : (
                            <MenuIcon fontSize="small" />
                        )}
                    </IconButton>

                    <Typography
                        variant="overline"
                        sx={{
                            color: "text.secondary",
                            display: { xs: "none", sm: "block" },
                        }}
                    >
                        ATELIER YÖNETİM PANELİ
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    {fullName && (
                        <Typography
                            variant="body2"
                            sx={{
                                color: "text.primary",
                                fontWeight: 500,
                                display: { xs: "none", sm: "block" },
                            }}
                        >
                            {fullName}
                        </Typography>
                    )}

                    {role && (
                        <Chip
                            label={role.toUpperCase()}
                            size="small"
                            variant="outlined"
                            color="secondary"
                            sx={{
                                borderRadius: 0,
                                height: 22,
                                fontSize: "0.625rem",
                                letterSpacing: "0.14em",
                            }}
                        />
                    )}

                    <Tooltip title="Çıkış Yap">
                        <span>
                            <IconButton
                                aria-label="Çıkış Yap"
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                            >
                                <LogoutOutlinedIcon fontSize="small" />
                            </IconButton>
                        </span>
                    </Tooltip>
                </Stack>
            </Toolbar>
        </AppBar>
    );
};

export default DashboardHeader;

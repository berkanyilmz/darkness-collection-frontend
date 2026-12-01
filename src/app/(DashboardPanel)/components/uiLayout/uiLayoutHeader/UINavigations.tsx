"use client";
import React from "react";
import Button, { ButtonProps } from "@mui/material/Button";

import { styled } from "@mui/material/styles";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { useSnackbar } from "@/context/SnackbarContext";
import { v4 as uuidv4 } from "uuid";
import { IconHomeFilled } from "@tabler/icons-react";
import List from "@mui/material/List";
import { toggleMobileSidebar } from "@/features/customizer/CustomizerSlice";
import { useDispatch, useSelector } from "@/store/hooks";

import useMediaQuery from "@mui/material/useMediaQuery";
import { AppState } from "@/store/rootReducer";
import { OverridableStringUnion } from "@mui/types";
import { ChipPropsColorOverrides, ChipPropsVariantOverrides } from "@mui/material/Chip";
import NavItemHorizontal from "@/app/(DashboardPanel)/DashboardLayout/horizontal/navbar/NavItem/NavItemHorizontal";
import NavCollapseNavbar from "@/app/(DashboardPanel)/DashboardLayout/horizontal/navbar/NavCollapse/NavCollapseNavbar";

export interface NavItemsType {
    id?: string;
    navlabel?: boolean;
    subheader?: string;
    title?: string;
    // icon?: React.ReactNode;
    icon?: React.ElementType;
    href?: string;
    children?: NavItemsType[];
    chip?: string;
    chipColor?: OverridableStringUnion<
        "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning",
        ChipPropsColorOverrides
    >;
    variant?: OverridableStringUnion<
        "filled" | "outlined",
        ChipPropsVariantOverrides
    >;
    external?: boolean;
}

export const staticLinks: NavItemsType[] = [
    {
        id: uuidv4(),
        title: "Anasayfa",
        icon: IconHomeFilled,
        href: "/",
        chip: "New",
        chipColor: "secondary",
    },
    {
        id: uuidv4(),
        title: "Hakkımızda",
        href: "/homepage/about",
    },

];

interface StyledButtonProps extends ButtonProps {
    level?: number;
}

// styled tanımı
const StyledButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== "level",
})<StyledButtonProps>(({ theme, level = 0 }) => ({
    justifyContent: "flex-start",
    paddingLeft: `${level * 16}px`,
    textTransform: "none",
    fontWeight: level === 0 ? 600 : 400,
    fontSize: "14px",
    backgroundColor: level > 0 ? "#fff" : "transparent",
    color: theme.palette.text.primary,
    whiteSpace: "nowrap",
    "&:hover": {
        backgroundColor: theme.palette.action.hover,
    },
    "&.active": {
        backgroundColor: "rgba(93, 135, 255, 0.15)",
        fontWeight: 600,
    },
}));

const UINavigations = () => {
    const router = usePathname();
    const [dynamicLinks, setDynamicLinks] = useState<NavItemsType[]>([]);

    const pathname = usePathname();
    const pathDirect = pathname;
    const pathWithoutLastPart = pathname.slice(0, pathname.lastIndexOf('/'));
    const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
    const customizer = useSelector((state: AppState) => state.customizer);
    const hideMenu: any = lgUp ? customizer.isCollapse && !customizer.isSidebarHover : '';

    const dispatch = useDispatch();

    const { showSnackbar } = useSnackbar();

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    const allLinks = [...staticLinks, ...dynamicLinks];
    return (
        <Box sx={{ display: "flex", }}>
            <List sx={{ pt: 0, display: "flex", flexDirection: "row", gap: 2 }} className="uiNavigation">
                {allLinks.map((navItem, index) => {
                    if (navItem.children) {
                        return (
                            <NavCollapseNavbar
                                key={navItem.id ?? `collapse-${index}`}
                                menu={navItem}
                                pathDirect={pathDirect}
                                hideMenu={hideMenu}
                                pathWithoutLastPart={pathWithoutLastPart}
                                level={1}
                                onClick={() => dispatch(toggleMobileSidebar())}
                            />
                        );
                    } else {
                        return (
                            <NavItemHorizontal
                                key={navItem.id ?? `item-${index}`}
                                item={navItem}
                                pathDirect={pathDirect}
                                hideMenu={hideMenu}
                                onClick={() => dispatch(toggleMobileSidebar())}
                            />
                        );
                    }
                })}
            </List>
        </Box>
    );
};

export default UINavigations;
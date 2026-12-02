"use client";

import React, { useMemo } from "react";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { useDispatch, useSelector } from "@/store/useTypedHooks";
import type { AppState } from "@/store/rootReducer";
import { toggleMobileSidebar } from "@/features/customizer/CustomizerSlice";
import { usePermission } from "@/hooks/usePermission";
import { resolveMenuIcon } from "@/utils/menu/resolveMenuIcon";
import defaultDashboardMenuItems from "./MenuItem";
import NavItem from "./NavItem";
import NavCollapse from "./NavCollapse";
import NavGroup from "./NavGroup/NavGroup";
import type { MenuItemType } from "../../types/MenuItemsType";
import type { NavGroupType } from "../../types/NavGroupType";

const hasValidChildren = (item: NavGroupType): boolean => {
    return (
        Array.isArray(item.children) &&
        item.children.length > 0 &&
        item.children.some(
            (child) =>
                (typeof child.title === "string" && child.title.trim() !== "") ||
                (typeof child.href === "string" && child.href.trim() !== "") ||
                (Array.isArray(child.children) && child.children.length > 0)
        )
    );
};

const SidebarItems = () => {
    const pathname = usePathname();
    const theme = useTheme();
    const pathWithoutLastPart = pathname.slice(0, pathname.lastIndexOf("/"));
    const customizer = useSelector((state: AppState) => state.customizer);
    const mdUp = useMediaQuery(theme.breakpoints.up("md"));
    const hideMenu = Boolean(mdUp && customizer.isCollapse && !customizer.isSidebarHover);
    const dispatch = useDispatch();

    const { allowedMenus } = usePermission();

    const menuItems = useMemo<MenuItemType[]>(() => {
        const dynamicMenus: MenuItemType[] = [...allowedMenus]
            .filter((menu) => menu.active !== false)
            .sort((a, b) => a.sortOrder - b.sortOrder)
            .map((menu) => ({
                id: String(menu.id),
                MenuID: menu.id,
                title: menu.title,
                href: menu.path,
                icon: resolveMenuIcon(menu.icon),
            }));

        const hasDashboardLink = dynamicMenus.some((item) => item.href === "/dashboard");
        const baseItems = hasDashboardLink ? [] : defaultDashboardMenuItems;
        const combined = [...baseItems, ...dynamicMenus];

        return [
            {
                id: "panel-group",
                navlabel: true,
                subheader: "YÖNETİM PANELİ",
            },
            ...combined,
        ];
    }, [allowedMenus]);

    const handleItemClick = () => {
        dispatch(toggleMobileSidebar());
    };

    return (
        <Box sx={{ px: hideMenu ? 1.5 : 2, py: 1 }}>
            <List sx={{ pt: 0 }}>
                {menuItems.map((item, index) => {
                    const key = item.id ?? item.MenuID ?? item.title ?? index;

                    if (item.subheader) {
                        return (
                            <NavGroup
                                item={item}
                                hideMenu={hideMenu}
                                key={`subheader-${key}`}
                            />
                        );
                    }

                    if (hasValidChildren(item)) {
                        return (
                            <NavCollapse
                                menu={item}
                                pathDirect={pathname}
                                hideMenu={hideMenu}
                                pathWithoutLastPart={pathWithoutLastPart}
                                level={1}
                                key={`collapse-${key}`}
                                onClick={handleItemClick}
                            />
                        );
                    }

                    return (
                        <NavItem
                            item={item}
                            key={`item-${key}`}
                            pathDirect={pathname}
                            hideMenu={hideMenu}
                            onClick={handleItemClick}
                        />
                    );
                })}
            </List>
        </Box>
    );
};

export default SidebarItems;

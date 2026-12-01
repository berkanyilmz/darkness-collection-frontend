import React from 'react';
import { useTheme } from '@mui/material/styles';
import { usePathname } from "next/navigation";
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { styled } from '@mui/material/styles';
import { useSelector } from '@/store/useTypedHooks';
import { AppState } from '@/store/rootReducer';
import { NavGroupType } from '../../../types/NavGroupType';
import ListItem from '@mui/material/ListItem';
import NavItemHorizontal from '../NavItem/NavItemHorizontal';
import { IconChevronDown, IconChevronRight } from "@tabler/icons-react";
import { alpha } from '@mui/material/styles';

interface NavCollapseProps {
    menu: NavGroupType;
    level: number;
    pathWithoutLastPart: string;
    pathDirect: string;
    hideMenu: boolean;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

interface ListSubMenuProps {
    level?: number;
    component?: React.ElementType;
}

const NavCollapseNavbar = ({ menu, level, pathWithoutLastPart, pathDirect, hideMenu }: NavCollapseProps) => {
    const theme = useTheme();
    const pathname = usePathname();
    const customizer = useSelector((state: AppState) => state.customizer);


    if (!menu.children || menu.children.length === 0) {
        return null;
    }
    const isActive = pathname.includes(menu.href ?? "");
    const ListItemStyled = styled(ListItemButton)(() => {
        const isActive = pathname.includes(menu.href ?? "");
        return {
            position: "relative",
            width: "auto",
            padding: "2px 5px",
            flexGrow: "unset",
            gap: "10px",
            borderRadius: `${customizer.borderRadius}px`,
            whiteSpace: "nowrap",
            color: isActive ? theme.palette.primary.main : theme.palette.primary.main,
            backgroundColor: isActive ? theme.palette.primary.light : "inherit",
            "&:hover": {
                backgroundColor: theme.palette.primary.light,
                color: theme.palette.primary.main,
            },
            "&:hover > ul": {
                display: "block",
            },

        };
    });

    const ListSubMenu = styled("ul")<{ level?: number }>(({ theme, level = 1 }) => ({
        display: "none",
        position: "absolute",
        top: level === 1 ? "100%" : 0,

        ...(level === 1
            ? {
                right: 0,
                left: "auto",
            }
            : {
                left: "97%",
                top: "6px",
            }),

        width: "max-content",
        padding: "2px 0",
        margin: 0,
        listStyle: "none",
        backgroundColor: theme.palette.primary.light,
        border: `1px solid ${theme.palette.primary.dark}`,
        borderRadius: 15,
        boxShadow: theme.shadows[8],
        zIndex: 1200,

        "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "-4px",
            width: "4px",
            height: "100%",
        },

        [`li:hover > &`]: {
            display: "block",
        },

        "& li": {
            position: "relative",
            padding: "6px 10px",
        },

        "& li:not(:last-child)::after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: "14.5%",
            width: "75%",
            height: "1px",
            backgroundColor: theme.palette.grey[400],
        },

    }));

    const hasValidChildren =
        Array.isArray(menu.children) &&
        menu.children.some(child =>
            child &&
            (
                (!!child.title || !!child.href) ||
                (Array.isArray(child.children) && child.children.length > 0)
            )
        );

    const IconComponent = menu.icon as React.ElementType | undefined;

    return (
        <React.Fragment key={menu.id}>
            <ListItem component="li" disablePadding sx={{ position: "relative" }}>
                <ListItemStyled>

                    <ListItemIcon sx={{ minWidth: "auto", pr: 1 }}>
                        {IconComponent && (
                            <IconComponent
                                stroke={1.5}
                                size={level > 1 ? "1rem" : "1.1rem"}
                                color={theme.palette.primary.main}
                            />
                        )}
                    </ListItemIcon>
                    <ListItemText
                        primary={menu.title}
                        slotProps={{
                            primary: {
                                variant: "subtitle2",
                                sx: {
                                    fontSize: "inherit",
                                    fontWeight: 600,
                                    color: isActive
                                        ? alpha(theme.palette.common.black, 0.55)
                                        : level === 1
                                            ? theme.palette.primary.main
                                            // : alpha(theme.palette.common.black, 0.55),
                                            // : theme.palette.info.main,
                                            // : theme.palette.grey["A700"],
                                            : theme.palette.primary.main,
                                    "&:hover": {
                                        color: theme.palette.primary.main,
                                    },
                                },
                            },
                        }}
                    />

                    {hasValidChildren && (
                        level === 1 ? (
                            <IconChevronDown size="1rem" />
                        ) : (
                            <IconChevronRight size="1rem" />
                        )
                    )}
                </ListItemStyled>

                {hasValidChildren && (
                    <ListSubMenu level={level}>
                        {menu.children.map((item, index) =>
                            item.children?.length ? (
                                <NavCollapseNavbar
                                    key={item.id || index}
                                    menu={item}
                                    level={level + 1}
                                    pathWithoutLastPart={pathWithoutLastPart}
                                    pathDirect={pathDirect}
                                    hideMenu={hideMenu}
                                />
                            ) : (
                                <NavItemHorizontal
                                    key={item.id || index}
                                    item={item}
                                    level={level + 1}
                                    pathDirect={pathDirect}
                                    hideMenu={hideMenu}
                                    onClick={() => { }}
                                />
                            )
                        )}
                    </ListSubMenu>
                )}
            </ListItem>
        </React.Fragment>
    );

};

export default NavCollapseNavbar;
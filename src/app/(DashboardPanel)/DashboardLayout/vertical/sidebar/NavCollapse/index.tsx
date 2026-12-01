"use client";

import React, { useState } from "react";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { styled } from "@mui/material/styles";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useTranslation } from "react-i18next";
import NavItem from "../NavItem";
import type { NavGroupType } from "../../../types/NavGroupType";

interface NavCollapseProps {
    menu: NavGroupType;
    level: number;
    pathWithoutLastPart: string;
    pathDirect: string;
    hideMenu: boolean;
    onClick: (event: React.MouseEvent<HTMLElement>) => void;
}

interface StyledCollapseButtonProps {
    level?: number;
    hideMenu?: boolean;
}

const CollapseButtonStyled = styled(ListItemButton, {
    shouldForwardProp: (prop) => prop !== "level" && prop !== "hideMenu",
})<StyledCollapseButtonProps>(({ theme, level = 1, hideMenu }) => ({
    whiteSpace: "nowrap",
    marginBottom: "4px",
    padding: "10px 12px",
    borderRadius: theme.shape.borderRadius,
    borderLeft: "2px solid transparent",
    color: theme.palette.text.secondary,
    justifyContent: hideMenu ? "center" : "flex-start",
    paddingLeft: hideMenu ? "12px" : level > 1 ? `${level * 14}px` : "12px",
    transition: "all 0.2s ease",
    "&:hover": {
        backgroundColor: theme.palette.action.hover,
        color: theme.palette.text.primary,
        borderLeftColor: theme.palette.secondary.main,
    },
    "&.Mui-selected": {
        color: theme.palette.primary.contrastText,
        backgroundColor: "rgba(122, 24, 37, 0.2)",
        borderLeftColor: theme.palette.primary.main,
    },
}));

const NavCollapse = ({
    menu,
    level,
    pathWithoutLastPart,
    pathDirect,
    hideMenu,
    onClick,
}: NavCollapseProps) => {
    const { t } = useTranslation();
    const isChildActive = Boolean(
        menu.children?.some(
            (child) =>
                child.href &&
                (pathDirect === child.href || pathDirect.startsWith(`${child.href}/`))
        )
    );
    const [open, setOpen] = useState(isChildActive);
    const Icon = menu.icon;

    return (
        <>
            <ListItem disablePadding>
                <CollapseButtonStyled
                    onClick={() => setOpen((prev) => !prev)}
                    selected={isChildActive}
                    level={level}
                    hideMenu={hideMenu}
                >
                    {Icon && (
                        <ListItemIcon
                            sx={{
                                minWidth: hideMenu ? "auto" : 34,
                                color: "inherit",
                                justifyContent: "center",
                            }}
                        >
                            <Icon sx={{ fontSize: level > 1 ? 18 : 20 }} />
                        </ListItemIcon>
                    )}

                    {!hideMenu && (
                        <>
                            <ListItemText
                                primary={menu.title ? t(menu.title) : ""}
                                slotProps={{
                                    primary: {
                                        sx: {
                                            fontSize: "0.75rem",
                                            fontWeight: isChildActive ? 600 : 500,
                                            letterSpacing: "0.08em",
                                            textTransform: "uppercase",
                                        },
                                    },
                                }}
                            />
                            {open ? (
                                <ExpandMoreIcon sx={{ fontSize: 18 }} />
                            ) : (
                                <ChevronRightIcon sx={{ fontSize: 18 }} />
                            )}
                        </>
                    )}
                </CollapseButtonStyled>
            </ListItem>

            <Collapse in={open && !hideMenu} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {menu.children?.map((child, index) => {
                        const key = child.id ?? child.href ?? `child-${index}`;
                        if (child.children && child.children.length > 0) {
                            return (
                                <NavCollapse
                                    key={key}
                                    menu={child}
                                    level={level + 1}
                                    pathWithoutLastPart={pathWithoutLastPart}
                                    pathDirect={pathDirect}
                                    hideMenu={hideMenu}
                                    onClick={onClick}
                                />
                            );
                        }

                        return (
                            <NavItem
                                key={key}
                                item={child}
                                level={level + 1}
                                pathDirect={pathDirect}
                                hideMenu={hideMenu}
                                onClick={onClick}
                            />
                        );
                    })}
                </List>
            </Collapse>
        </>
    );
};

export default NavCollapse;

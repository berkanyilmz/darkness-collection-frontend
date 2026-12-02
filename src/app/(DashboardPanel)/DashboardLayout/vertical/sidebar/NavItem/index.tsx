"use client";

import React from "react";
import Chip from "@mui/material/Chip";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { styled, useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import LinkBehavior from "@/app/components/shared/LinkBehavior/LinkBehavior";
import type { ListItemStyledProps } from "@/app/components/shared/types/ListItemStyledProps";
import type { NavGroupType } from "../../../types/NavGroupType";

interface NavItemProps {
    item: NavGroupType;
    onClick: (event: React.MouseEvent<HTMLElement>) => void;
    hideMenu?: boolean;
    level?: number;
    pathDirect: string;
}

interface StyledNavButtonProps extends ListItemStyledProps {
    level?: number;
    hideMenu?: boolean;
}

const NavItemButtonStyled = styled(ListItemButton, {
    shouldForwardProp: (prop) => prop !== "level" && prop !== "hideMenu",
})<StyledNavButtonProps>(({ theme, level = 1, hideMenu }) => ({
    whiteSpace: "nowrap",
    marginBottom: "4px",
    padding: "10px 12px",
    borderRadius: theme.shape.borderRadius,
    borderLeft: "2px solid transparent",
    backgroundColor: "transparent",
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
        backgroundColor: level > 1 ? "rgba(122, 24, 37, 0.18)" : theme.palette.primary.main,
        borderLeftColor: theme.palette.primary.main,
        "&:hover": {
            backgroundColor: level > 1 ? "rgba(122, 24, 37, 0.28)" : theme.palette.primary.dark,
            color: theme.palette.primary.contrastText,
        },
    },
}));

export default function NavItem({
    item,
    level = 1,
    pathDirect,
    hideMenu = false,
    onClick,
}: NavItemProps) {
    const theme = useTheme();
    const mdDown = useMediaQuery(theme.breakpoints.down("md"));
    const { t } = useTranslation();

    const Icon = item?.icon;
    const isSelected =
        Boolean(item.href) &&
        (pathDirect === item.href ||
            (item.href !== "/dashboard" && pathDirect.startsWith(`${item.href}/`)));

    return (
        <ListItem disablePadding>
            <NavItemButtonStyled
                component={LinkBehavior}
                href={item.href ?? "#"}
                rel={item.external ? "noopener noreferrer" : undefined}
                target={item.external ? "_blank" : undefined}
                disabled={item.disabled}
                selected={isSelected}
                level={level}
                hideMenu={hideMenu}
                onClick={mdDown ? onClick : undefined}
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
                    <ListItemText
                        primary={item.title ? t(item.title) : ""}
                        secondary={
                            item.subtitle ? (
                                <Typography variant="caption" color="text.secondary">
                                    {item.subtitle}
                                </Typography>
                            ) : null
                        }
                        slotProps={{
                            primary: {
                                sx: {
                                    fontSize: "0.75rem",
                                    fontWeight: isSelected ? 600 : 500,
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                },
                            },
                        }}
                    />
                )}

                {!hideMenu && item.chip && (
                    <Chip
                        color={item.chipColor ?? "primary"}
                        variant={item.variant ?? "filled"}
                        size="small"
                        label={item.chip}
                        sx={{ borderRadius: 0, height: 20, fontSize: "0.625rem" }}
                    />
                )}
            </NavItemButtonStyled>
        </ListItem>
    );
}

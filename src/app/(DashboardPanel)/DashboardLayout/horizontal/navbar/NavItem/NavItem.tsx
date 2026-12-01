import React from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { styled, useTheme } from "@mui/material/styles";
import { useSelector } from "@/store/useTypedHooks";
import { useTranslation } from "react-i18next";
import { AppState } from "@/store/rootReducer";
import { NavGroupType } from "@/app/(DashboardPanel)/DashboardLayout/types/NavGroupType";
import { ListItemStyledProps } from "@/app/components/shared/types/ListItemStyledProps";
import LinkBehavior from "@/app/components/shared/LinkBehavior/LinkBehavior";

interface ItemType {
    item: NavGroupType;
    onClick: (event: React.MouseEvent<HTMLElement>) => void;
    hideMenu?: boolean;
    level?: number;
    pathDirect: string;
}

export default function NavItem({
    item,
    level,
    pathDirect,
    hideMenu,
    onClick,
}: ItemType) {
    const theme = useTheme();
    const lgDown = useMediaQuery(theme.breakpoints.down("lg"));
    const customizer = useSelector((state: AppState) => state.customizer);
    const Icon = item?.icon as React.ElementType | undefined;
    const { t } = useTranslation();

    const itemIcon = Icon ? (
        (level ?? 1) > 1 ? (
            <Icon stroke={1.5} size="1rem" />
        ) : (
            <Icon stroke={1.5} size="1.3rem" />
        )
    ) : null;

    const ListItemStyled = styled(ListItemButton)(() => ({
        whiteSpace: "nowrap",
        padding: "5px 10px",
        gap: "10px",
        borderRadius: `${customizer.borderRadius}px`,
        marginBottom: (level ?? 1) > 1 ? "3px" : "0px",
        backgroundColor: (level ?? 1) > 1 ? "transparent !important" : "inherit",
        color:
            (level ?? 1) > 1 && pathDirect === item?.href
                ? `${theme.palette.primary.main}!important`
                : theme.palette.text.secondary,
        "&:hover": {
            backgroundColor: theme.palette.primary.light,
            color: theme.palette.primary.main,
        },
        "&.Mui-selected": {
            color: "white",
            backgroundColor: theme.palette.primary.main,
            "&:hover": {
                backgroundColor: theme.palette.primary.main,
                color: "white",
            },
        },
    }));

    const listItemProps: ListItemStyledProps = {
        component: LinkBehavior,
        to: item?.href,
        href: item?.external ? item?.href : "",
        target: item?.external ? "_blank" : "",
        rel: item.external ? "noopener noreferrer" : undefined,
    };

    return (
        <List component="li" disablePadding>
            <ListItemStyled
                {...listItemProps}
                disabled={item?.disabled}
                selected={pathDirect === item?.href}
                onClick={lgDown ? onClick : undefined}
            >
                <ListItemIcon
                    sx={{
                        minWidth: "auto",
                        p: "3px 0",
                        color:
                            (level ?? 1) > 1 && pathDirect === item?.href
                                ? `${theme.palette.primary.main}!important`
                                : "inherit",
                    }}
                >
                    {itemIcon}
                </ListItemIcon>
                <ListItemText>
                    {hideMenu ? "" : <>{t(`${item?.title}`)}</>}
                    {item?.subtitle ? (
                        <Typography variant="caption">
                            {hideMenu ? "" : item?.subtitle}
                        </Typography>
                    ) : null}
                </ListItemText>
            </ListItemStyled>
        </List>
    );
}
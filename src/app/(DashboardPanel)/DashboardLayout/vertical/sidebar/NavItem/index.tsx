import React, { ElementType } from "react";

// mui imports
import Chip, { ChipProps } from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';

import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { styled, useTheme } from '@mui/material/styles';
import { useSelector } from "@/store/useTypedHooks";
import { useTranslation } from "react-i18next";
import { AppState } from "@/store/rootReducer";

import LinkBehavior from "@/app/components/shared/LinkBehavior/LinkBehavior";
import type { ListItemStyledProps } from "@/app/components/shared/types/ListItemStyledProps";

type NavGroup = {
    id?: string;
    navlabel?: boolean;
    subheader?: string;
    title?: string;
    icon?: ElementType | null;
    href?: string;
    children?: NavGroup[];
    chip?: string;
    chipColor?: ChipProps["color"];
    variant?: ChipProps["variant"];
    external?: boolean;
    level?: number;
    onClick?: React.MouseEvent<HTMLButtonElement, MouseEvent>;
    disabled?: boolean;
    subtitle?: string;
};

interface ItemType {
    item: NavGroup;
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
    const Icon = item?.icon;
    const { t } = useTranslation();
    const itemIcon = Icon ?
        (level ?? 1) > 1 ? (
            <Icon stroke={1.5} size="1rem" />
        ) : (
            <Icon stroke={1.5} size="1.3rem" />
        ) : null;


    const ListItemStyled = styled(ListItemButton)<ListItemStyledProps>(({ theme }) => ({
        whiteSpace: "nowrap",
        marginBottom: "2px",
        padding: "8px 10px",
        borderRadius: `${customizer.borderRadius}px`,
        backgroundColor: (level ?? 1) > 1 ? "transparent !important" : "inherit",
        color:
            (level ?? 1) > 1 && pathDirect === item?.href
                ? `${theme.palette.primary.main}!important`
                : theme.palette.text.secondary,
        paddingLeft: hideMenu ? "10px" : (level ?? 1) > 2 ? `${(level ?? 1) * 15}px` : "10px",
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


    return (
        <List component="li" disablePadding key={item?.id && item.title}>
            <ListItemStyled
                component={LinkBehavior}
                href={item.href ?? "#"}
                rel={item.external ? "noopener noreferrer" : undefined}
                target={item.external ? "_blank" : "_self"}
                disabled={item.disabled}
                selected={pathDirect === item.href}
                onClick={lgDown ? onClick : undefined}
            >
                <ListItemIcon
                    sx={{
                        minWidth: "36px",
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
                    <br />
                    {item?.subtitle ? (
                        <Typography variant="caption">
                            {hideMenu ? "" : item?.subtitle}
                        </Typography>
                    ) : (
                        ""
                    )}
                </ListItemText>

                {!item?.chip || hideMenu ? null : (
                    <Chip
                        color={item?.chipColor}
                        variant={item?.variant ? item?.variant : "filled"}
                        size="small"
                        label={item?.chip}
                    />
                )}
            </ListItemStyled>
            {/* </Link> */}
        </List>
    );
}
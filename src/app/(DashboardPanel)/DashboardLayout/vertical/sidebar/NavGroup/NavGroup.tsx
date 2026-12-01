"use client";

import React from "react";
import ListSubheader, { type ListSubheaderProps } from "@mui/material/ListSubheader";
import { styled } from "@mui/material/styles";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

interface NavGroupItem {
    navlabel?: boolean;
    subheader?: string;
}

interface NavGroupProps {
    item: NavGroupItem;
    hideMenu: boolean;
}

interface StyledSubheaderProps extends ListSubheaderProps {
    hideMenu?: boolean;
}

const ListSubheaderStyled = styled(ListSubheader, {
    shouldForwardProp: (prop) => prop !== "hideMenu",
})<StyledSubheaderProps>(({ theme, hideMenu }) => ({
    ...theme.typography.overline,
    backgroundColor: "transparent",
    color: theme.palette.text.secondary,
    marginTop: theme.spacing(2.5),
    marginBottom: theme.spacing(0.75),
    lineHeight: "24px",
    padding: hideMenu ? "4px 0" : "4px 12px",
    display: "flex",
    alignItems: "center",
    justifyContent: hideMenu ? "center" : "flex-start",
}));

const NavGroup = ({ item, hideMenu }: NavGroupProps) => {
    return (
        <ListSubheaderStyled disableSticky hideMenu={hideMenu}>
            {hideMenu ? <MoreHorizIcon fontSize="small" /> : item?.subheader}
        </ListSubheaderStyled>
    );
};

export default NavGroup;

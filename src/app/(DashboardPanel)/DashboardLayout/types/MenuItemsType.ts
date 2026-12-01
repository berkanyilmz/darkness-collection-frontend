import type { ElementType } from "react";
import type { ChipProps } from "@mui/material/Chip";

export interface MenuItemType {
    id?: string;
    MenuID?: number;
    navlabel?: boolean;
    subheader?: string;
    title?: string;
    subtitle?: string;
    icon?: ElementType;
    href?: string;
    children?: MenuItemType[];
    chip?: string;
    chipColor?: ChipProps["color"];
    variant?: ChipProps["variant"];
    external?: boolean;
    disabled?: boolean;
}

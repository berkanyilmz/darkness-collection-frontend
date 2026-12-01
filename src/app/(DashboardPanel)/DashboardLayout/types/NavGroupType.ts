import type { ChipProps } from "@mui/material/Chip";
import type { ElementType } from "react";

export interface NavGroupType {
    id?: string;
    navlabel?: boolean;
    subheader?: string;
    title?: string;
    // icon?: React.ReactNode;
    icon?: React.ElementType;
    href?: string;
    children?: NavGroupType[];
    chip?: string;
    chipColor?: ChipProps["color"];
    variant?: string | ChipProps["variant"];
    external?: boolean;
    level?: number;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    subtitle?: string;
    disabled?: boolean;
}
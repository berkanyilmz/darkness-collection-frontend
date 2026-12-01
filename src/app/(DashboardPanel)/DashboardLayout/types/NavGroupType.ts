import type { MenuItemType } from "./MenuItemsType";

export interface NavGroupType extends MenuItemType {
    level?: number;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

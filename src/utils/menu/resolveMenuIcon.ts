import type { ElementType } from "react";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const ICON_MAP: Record<string, ElementType> = {
    dashboard: DashboardOutlinedIcon,
    products: Inventory2OutlinedIcon,
    product: Inventory2OutlinedIcon,
    inventory: Inventory2OutlinedIcon,
    categories: CategoryOutlinedIcon,
    category: CategoryOutlinedIcon,
    orders: ShoppingBagOutlinedIcon,
    order: ShoppingBagOutlinedIcon,
    shopping_bag: ShoppingBagOutlinedIcon,
    users: PeopleOutlineIcon,
    user: PeopleOutlineIcon,
    people: PeopleOutlineIcon,
    roles: AdminPanelSettingsOutlinedIcon,
    role: AdminPanelSettingsOutlinedIcon,
    permissions: AdminPanelSettingsOutlinedIcon,
    security: AdminPanelSettingsOutlinedIcon,
    analytics: BarChartOutlinedIcon,
    reports: BarChartOutlinedIcon,
    bar_chart: BarChartOutlinedIcon,
    campaigns: LocalOfferOutlinedIcon,
    coupons: LocalOfferOutlinedIcon,
    store: StorefrontOutlinedIcon,
    storefront: StorefrontOutlinedIcon,
    pages: ArticleOutlinedIcon,
    content: ArticleOutlinedIcon,
    settings: SettingsOutlinedIcon,
};

export const resolveMenuIcon = (iconName?: string): ElementType => {
    if (!iconName) {
        return ChevronRightIcon;
    }

    const normalized = iconName.trim().toLowerCase().replace(/[\s-]+/g, "_");
    return ICON_MAP[normalized] ?? ChevronRightIcon;
};

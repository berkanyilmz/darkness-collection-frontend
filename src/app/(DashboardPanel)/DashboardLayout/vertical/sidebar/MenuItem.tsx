import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import type { MenuItemType } from "../../types/MenuItemsType";

const defaultDashboardMenuItems: MenuItemType[] = [
    {
        id: "dashboard-home",
        title: "Yönetim Paneli",
        icon: DashboardOutlinedIcon,
        href: "/dashboard",
    },
];

export default defaultDashboardMenuItems;

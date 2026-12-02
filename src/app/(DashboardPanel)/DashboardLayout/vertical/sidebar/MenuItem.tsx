import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import type { MenuItemType } from "../../types/MenuItemsType";
import { uniqueId } from "lodash";
import GroupIcon from '@mui/icons-material/Group';
import CasesIcon from '@mui/icons-material/Cases';

const defaultDashboardMenuItems: MenuItemType[] = [
    {
        id: uniqueId(),
        title: "Yönetim Paneli",
        icon: DashboardOutlinedIcon,
        href: "/dashboard",
    },
    {
        navlabel: true,
        subheader: "Ürün İşlemleri",
    },
    {
        id: uniqueId(),
        title: "Ürünler",
        icon: CasesIcon,
        href: "/dashboard/products",
    },
    {
        navlabel: true,
        subheader: "Kullanıcı İşlemleri",
    },
    {
        id: uniqueId(),
        title: "Kullanıcılar",
        icon: GroupIcon,
        href: "/dashboard/users",
    }

];

export default defaultDashboardMenuItems;

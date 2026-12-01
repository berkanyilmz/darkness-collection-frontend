import { uniqueId } from "lodash"
import { MenuItemType } from "../../types/MenuItemsType"
import DashboardIcon from '@mui/icons-material/Dashboard';

const menuItems: MenuItemType[] = [
    {
        id: uniqueId(),
        title: "Yönetim Paneli",
        icon: DashboardIcon,
        href: "/dashboard",
    }
]

export default menuItems;
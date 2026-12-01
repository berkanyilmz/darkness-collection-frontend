"use client";
import Menuitems from './MenuItem';
import { usePathname } from "next/navigation";
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useDispatch, useSelector } from '@/store/useTypedHooks';
import NavItem from './NavItem/NavItem';
import NavCollapse from './NavCollapse/NavCollapse';
import NavGroup from './NavGroup/NavGroup';
import { AppState } from '@/store/rootReducer'
import { toggleMobileSidebar } from '@/features/customizer/CustomizerSlice';
import { useEffect, useState } from 'react';
import { buildDynamicNavTree } from '@/utils/menu/buildDynamicNavTree';
import { MenuItemType } from '../../types/MenuItemsType';
import { useSnackbar } from '@/contexts/SnackbarContext';
import { findMenuBySlug } from '@/utils/menu/findMenuBySlug';
import { NavGroupType } from '../../types/NavGroupType';
import { useTheme } from '@mui/material/styles';

const hasValidChildren = (item: NavGroupType): boolean => {
    return (
        Array.isArray(item.children) &&
        item.children.length > 0 &&
        item.children.some((child) =>
            (typeof child.title === 'string' && child.title.trim() !== '') ||
            (typeof child.href === 'string' && child.href.trim() !== '') ||
            (Array.isArray(child.children) && child.children.length > 0)
        )
    );
};

const SidebarItems = () => {
    const pathname = usePathname();
    const pathDirect = pathname;
    const theme = useTheme();
    const pathWithoutLastPart = pathname.slice(0, pathname.lastIndexOf('/'));
    const customizer = useSelector((state: AppState) => state.customizer);
    const lgUp = useMediaQuery(theme.breakpoints.up('lg'));
    const hideMenu: boolean = !!(lgUp && customizer.isCollapse && !customizer.isSidebarHover);
    const dispatch = useDispatch();

    // const role = useClaimIds();
    // const parsed = role ? role.replace(/\[|\]|"/g, '').split(',') : [];
    // const has1 = parsed.includes('1');
    // const has2 = parsed.includes('2');
    // const has3 = parsed.includes('3');

    const { showSnackbar } = useSnackbar();
    // const { data } = useGetMenuTreeQuery();
    const [adminMenus, setAdminMenus] = useState<MenuItemType[]>([]);

    // useEffect(() => {
    //     const currentMenu = data?.find((item) => item.Slug === 'admin');
    //     if (currentMenu) {
    //         setAdminMenus(buildDynamicNavTree(data!, currentMenu.MenuID));
    //     }
    // }, [data]);

    const [hasShownNotFoundWarning, setHasShownNotFoundWarning] = useState(false);

    // useEffect(() => {
    //     const MENUS_NEEDED_SLUGS = ['admin', 'homepage'];
    //     const currentSlug = pathname?.split('/').filter(Boolean).pop() || 'admin';

    //     if (data) {
    //         const currentMenu = findMenuBySlug(data, currentSlug);
    //         if (currentMenu) {
    //             setHasShownNotFoundWarning(false);
    //         } else if (MENUS_NEEDED_SLUGS.includes(currentSlug) && !hasShownNotFoundWarning) {
    //             showSnackbar(`Sayfa slug'ı (${currentSlug}) için menü bulunamadı`, 'warning');
    //             setHasShownNotFoundWarning(true);
    //         }
    //     }
    // }, [data, pathname, showSnackbar, hasShownNotFoundWarning]);

    const mergedMenus = [...Menuitems];
    const insertIndex = mergedMenus.findIndex(item => item.subheader === "Sayfalar");

    // ⚠️ ADMIN altına yeniden children eklenmesin diye check et
    if (insertIndex !== -1 && adminMenus.length > 0) {
        const alreadyExists = mergedMenus.some(item => item.title === adminMenus[0].title); // ilk child var mı diye
        if (!alreadyExists) {
            mergedMenus.splice(insertIndex + 1, 0, ...adminMenus);
        }
    }

    return (
        <>
            <Box sx={{ px: 3 }}>
                <List sx={{ pt: 0 }} className="sidebarNav">
                    {mergedMenus.map((item, index) => {
                        const key = item.id ?? item.MenuID ?? item.title ?? index;

                        // if (item.title === "Role Edit" && !has1) return null;

                        if (item.subheader) {
                            return (
                                <NavGroup
                                    item={item}
                                    hideMenu={hideMenu}
                                    key={`subheader-${key}`}
                                />
                            );
                        } else if (hasValidChildren(item)) {
                            return (
                                <NavCollapse
                                    menu={item}
                                    pathDirect={pathDirect}
                                    hideMenu={hideMenu}
                                    pathWithoutLastPart={pathWithoutLastPart}
                                    level={1}
                                    key={`collapse-${key}`}
                                    onClick={() => dispatch(toggleMobileSidebar())}
                                />
                            );
                        } else {
                            return (
                                <NavItem
                                    item={item}
                                    key={`item-${key}`}
                                    pathDirect={pathDirect}
                                    hideMenu={hideMenu}
                                    onClick={() => dispatch(toggleMobileSidebar())}
                                />
                            );
                        }
                    })}

                </List>

            </Box>
        </>
    );
};
export default SidebarItems;
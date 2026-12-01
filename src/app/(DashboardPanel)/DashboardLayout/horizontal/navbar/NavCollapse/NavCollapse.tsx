import React from 'react';
import { Theme, useTheme } from '@mui/material/styles';
import { usePathname } from "next/navigation";
import Box from '@mui/material/Box';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { styled } from '@mui/material/styles';
import { useSelector } from '@/store/useTypedHooks';
import NavItem from '../NavItem/NavItem';
import { IconChevronDown } from '@tabler/icons-react';
import { AppState } from '@/store/rootReducer';
import { NavGroupType } from '@/app/(DashboardPanel)/DashboardLayout/types/NavGroupType';
import ListItem from '@mui/material/ListItem';

interface NavCollapseProps {
    menu: NavGroupType;
    level: number;
    pathWithoutLastPart: string;
    pathDirect: string;
    hideMenu: boolean;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

interface ListSubMenuProps {
    level?: number;
    component?: React.ElementType;
}

const NavCollapse = ({ menu, level, pathWithoutLastPart, pathDirect, hideMenu }: NavCollapseProps) => {
    const Icon = menu.icon as React.ElementType;
    const theme = useTheme();
    const pathname = usePathname();
    const customizer = useSelector((state: AppState) => state.customizer);

    const menuIcon = Icon ? (
        level > 1 ? <Icon stroke={1.5} size="1rem" /> : <Icon stroke={1.5} size="1.1rem" />
    ) : null;

    if (!menu.children || menu.children.length === 0) {
        return null;
    }

    const ListItemStyled = styled(ListItemButton)(() => {
        const isActive = pathname.includes(menu.href ?? '');
        return {
            width: 'auto',
            padding: '5px 10px',
            position: 'relative',
            flexGrow: 'unset',
            gap: '10px',
            borderRadius: `${customizer.borderRadius}px`,
            whiteSpace: 'nowrap',
            color: isActive || level < 1 ? 'white' : theme.palette.text.secondary,
            backgroundColor: isActive ? theme.palette.primary.main : '',
            '&:hover': {
                backgroundColor: isActive
                    ? theme.palette.primary.main
                    : theme.palette.primary.light,
            },
            '&:hover > .SubNav': {
                display: 'block',
            },
        };
    });

    const ListSubMenu = styled(Box, {
        shouldForwardProp: (prop) => prop !== 'level',
    })<ListSubMenuProps>(({ theme, level = 1 }: { theme: Theme; level?: number }) => ({
        display: 'none',
        position: 'absolute',
        top: level > 1 ? `0px` : '35px',
        left: level > 1 ? `${level + 228}px` : '0px',
        padding: '10px',
        width: '250px',
        color: theme.palette.text.primary,
        boxShadow: theme.shadows[8],
        backgroundColor: theme.palette.background.paper,
    }));

    const hasValidChildren =
        Array.isArray(menu.children) &&
        menu.children.some(child =>
            child &&
            (
                (!!child.title || !!child.href) ||
                (Array.isArray(child.children) && child.children.length > 0)
            )
        );

    return (
        <React.Fragment key={menu.id}>
            <ListItem component="li" disablePadding>
                <ListItemStyled
                    selected={pathname.includes(menu.href ?? '')}
                >
                    <ListItemIcon
                        sx={{
                            minWidth: 'auto',
                            p: '3px 0',
                            color: 'inherit',
                        }}
                    >
                        {menuIcon}
                    </ListItemIcon>
                    <ListItemText color="inherit" sx={{ mr: 'auto' }}>
                        {menu.title}
                    </ListItemText>

                    {hasValidChildren && (
                        <>
                            <IconChevronDown size="1rem" />
                            <ListSubMenu component="ul" className="SubNav">
                                {menu.children.map((item, index) => {
                                    if (!!item?.children?.length) {
                                        return (
                                            <NavCollapse
                                                key={item.id || item.href || index}
                                                menu={item}
                                                level={level + 1}
                                                pathWithoutLastPart={pathWithoutLastPart}
                                                pathDirect={pathDirect}
                                                hideMenu={hideMenu}
                                            />
                                        );
                                    } else {
                                        return (
                                            <NavItem
                                                key={item.id}
                                                item={item}
                                                level={level + 1}
                                                pathDirect={pathDirect}
                                                hideMenu={hideMenu}
                                                onClick={() => { }}
                                            />
                                        );
                                    }
                                })}
                            </ListSubMenu>
                        </>
                    )}

                </ListItemStyled>
            </ListItem >
        </React.Fragment>
    );
};

export default NavCollapse;
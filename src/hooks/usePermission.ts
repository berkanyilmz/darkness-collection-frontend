import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export const usePermission = () => {
    const { user, isAuthenticated } = useSelector((state: RootState) => state.auth)

    const allowedPages = user?.allowedPages || [];
    const allowedMenus = user?.allowedMenus || [];
    const role = user?.role ?? null;
    const roleName = role?.roleName ?? '';

    const canAccess = (pathname: string): boolean => {
        if (pathname === '/dashboard' || pathname === '/403') {
            return true;
        }
        return allowedPages.some(
            (allowedPath) => pathname === allowedPath || pathname.startsWith(`${allowedPath}/`)
        );
    };

    const hasRole = (targetRole: string): boolean => {
        if (!roleName) return false;
        return roleName.toLocaleLowerCase() === targetRole.toLocaleLowerCase();
    };

    return {
        user,
        role,
        roleName,
        isAuthenticated,
        allowedPages,
        allowedMenus,
        canAccess,
        hasRole,
        isAdmin: roleName.toUpperCase() === 'ADMIN',
    };
}
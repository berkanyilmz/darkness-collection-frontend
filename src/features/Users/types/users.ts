import { MenuItemDto } from "@/features/menu/types/type";

export interface RoleDto {
    id: number;
    roleName: string;
    roleDescription: string;
}

export interface UserDto {
    id?: number;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    email: string;
    deleted: boolean;
    createdAt?: string;
    role: RoleDto;
    allowedPages: string[]; // Kullanıcının erişebileceği sayfaların listesi
    allowedMenus: MenuItemDto[]; // Sol menüyü dinamik getirmek için
}
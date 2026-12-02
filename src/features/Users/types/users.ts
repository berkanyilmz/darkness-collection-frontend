import { MenuItemDto } from "@/features/menu/types/type";

export interface UserDto {
    id?: number;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    email: string;
    deleted: boolean;
    createdAt?: string;
    role: string;
    allowedPages: string[]; // Kullanıcının erişebileceği sayfaların listesi
    allowedMenus: MenuItemDto[]; // Sol menüyü dinamik getirmek için
}
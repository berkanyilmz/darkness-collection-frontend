import { MenuActiveResultDto } from "./MenuType";
import { PageActiveResultDto } from "./PageType";

export type GetFullTreeByRootQueryResult = TreeNodeDto;

export interface TreeNodeDto {
    NodeType: "Page" | "Menu" | "Root";
    Id: number;
    Title: string;
    Slug: string;
    IsActive: boolean;
    IsPublished: boolean;
    OrderNo: number;
    Children: TreeNodeDto[];

    ParentID?: string | null;
    UniqueId: string;
    PageType?: "Standard" | "Blog" | "Landing" | "FAQ" | "Contact" | "Docs";
}

export interface ReorderNodeDto {
    Id: number;
    NodeType: string;
    OrderNo: number;
    ParentPageID?: number | null;
    ParentMenuID?: number | null;
    MenuID?: number | null;
    RootPageID: number;
}

export interface ReorderNodeResultDto {
    Id: number;
    NodeType: string;
    FullPath: string;
}

export interface ReorderNodeCommand {
    Nodes: ReorderNodeDto[]
}


export interface BaseFullTreeActiveNode {
    Id: number;
    Title: string;
    Slug: string;
    OrderNo: number;
    Children: GetFullTreeActiveByRootQueryResult[];
}

export interface FullTreeNodeDto {
    NodeType: "Page" | "Menu";
    Id: number;
    Title: string;
    Slug: string;
    OrderNo: number;
    Children: FullTreeNodeDto[]
}

export type GetFullTreeActiveByRootQueryResult = | MenuActiveResultDto | PageActiveResultDto;
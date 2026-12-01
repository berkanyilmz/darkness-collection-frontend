import { NavItemsType } from "@/app/(DashboardPanel)/components/uiLayout/uiLayoutHeader/UINavigations";
import { v4 as uuidv4 } from "uuid";
import { FullTreeNodeDto } from '@/features/page/types/FullTree';

// recursive helper (parentPath ile tam url üretmek için)
function mapNodeToNavItem(node: FullTreeNodeDto, parentPath: string = ""): NavItemsType {
    const currentPath = `${parentPath}/${node.Slug}`;
    if (node.NodeType === "Page") {
        return {
            id: uuidv4(),
            title: node.Title,
            href: currentPath,
        };
    }

    if (node.NodeType === "Menu") {
        return {
            id: uuidv4(),
            title: node.Title,
            href: node.Slug ? currentPath : undefined,
            children: node.Children?.length ? node.Children.map(c => mapNodeToNavItem(c, currentPath)) : undefined,
        };
    }

    // Default case → asla olmamalı
    throw new Error(`Unknown NodeType: ${node.NodeType}`);
}

export function buildDynamicNavTree(nodes: FullTreeNodeDto[], parentPath: string = ""): NavItemsType[] {
    return nodes.map(n => mapNodeToNavItem(n, parentPath));
}
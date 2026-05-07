export interface MenuItem {
    key: string;
    label: string;
    icon?: ComponentType<{ size?: number; className?: string }>;
    href?: string;
    children?: MenuItem[];
}

export interface AdminSidebarProps {
    onItemClick?: () => void;
    isCollapsed?: boolean;
    setIsCollapsed?: (value: boolean) => void;
}





export interface MenuItem {
    key: string;
    label: string;
    icon?: ComponentType<LucideProps>;
    href?: string;
    children?: MenuItem[];
}

export interface SidebarProps {
    menuItems: MenuItem[];
    onItemClick?: () => void;
}

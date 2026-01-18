import { Dashboard, MonetizationOn, People, PermMedia, PieChart, ShoppingCart, VideoLibrary } from "@mui/icons-material";
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography } from "@mui/material"
import { NavLink, useLocation } from "react-router-dom";

const drawerWidth = 320;
const collapsedWidth = 82;

const items = [
    {
        icon: <Dashboard />,
        text: "Dashboard",
        to: "/admin-panel/dashboard",
        perm: "view_dashboard",
    },
    {
        icon: <People />,
        text: "User Management",
        to: "/admin-panel/user-management",
        perm: "view_user_management",
    },
    {
        icon: <PermMedia />,
        text: "Content Category Management",
        to: "/admin-panel/content-category-management",
        perm: "view_category_content_management",
    },
    {
        icon: <VideoLibrary />,
        text: "Content Management",
        to: "/admin-panel/content-management",
        perm: "view_content_management",
    },
    {
        icon: <ShoppingCart />,
        text: "Digital Product Management",
        to: "/admin-panel/digital-product-management",
        perm: "view_product_management",
    },
    {
        icon: <MonetizationOn />,
        text: "Financial Management",
        to: "/admin-panel/financial-management",
        perm: "view_financial_management",
    },
    {
        icon: <PieChart />,
        text: "Revenue Splitment",
        to: "/admin-panel/revenue-splitment",
        perm: "view_revenue_splitment",
    },
];

export const SideBar = ({ open = true }) => {
    const { pathname } = useLocation();

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: open ? drawerWidth : collapsedWidth,
                "& .MuiDrawer-paper": {
                    width: open ? drawerWidth : collapsedWidth,
                    transition: "0.3s",
                },
            }}
        >
            {/* Logo */}
            <Toolbar sx={{ px: 3, justifyContent: open ? "flex-start" : "center" }}>
                <Stack direction="row" spacing={1} alignItems="center">
                    {open && <Typography variant="h6">Bookonnect</Typography>}
                </Stack>
            </Toolbar>

            <List sx={{ py: 1 }}>
                {items
                    .map((it) => {
                        const selected = pathname.startsWith(it.to);
                        return (
                            <ListItem key={it.text} disablePadding>
                                <ListItemButton
                                    component={NavLink}
                                    to={it.to}
                                    selected={selected}
                                    sx={{
                                        mx: 1,
                                        my: 0.5,
                                        borderRadius: 2,
                                        justifyContent: open ? "flex-start" : "center",
                                        px: open ? 2 : 1.5,
                                    }}
                                >
                                    <ListItemIcon sx={{ minWidth: 0, mr: open ? 2 : "auto", justifyContent: "center", }}>
                                        {it.icon}
                                    </ListItemIcon>
                                    {open && <ListItemText primary={it.text} />}
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
            </List>

        </Drawer>
    )
}
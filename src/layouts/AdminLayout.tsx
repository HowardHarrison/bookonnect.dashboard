import { Box, CssBaseline, ThemeProvider, useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom"
import { theme } from "../theme/theme";
import { useMemo, useState } from "react";
import { TopBar } from "../components/TopBar";
import { SideBar } from "../components/SideBar";

export const DRAWER_WIDTH = 260;
export const COLLAPSED_WIDTH = 72;

export const AdminLayout = () => {
    const { pathname } = useLocation();
    const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

    // desktop collapse state
    const [open, setOpen] = useState(true);
    // mobile temporary drawer state
    const [mobileOpen, setMobileOpen] = useState(false);

    const title = useMemo(() => {
        if (pathname.includes("/dashboard")) return "Dashboard";
    }, []);
    return (
        <ThemeProvider theme={theme}>
            <Box sx={{ display: 'flex' }}>
                <CssBaseline />

                <TopBar
                    title={title}
                    open={isDesktop ? open : false}          // topbar aligns only when desktop
                    onToggle={() => (isDesktop ? setOpen(v => !v) : setMobileOpen(true))}
                />

                <SideBar
                    open={isDesktop ? open : mobileOpen}
                />

            </Box>
        </ThemeProvider>
    )
}
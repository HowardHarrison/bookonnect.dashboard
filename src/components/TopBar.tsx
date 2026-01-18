import { MenuOpen, Menu as MenuIcon, NotificationsNone, LogoutOutlined } from "@mui/icons-material";
import { AppBar, Avatar, Badge, Box, Divider, IconButton, ListItemIcon, ListItemText, MenuItem, Toolbar, Tooltip, Typography, useMediaQuery, Menu } from "@mui/material"
import { theme } from "../theme/theme";
import { COLLAPSED_WIDTH, DRAWER_WIDTH } from "../layouts/AdminLayout";
import { useState } from "react";
import flagEN from '../assets/flags/global.png';
import flagMM from '../assets/flags/mm.png';

type TopBarProps = {
  title?: string;
  open: boolean;
  onToggle: () => void
};

export const TopBar = ({ title = "User Management", open, onToggle }: TopBarProps) => {
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const [langAnchor, setLangAnchor] = useState<null | HTMLElement>(null);
  const [lang, setLang] = useState<"en" | "mm">("en");
  const langOpen = Boolean(langAnchor);
  const currentFlag = lang === "en" ? flagEN : flagMM;

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        ml: { md: `${isDesktop ? (open ? DRAWER_WIDTH : COLLAPSED_WIDTH) : 0}px` },
        width: { md: `calc(100% - ${isDesktop ? (open ? DRAWER_WIDTH : COLLAPSED_WIDTH) : 0}px)` },
        bgcolor: "#fff",
        color: "#111827",
        borderBottom: "1px solid #e5e7eb",
        borderLeft: "1px solid #e5e7eb",
        transition: "margin-left 0.3s ease, width 0.3s ease",
      }}
    >
      <Toolbar>
        {/* Toggle: on desktop collapses; on mobile opens temporary drawer */}
        <IconButton
          onClick={onToggle}
          sx={{ mr: 1 }}
          aria-label={isDesktop ? (open ? "Collapse sidebar" : "Expand sidebar") : "Open menu"}
          aria-expanded={isDesktop ? open : undefined}
        >
          {isDesktop ? (open ? <MenuOpen /> : <MenuIcon />) : <MenuIcon />}
        </IconButton>
      </Toolbar>

      <Typography variant="h6" fontWeight={700}>{title}</Typography>
      <Box sx={{ flexGrow: 1 }} />

      {/* Language switcher */}
      <Tooltip title="Language">
        <IconButton onClick={(e) => setLangAnchor(e.currentTarget)} sx={{ mr: 1 }}>
          <Avatar src={currentFlag} alt={lang === "en" ? "English" : "Myanmar"} sx={{ width: 28, height: 28 }} />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={langAnchor}
        open={langOpen}
        onClose={() => setLangAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={() => { setLang("en"); setLangAnchor(null); }}>
          <ListItemIcon><Avatar src={flagEN} sx={{ width: 18, height: 18 }} /></ListItemIcon>
          <ListItemText primary="English" />
        </MenuItem>
        <MenuItem onClick={() => { setLang("mm"); setLangAnchor(null); }}>
          <ListItemIcon><Avatar src={flagMM} sx={{ width: 18, height: 18 }} /></ListItemIcon>
          <ListItemText primary="Myanmar (မြန်မာ)" />
        </MenuItem>
      </Menu>

      <Divider orientation="vertical" flexItem sx={{ mx: 1, display: { xs: "none", sm: "block" } }} />

      <Tooltip title="Notifications">
        <IconButton>
          <Badge color="primary" variant="dot">
            <NotificationsNone />
          </Badge>
        </IconButton>
      </Tooltip>

      <Box sx={{ mx: 1 }}>
        <IconButton onClick={(event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget)}>
          <Avatar
            src={'adminData?.avatar_url'}
            alt={'adminData?.name'}
            sx={{ border: "2px solid white" }}
          />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: {
              backgroundColor: '#f0f0f0',
              color: 'black',
            },
          }}
        >
          <MenuItem
            onClick={() => {

            }}
            sx={{ mx: 1 }}
          >
            <LogoutOutlined sx={{ fontSize: 24, mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Box>

    </AppBar>
  )
}
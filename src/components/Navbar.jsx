import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Products", path: "/products" },
  { label: "contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: "#FFF8E8", // 🌟 premium light
          borderBottom: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <Toolbar
          sx={{
            height: { xs: "80px", md: "110px" }, // 🔥 taller navbar on desktop, compact on mobile
            maxWidth: "1600px",
            mx: "auto",
            width: "100%",
            px: { xs: 3, md: 10 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr auto", md: "auto 1fr auto" }, // responsive: center logo on mobile
            alignItems: "center",
          }}
        >
          {/* ================= LOGO (LEFT) ================= */}
          <Box
            component={Link}
            to="/"
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "30px",
              fontWeight: 700,
              letterSpacing: "0.8px",
              color: "#1f2933",
              textDecoration: "none",
              justifySelf: { xs: "center", md: "start" },
            }}
          >
            Vardhishtha
          </Box>

          {/* ================= CENTER MENU ================= */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              gap: 7,
            }}
          >
            {menuItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.path);

              return (
                <Button
                  key={item.label}
                  component={Link}
                  to={item.path}
                  disableRipple
                  sx={{
                    position: "relative",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "16px",
                    fontWeight: 500,
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    color: isActive ? "#1f2933" : "rgba(0,0,0,0.6)",
                    backgroundColor: "transparent",

                    "&::after": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      bottom: "-10px",
                      width: isActive ? "100%" : "0%",
                      height: "2px",
                      backgroundColor: "#6BAE4F",
                      transition: "width 0.35s ease",
                    },

                    "&:hover::after": {
                      width: "100%",
                    },

                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "#1f2933",
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>

          {/* ================= CTA (RIGHT) ================= */}
          <Box
            sx={{ justifySelf: "end", display: { xs: "none", md: "block" } }}
          >
            <Button
              component={Link}
              to="/contact"
              sx={{
                height: "52px",
                px: "42px",
                borderRadius: "999px",
                backgroundColor: "#1f2933",
                color: "#fff",
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 540,
                letterSpacing: "0.5px",
                textTransform: "none",
                boxShadow: "0 10px 26px rgba(0,0,0,0.18)",
                transition: "all 0.35s cubic-bezier(0.25,1,0.35,1)",

                "&:hover": {
                  backgroundColor: "#111",
                  boxShadow: "0 14px 34px rgba(0,0,0,0.28)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              Contact Us →
            </Button>
          </Box>

          {/* ================= MOBILE MENU ================= */}
          <IconButton
            onClick={() => setOpen(true)}
            sx={{
              display: { md: "none" },
              justifySelf: "end",
              color: "#1f2933",
            }}
          >
            <MenuIcon fontSize="large" />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* ================= MOBILE DRAWER ================= */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 300, mt: 8 }}>
          {menuItems.map((item) => (
            <ListItem
              key={item.label}
              component={Link}
              to={item.path}
              onClick={() => setOpen(false)}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "22px",
                  fontWeight: 500,
                }}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}

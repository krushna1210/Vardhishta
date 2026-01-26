import { Box, Typography } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Link } from "react-router-dom";

/* Smooth & Calm Scroll */
function smoothScrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "rgb(250, 231, 191)",
        pt: { xs: 10, md: 12 },
        pb: { xs: 6, md: 7 },
        position: "relative",
      }}
    >
      {/* BACK TO TOP */}
      <Box
        onClick={smoothScrollToTop}
        sx={{
          position: "absolute",
          top: "-26px",
          left: "50%",
          transform: "translateX(-50%)",
          width: 52,
          height: 52,
          borderRadius: "50%",
          backgroundColor: "#1F2933",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 10px 26px rgba(0,0,0,0.22)",
          transition: "all 0.35s ease",

          "&:hover": {
            transform: "translateX(-50%) translateY(-3px)",
            boxShadow: "0 16px 36px rgba(0,0,0,0.28)",
          },
        }}
      >
        <KeyboardArrowUpIcon />
      </Box>

      {/* CONTENT */}
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 3, md: 6 },
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "2.4fr 1fr 1.4fr",
            },
            gap: { xs: 6, md: 10 },
          }}
        >
          {/* BRAND */}
          <Box>
            <Typography
              sx={{
                fontFamily: "Playfair Display, serif",
                fontSize: { xs: "30px", md: "36px" },
                fontWeight: 700,
                color: "#1F2933",
                mb: 2.5,
              }}
            >
              Vardhishtha
            </Typography>

            <Typography
              sx={{
                fontFamily: "Inter, sans-serif",
                fontSize: "16px",
                lineHeight: 1.9,
                color: "#5F6670",
                maxWidth: "440px",
              }}
            >
              Vardhishtha Trading Company supplies premium Indian raisins from
              Sangli’s finest growing regions, processed with care, consistency,
              and export-grade standards.
            </Typography>
          </Box>

          {/* NAV */}
          <Box>
            <Typography
              sx={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                color: "#1F2933",
                mb: 3,
              }}
            >
              Navigation
            </Typography>

            {[
              { label: "Home", path: "/" },
              { label: "Products", path: "/products" },
              { label: "About", path: "/about" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <Typography
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  display: "block",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "15px",
                  color: "#5F6670",
                  mb: 1.4,
                  textDecoration: "none",
                  transition: "all 0.25s ease",

                  "&:hover": {
                    color: "#1F2933",
                    transform: "translateX(4px)",
                  },
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Box>

          {/* CONTACT */}
          <Box>
            <Typography
              sx={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                color: "#1F2933",
                mb: 3,
              }}
            >
              Contact
            </Typography>

            <Typography sx={{ fontSize: "15px", color: "#5F6670", mb: 1 }}>
              +91 92092 84977
            </Typography>

            <Typography sx={{ fontSize: "15px", color: "#5F6670" }}>
              vardhishthatradingcompany@gmail.com
            </Typography>
          </Box>
        </Box>

        {/* DIVIDER */}
        <Box
          sx={{
            mt: 8,
            mb: 3,
            height: "1px",
            backgroundColor: "rgba(0,0,0,0.08)",
          }}
        />

        {/* COPYRIGHT */}
        <Typography
          sx={{
            textAlign: "center",
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: "#8A8F96",
          }}
        >
          © {new Date().getFullYear()} Vardhishtha Trading Company. All rights
          reserved.
        </Typography>
      </Box>
    </Box>
  );
}

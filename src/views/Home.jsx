import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import heroBg from "../assets/royal.webp";
import PremiumRange from "../components/PremiumRange";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Home() {
  return (
    <Box sx={{ backgroundColor: "#0f172a" }}>
      {/* ================= HERO ================= */}
      <Box
        sx={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* BACKGROUND IMAGE */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* DARK PREMIUM GRADIENT */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(10,15,20,0.85) 0%, rgba(10,15,20,0.75) 35%, rgba(10,15,20,0.4) 65%, rgba(10,15,20,0.15) 100%)",
          }}
        />

        {/* CONTENT */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1400px",
            mx: "auto",
            px: { xs: 3, md: 10 },
            width: "100%",
          }}
        >
          <Box sx={{ maxWidth: "680px" }}>
            <Typography
              sx={{
                fontFamily: "Playfair Display, serif",
                fontSize: { xs: "42px", md: "78px" },
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-1px",
                color: "#ffffff",
              }}
            >
              Premium Raisins
              <br />
              <Box component="span" sx={{ color: "#d4a84f" }}>
                Crafted for Global Markets
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 3,
                fontFamily: "Inter, sans-serif",
                fontSize: { xs: "17px", md: "19px" },
                lineHeight: 1.9,
                color: "rgba(255,255,255,0.82)",
                maxWidth: "520px",
              }}
            >
              Vardhishtha is a premium raisin exporter delivering consistent
              quality from India’s finest growing regions — trusted by global
              buyers for purity, precision, and scale.
            </Typography>

            {/* CTA */}
            <Button
              component={Link}
              to="/products"
              sx={{
                mt: 5,
                px: "52px",
                height: "60px",
                borderRadius: "999px",
                backgroundColor: "#d4a84f",
                color: "#0f172a",
                fontFamily: "Inter, sans-serif",
                fontSize: "20px",
                fontWeight: 600,
                letterSpacing: "0.6px",
                textTransform: "none",
                boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
                transition: "all 0.4s cubic-bezier(0.25,1,0.35,1)",

                "&:hover": {
                  backgroundColor: "#e6bb63",
                  transform: "translateY(-3px)",
                  boxShadow: "0 26px 80px rgba(0,0,0,0.55)",
                },
              }}
            >
              Explore Our Range →
            </Button>
          </Box>
        </Box>
      </Box>
      <PremiumRange />
      {/* WhatsApp floating button: opens chat with +91 92092 84977 and default message */}
      <WhatsAppButton phone="919209284977" text="Hello Vardhishtha" />
    </Box>
  );
}

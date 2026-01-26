import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard";
import { premiumHomeCollection } from "../data/productsData";

export default function PremiumRange() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        backgroundColor: "#FBF7EF",
        py: { xs: 10, md: 14 },
      }}
    >
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: 3, md: 8 },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "5fr 7fr",
          },
          gap: { xs: 8, md: 10 },
          alignItems: "center",
        }}
      >
        {/* LEFT — BRAND STORY */}
        <Box>
          <Typography
            sx={{
              fontFamily: "Inter",
              fontSize: "13px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#6BAE4F",
              mb: 2,
            }}
          >
            Signature Selection
          </Typography>

          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: { xs: "40px", md: "64px" },
              fontWeight: 600,
              lineHeight: 1.1,
              color: "#1f2933",
              mb: 4,
            }}
          >
            Crafted for
            <br />
            <Box component="span" sx={{ color: "#6BAE4F" }}>
              Global Standards
            </Box>
          </Typography>

          <Typography
            sx={{
              fontFamily: "Inter",
              fontSize: "20px",
              lineHeight: 1.9,
              color: "#5f6670",
              maxWidth: "520px",
            }}
          >
            Our premium raisins are cultivated in Sangli’s fertile lands,
            naturally sun-dried, and precision-graded to meet the expectations
            of international buyers and domestic partners alike.
          </Typography>

          <Button
            onClick={() => {
              navigate("/products");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            sx={{
              mt: 6,
              px: "52px",
              height: "58px",
              borderRadius: "999px",
              backgroundColor: "#1f2933",
              color: "#fff",
              fontFamily: "Inter",
              fontSize: "16px",
              fontWeight: 500,
              letterSpacing: "0.8px",
              textTransform: "none",
              boxShadow: "0 14px 38px rgba(0,0,0,0.22)",
              transition: "all 0.5s cubic-bezier(0.22,1,0.36,1)",

              "&:hover": {
                backgroundColor: "#6BAE4F",
                color: "#111",
                transform: "translateY(-2px)",
                boxShadow: "0 22px 60px rgba(0,0,0,0.28)",
              },
            }}
          >
            Explore Full Range →
          </Button>
        </Box>

        {/* RIGHT — CARD STAGE */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
            },
            gap: 6,
          }}
        >
          {premiumHomeCollection.map((item, index) => (
            <Box
              key={index}
              sx={{
                opacity: 0,
                transform: "translateY(60px)",
                animation: `reveal 1.2s cubic-bezier(0.22,1,0.36,1) ${
                  index * 0.18
                }s forwards`,

                "@keyframes reveal": {
                  to: {
                    opacity: 1,
                    transform: "translateY(0)",
                  },
                },
              }}
            >
              <ProductCard {...item} interactive={false}/>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

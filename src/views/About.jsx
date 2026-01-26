import { Box, Typography } from "@mui/material";
import aboutImage from "../assets/royal1.jpg";

export default function About() {
  return (
    <Box sx={{ backgroundColor: "#FFF8E8" }}>
      <Box
        sx={{
          maxWidth: "1320px",
          mx: "auto",
          px: { xs: 3, sm: 4, md: 6 },
          py: { xs: 8, sm: 10, md: 20 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 520px" },
          gap: { xs: 6, sm: 8, md: 14 },
          alignItems: "center",
        }}
      >
        {/* ================= LEFT CONTENT ================= */}
        <Box>
          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: { xs: "28px", sm: "36px", md: "64px" },
              fontWeight: 600,
              lineHeight: { xs: 1.1, md: 1.05 },
              letterSpacing: "-0.8px",
              color: "#1f2933",
            }}
          >
            Crafted with
            <br />
            Purpose & Precision
          </Typography>

          <Typography
            sx={{
              mt: 4,
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "15px", sm: "16px", md: "17px" },
              lineHeight: 1.9,
              color: "rgba(0,0,0,0.65)",
              maxWidth: { xs: "100%", md: "520px" },
            }}
          >
            <strong>Vardhishtha</strong> is a premium raisin exporter from
            India, committed to delivering consistent quality for global
            markets. Rooted in agricultural tradition and guided by modern
            quality systems, we specialize in raisins that meet international
            standards for purity, appearance, and taste.
          </Typography>

          <Typography
            sx={{
              mt: 3,
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "15px", sm: "16px", md: "17px" },
              lineHeight: 1.9,
              color: "rgba(0,0,0,0.65)",
              maxWidth: { xs: "100%", md: "520px" },
            }}
          >
            Our raisins are cultivated in the fertile vineyards of{" "}
            <strong>Sangli</strong>, naturally sun-dried, carefully processed,
            and precision-graded to serve international importers, wholesalers,
            and food manufacturers seeking reliability at scale.
          </Typography>

          <Typography
            sx={{
              mt: 3,
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "15px", sm: "16px", md: "17px" },
              lineHeight: 1.9,
              color: "rgba(0,0,0,0.65)",
              maxWidth: { xs: "100%", md: "520px" },
            }}
          >
            From sourcing and processing to packaging and export logistics,
            every step at Vardhishtha reflects our commitment to trust,
            transparency, and long-term partnerships.
          </Typography>
        </Box>

        {/* ================= IMAGE ================= */}
        <Box
          sx={{
            position: "relative",
            borderRadius: { xs: "28px", md: "55px" },
            overflow: "hidden",
            boxShadow: {
              xs: "0 20px 40px rgba(0,0,0,0.12)",
              md: "0 40px 90px rgba(0,0,0,0.18)",
            },
            height: { xs: "260px", sm: "340px", md: "520px" },
          }}
        >
          <Box
            component="img"
            src={aboutImage}
            alt="Premium raisins from Sangli"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

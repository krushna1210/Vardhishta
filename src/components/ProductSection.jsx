import { Box, Typography } from "@mui/material";
import ProductCard from "./ProductCard";

export default function ProductSection({ id, title, products }) {
  const remainder = products.length % 3;

  return (
    <Box
      id={id}
      sx={{
        // 🔑 First section tight, others spacious
        mt:
          id === "export"
            ? { xs: 6, md: 8 }     // first section
            : { xs: 10, md: 14 },  // subsequent sections

        scrollMarginTop: "130px", // offset for sticky nav + navbar
      }}
    >
      {/* SECTION TITLE */}
      <Typography
        sx={{
          mb: { xs: 4, md: 5 },
          fontFamily: "Playfair Display, serif",
          fontSize: { xs: "35px", md: "50px" },
          fontWeight: 500,
          textAlign: "center",
          color: "#1f2933",
          letterSpacing: "-0.4px",
          lineHeight: 1.25,
        }}
      >
        {title}
      </Typography>

      {/* PRODUCT GRID */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: { xs: 3, md: 4 },
        }}
      >
        {products.map((item, index) => {
          const isLastRow =
            remainder !== 0 && index >= products.length - remainder;

          return (
            <Box
              key={index}
              sx={{
                ...(isLastRow && {
                  gridColumn: {
                    md:
                      remainder === 1
                        ? "2 / span 1" // 1 card centered
                        : "2 / span 2", // 2 cards centered
                  },
                }),
              }}
            >
              <ProductCard {...item} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

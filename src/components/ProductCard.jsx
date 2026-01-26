import { Box, Typography, Divider } from "@mui/material";
import { useState } from "react";

export default function ProductCard({
  title,
  image,
  details = [],
  interactive = true, // 🔑 KEY SWITCH
}) {
  const [open, setOpen] = useState(false);

  // 🎬 CINEMATIC EASING
  const ease = "cubic-bezier(0.25, 1, 0.35, 1)";

  const handleClick = () => {
    if (!interactive) return; // 🚫 Disable on Home
    setOpen((prev) => !prev);
  };

  return (
    <Box
      onClick={handleClick}
      sx={{
        backgroundColor: "#ffffff",
        borderRadius: "30px",
        boxShadow: "0 14px 36px rgba(0,0,0,0.14)",
        cursor: interactive ? "pointer" : "default",
        overflow: "hidden",

        // 🔑 Slow premium shadow breathing
        transition: `box-shadow 2.4s ${ease}`,

        "&:hover": interactive
          ? {
              boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
            }
          : {},
      }}
    >
      {/* ================= COLLAPSED ================= */}
      {!open && (
        <>
          <Box sx={{ p: 2.5 }}>
            <Box
              component="img"
              src={image}
              alt={title}
              sx={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "28px",
              }}
            />
          </Box>

          <Box sx={{ px: 3, pb: 3 }}>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "26px",
                fontWeight: 600,
                color: "#1f2933",
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              {title}
            </Typography>
          </Box>
        </>
      )}

      {/* ================= EXPANDED (PRODUCTS ONLY) ================= */}
      {interactive && open && (
        <Box sx={{ p: 3 }}>
          {/* TOP SECTION */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 2, md: 4 },
              mb: 3,
            }}
          >
            <Box
              component="img"
              src={image}
              alt={title}
              sx={{
                width: { xs: 120, sm: 180, md: 260 },
                height: { xs: 90, sm: 130, md: 170 },
                objectFit: "cover",
                borderRadius: "24px",
                flexShrink: 0,
              }}
            />

            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: { xs: "20px", md: "32px" },
                fontWeight: 600,
                color: "#1f2933",
                lineHeight: 1.2,
                maxWidth: { xs: "160px", md: "380px" },
              }}
            >
              {title}
            </Typography>
          </Box>

          {/* DETAILS — ULTRA SLOW CINEMATIC */}
          <Box
            sx={{
              opacity: open ? 1 : 0,
              transition: `opacity 3s ${ease}`,
            }}
          >
            {details.map((item, index) => (
              <Box
                key={index}
                sx={{
                  mb: 1.8,
                  transform: open ? "translateY(0)" : "translateY(14px)",
                  transition: `transform 3s ${ease}`,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "15px",
                    color: "#6c7179",
                    fontWeight: 500,
                    mb: 0.4,
                  }}
                >
                  {item.label}
                </Typography>

                <Typography
                  sx={{
                    fontSize: "26px",
                    color: "#1f2933",
                    fontWeight: 600,
                    lineHeight: 1.25,
                  }}
                >
                  {item.value}
                </Typography>

                <Divider
                  sx={{
                    mt: 1.6,
                    borderBottomWidth: "2px",
                    borderColor: "rgba(0,0,0,0.28)",
                  }}
                />
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}

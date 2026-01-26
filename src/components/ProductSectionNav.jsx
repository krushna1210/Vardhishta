import { Box, Button } from "@mui/material";

export default function ProductSectionNav() {
  const smoothScrollTo = (targetY, duration = 1100) => {
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    let startTime = null;

    const easeInOutCubic = (t) =>
      t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animation = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const offset = 170; // navbar + sticky nav height
    const targetY =
      el.getBoundingClientRect().top +
      window.pageYOffset -
      offset;

    smoothScrollTo(targetY);
  };

  return (
    <Box
      sx={{
        position: "sticky",
        top: "80px",
        zIndex: 10,
        mt: 4,
        mb: 6,
        py: 2,
        display: "flex",
        justifyContent: "center",
        gap: { xs: 2, md: 3 },
        backgroundColor: "rgba(255,248,232,0.92)",
        backdropFilter: "blur(6px)",
      }}
    >
      <Button
        onClick={() => handleScroll("export")}
        sx={{
          px: { xs: 4, md: 5 },
          py: { xs: 1.6, md: 1.8 },
          borderRadius: "999px",
          backgroundColor: "#1f2933",
          color: "#ffffff",
          fontFamily: "Inter, sans-serif",
          fontSize: { xs: "14px", md: "20px" },
          fontWeight: 600,
          textTransform: "none",
          boxShadow: "0 10px 26px rgba(0,0,0,0.18)",
          "&:hover": { backgroundColor: "#000" },
        }}
      >
        Export Grade
      </Button>

      <Button
        onClick={() => handleScroll("domestic")}
        sx={{
          px: { xs: 4, md: 5 },
          py: { xs: 1.6, md: 1.8 },
          borderRadius: "999px",
          backgroundColor: "#ffffff",
          color: "#1f2933",
          fontFamily: "Inter, sans-serif",
          fontSize: { xs: "14px", md: "20px" },
          fontWeight: 600,
          textTransform: "none",
          boxShadow: "0 10px 26px rgba(0,0,0,0.14)",
          border: "1px solid #e5e5e5",
          "&:hover": { backgroundColor: "#f5f5f5" },
        }}
      >
        Domestic Selection
      </Button>
    </Box>
  );
}

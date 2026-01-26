import { useState } from "react";
import { Box, Typography, TextField, Button, Stack } from "@mui/material";
import emailjs from "@emailjs/browser";
import contactImage from "../assets/hero-raisins7.png";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const SERVICE_ID = "YOUR_SERVICE_ID";
    const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
    const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

    // If EmailJS IDs are still placeholders, fall back to mailto (opens user's mail client)
    if (
      SERVICE_ID.includes("YOUR_") ||
      TEMPLATE_ID.includes("YOUR_") ||
      PUBLIC_KEY.includes("YOUR_")
    ) {
      const to = "vardhishthatradingcompany@gmail.com";
      const subject = encodeURIComponent(`Contact from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`
      );
      // open mail client
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      setSubmitted(true);
      return;
    }

    // Otherwise try EmailJS (requires real service/template/public key)
    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          to_email: "vardhishthatradingcompany@gmail.com",
        },
        PUBLIC_KEY
      )
      .then(
        () => {
          setSubmitted(true);
          setFormData({ name: "", email: "", message: "" });
        },
        () => {
          alert("Failed to send message ❌");
        }
      );
  };

  const [submitted, setSubmitted] = useState(false);

  return (
    <Box sx={{ backgroundColor: "#FFF8E8" }}>
      <Box
        sx={{
          maxWidth: "1320px",
          mx: "auto",
          px: { xs: 3, md: 6 },
          py: { xs: 12, md: 20 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "420px 1fr" },
          gap: { xs: 8, md: 14 },
          alignItems: "center",
        }}
      >
        {/* LEFT CONTENT */}
        <Box>
          <Typography
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: { xs: "42px", md: "64px" },
              fontWeight: 600,
              lineHeight: 1.05,
              color: "#1f2933",
            }}
          >
            VARDHISHTHA PVT. LTD.
          </Typography>

          <Typography
            sx={{
              mt: 3,
              fontSize: "16px",
              lineHeight: 1.8,
              color: "rgba(0,0,0,0.7)",
              maxWidth: "380px",
            }}
          >
            Indian Raisins Supplier & Exporter <br />
            General Merchant & Commission Agent
          </Typography>

          {/* CONTACT DETAILS */}
          <Stack spacing={1.5} sx={{ mt: 4 }}>
            <Typography fontWeight={600}>
              📞 7721833210, 8080857569, 8483840019
            </Typography>

            <Typography fontWeight={600}>
              ✉️ vardhishthatradingcompany@gmail.com
            </Typography>

            <Typography sx={{ fontSize: "14px", color: "rgba(0,0,0,0.7)" }}>
              📍 Shop No. 3, Near Icici Bank, Ganpati Mandir Road, Joshi Galli,
              Tasgaon, Tal: Tasgaon – 416312, Sangli, Maharashtra, India
            </Typography>
          </Stack>
        </Box>

        {/* IMAGE + FORM */}
        <Box
          sx={{
            position: "relative",
            borderRadius: "55px",
            overflow: "hidden",
            boxShadow: "0 40px 90px rgba(0,0,0,0.18)",
          }}
        >
          <Box
            component="img"
            src={contactImage}
            alt="Raisins background"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              position: "absolute",
              inset: 0,
              filter: "brightness(0.82)",
            }}
          />

          <Box
            sx={{
              position: "relative",
              backgroundColor: "#fff",
              borderRadius: "36px",
              p: { xs: 4, md: 5 },
              maxWidth: "560px",
              mx: "auto",
              my: { xs: 5, md: 7 },
              boxShadow: "0 28px 70px rgba(0,0,0,0.15)",
            }}
          >
            {submitted ? (
              <Box sx={{ textAlign: "center", py: 6 }}>
                <Typography sx={{ fontSize: 22, fontWeight: 700, mb: 2 }}>
                  Thank you
                </Typography>
                <Typography sx={{ color: "rgba(0,0,0,0.7)", mb: 3 }}>
                  Visit us again — our member will contact you shortly.
                </Typography>
                <Button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", message: "" });
                  }}
                  sx={{ mt: 2 }}
                >
                  Back to form
                </Button>
              </Box>
            ) : (
              <Box component="form" onSubmit={handleSubmit}>
                <Typography fontWeight={800} mb={0.5}>
                  NAME
                </Typography>
                <TextField
                  fullWidth
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  variant="standard"
                  InputProps={{ disableUnderline: true }}
                  sx={{
                    mb: 3,
                    background: "#F6F6F6",
                    borderRadius: "14px",
                    px: 2,
                  }}
                  required
                />

                <Typography fontWeight={800} mb={0.5}>
                  EMAIL
                </Typography>
                <TextField
                  fullWidth
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="yourname@email.com"
                  variant="standard"
                  InputProps={{ disableUnderline: true }}
                  sx={{
                    mb: 3,
                    background: "#F6F6F6",
                    borderRadius: "14px",
                    px: 2,
                  }}
                  required
                />

                <Typography fontWeight={800} mb={0.5}>
                  MESSAGE
                </Typography>
                <TextField
                  fullWidth
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Drop your message"
                  multiline
                  rows={4}
                  variant="standard"
                  InputProps={{ disableUnderline: true }}
                  sx={{
                    mb: 4,
                    background: "#F6F6F6",
                    borderRadius: "14px",
                    px: 2,
                  }}
                  required
                />

                <Button
                  type="submit"
                  fullWidth
                  sx={{
                    height: "56px",
                    borderRadius: "999px",
                    backgroundColor: "#1f2933",
                    color: "#fff",
                    "&:hover": {
                      backgroundColor: "#6BAE4F",
                      color: "#111",
                    },
                  }}
                >
                  Submit ●
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

import React from "react";
import {
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
} from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { useSelector } from "react-redux";

const Discount = () => {
  const AllBooks = useSelector((state) => state.book.AllBooks);

  // Filter books with discounts (assuming books have a discount field)
  const discountedBooks = AllBooks.filter((book) => book.discount > 0);

  return (
    <Box
      sx={{
        width: "75%",
        margin: "auto",
        marginTop: "30px",
        marginBottom: "30px",
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          backgroundColor: "#A03037",
          color: "white",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      >
        <LocalOfferIcon sx={{ fontSize: 40, marginRight: 2 }} />
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Special Discounts
        </Typography>
      </Box>

      {/* Discount Info */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 3,
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <Chip
          label="Up to 50% OFF"
          color="error"
          sx={{ fontSize: "16px", padding: "20px 10px" }}
        />
        <Chip
          label="Limited Time Offer"
          color="warning"
          sx={{ fontSize: "16px", padding: "20px 10px" }}
        />
        <Chip
          label="Free Shipping"
          color="success"
          sx={{ fontSize: "16px", padding: "20px 10px" }}
        />
      </Box>

      {/* Books Grid */}
      {discountedBooks.length > 0 ? (
        <Grid container spacing={3}>
          {discountedBooks.map((book, index) => (
            <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  transition: "transform 0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: 6,
                  },
                }}
              >
                {/* Discount Badge */}
                <Chip
                  label={`${book.discount}% OFF`}
                  color="error"
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    zIndex: 1,
                    fontWeight: "bold",
                  }}
                />

                <CardMedia
                  component="img"
                  height="200"
                  image={book.image || "https://via.placeholder.com/150"}
                  alt={book.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    gutterBottom
                    variant="h6"
                    component="div"
                    sx={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {book.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {book.author}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      marginTop: 2,
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{ color: "#A03037", fontWeight: "bold" }}
                    >
                      ₹{(book.price * (1 - book.discount / 100)).toFixed(2)}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ textDecoration: "line-through", color: "gray" }}
                    >
                      ₹{book.price}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "300px",
          }}
        >
          <Typography variant="h5" color="text.secondary">
            No discounted books available at the moment
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default Discount;

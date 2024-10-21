import { Box } from "@mui/material";

const MediaSlider = ({ children }: any) => {
  return (
    <Box
      sx={{
        width: "100%",
        "& .slick-slider": {
          pb: 5,
        },
        "& .slick-track": {
          display: "flex",
          "& .slick-slide": {
            "& > div": {
              height: "100%",
            },
          },
        },
        "& .slick-slide img": {
          display: "inline-block",
        },
        "& .slick-dots": {
          width: "100%",
          bottom: 10,
          "& li": {
            flex: 1,
            width: 100,
            height: 5,
            "& button": {
              height: 5,
              padding: 0,
              width: 100,
            },
            "& button:before": {
              fontSize: 0,
              backgroundColor: (theme) => theme.palette.primary.light,
              width: 100,

              height: 5,
            },
          },
        },
      }}
    >
      {children}
    </Box>
  );
};

export default MediaSlider;

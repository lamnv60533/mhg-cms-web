import { ImageSharp } from "@mui/icons-material";
import { Avatar, Box, lighten } from "@mui/material";
import Slider from "react-slick";

const ImageSlider = ({
  afterChange,
  index,
  images,
  height
}: {
  images: string[];
  index?: number;
  height?: number;
  afterChange?: (currentSlide: number) => void;
}) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    afterChange: afterChange
  };

  return (
    <MediaSlider
      sx={{
        width: "100%",
        maxWidth: 600, // Adjust max-width as needed
        mx: "auto", // Center horizontally
        overflow: "hidden"
      }}
    >
      <Slider
        ref={(slider) => {
          const innerSlider = slider && (slider.innerSlider as unknown as any);
          if (
            innerSlider &&
            index &&
            innerSlider.state.currentSlide !== index
          ) {
            innerSlider.slickGoTo(index);
          }
        }}
        {...settings}
      >
        {images.map((image, index) => (
          <Box
            key={index}
            sx={{
              width: "100%",
              height: height ?? "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden"
            }}
          >
            <Avatar
              variant="square"
              src={image}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            >
              <ImageSharp
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />
            </Avatar>
          </Box>
        ))}
      </Slider>
    </MediaSlider>
  );
};

const MediaSlider = ({ children }: any) => {
  return (
    <Box
      sx={{
        width: "100%",
        "& .slick-slider": {
          pb: 5
        },
        "& .slick-track": {
          display: "flex",
          "& .slick-slide": {
            "& > div": {
              height: "100%"
            }
          }
        },
        "& .slick-slide img": {
          display: "inline-block"
        },
        "& .slick-dots": {
          bottom: 0,
          "& li": {
            width: 10,
            height: 10,
            "& button": {
              width: 10,
              height: 10,
              padding: 0
            },
            "& button:before": {
              fontSize: 0,
              backgroundColor: (theme) =>
                lighten(theme.palette.common.black, 0.5),
              width: 10,
              height: 10,
              borderRadius: "50%"
            }
          }
        }
      }}
    >
      {children}
    </Box>
  );
};

export default ImageSlider;

import { TrainingType } from "@crema/constants/AppEnums";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import MenuAction from "@csm/components/MenuAction";
import { Box, Typography } from "@mui/material";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import YouTube from "react-youtube";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

export interface TrainingItem {
  id: string;
  title: string;
  description: string;
  images: string[];
  videos: string[];
  category: string;
  duration: string;
  price: number;
  rating: number;
  status: string;
  trainingType: TrainingType;
  thumbnail?: string;
  youtubeURL: string;
  subCategory?: string[];
  content?: string;
}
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

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: false,
};
const options = {
  width: "345px",
  height: "246px",
  playerVars: {
    autoplay: 0, // Only autoplay the active slide
    controls: 0,
    showinfo: 0,
    modestbranding: 0,
    rel: 0,
  },
};

const TrainingCellItem = ({ item }: { item: TrainingItem }) => {
  const navigate = useNavigate();
  const getYouTubeVideoId = useCallback((url: string) => {
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|embed|e)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  }, []);
  return (
    <Box
      width={345}
      height={"fit-content"}
      borderRadius={"10px"}
      overflow="hidden"
      boxShadow={
        "0px 2px 4px rgba(0, 0, 0, 0.05), 0px 4px 8px rgba(0, 0, 0, 0.05)"
      }
    >
      <MediaSlider
        sx={{
          width: "100%",
          mx: "auto", // Center horizontally
          overflow: "hidden",
        }}
      >
        <Slider {...settings}>
          {item.videos.map((url, index) => (
            <YouTube
              key={"video" + index}
              videoId={getYouTubeVideoId(url)}
              opts={options}
            />
          ))}
        </Slider>
      </MediaSlider>
      <Box display="flex" flexDirection="column" px={5}>
        <Typography fontSize={20} fontWeight={600}>
          {item.title}
        </Typography>
        <Typography paddingY={3} fontSize={15}>
          {item.description}
        </Typography>
        <Box
          display="flex"
          height="fit-content"
          justifyContent="space-between"
          pb={3}
        >
          <BadgeCustom
            height="fit-content"
            width="fit-content"
            color="#0A8A30"
            value={item.status}
          />
          <MenuAction
            style={undefined}
            onEdit={function (): void {
              navigate(`/training/edit`, { state: { selectedProd: item } });
            }}
            onDelete={function (): void {
              throw new Error("Function not implemented.");
            }}
            onStop={function (): void {
              throw new Error("Function not implemented.");
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default TrainingCellItem;

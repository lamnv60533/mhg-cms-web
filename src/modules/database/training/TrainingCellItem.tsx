import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import MenuAction from "@csm/components/MenuAction";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import { Box, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import ReactPlayer from "react-player";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { getThumbnailImg } from "../../../utils/helper";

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

const TrainingCellItem = ({
  item,
  onDelete,
}: {
  item: TrainingItem;
  onDelete: (id: string) => void;
}) => {
  const navigate = useNavigate();
  const { messages } = useIntl();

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
      {item.link_URL && (
        <MediaSlider
          sx={{
            width: "100%",
            mx: "auto", // Center horizontally
            overflow: "hidden",
          }}
        >
          <Slider {...settings}>
            {[item?.link_URL].map((url, index) => (
              <ReactPlayer
                key={"video" + index}
                controls={false}
                width={345}
                height={246}
                light={item.link_thumbnail ?? getThumbnailImg(url)}
                url={url}
              />
            ))}
          </Slider>
        </MediaSlider>
      )}
      <Box display="flex" flexDirection="column" px={5}>
        <Typography fontSize={20} fontWeight={600}>
          {item.name}
        </Typography>
        <Typography paddingY={3} fontSize={15}>
          {item.target}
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
            value={
              (item.status_train
                ? messages["common.active"]
                : messages["common.inactive"]) as string
            }
          />
          <MenuAction
            style={undefined}
            onEdit={function (): void {
              navigate(`/training/edit`, { state: { selectedProd: item } });
            }}
            onDelete={() => onDelete(item.id)}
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

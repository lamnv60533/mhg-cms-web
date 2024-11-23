import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { mediaSliderConfig } from "@crema/constants/defaultConfig";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import MediaSliderContainer from "@csm/components/Container/MediaSliderContainer";
import MenuAction from "@csm/components/MenuAction";
import { mapStatus, Status } from "@csm/constants/AppEnums";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import { Box, Typography } from "@mui/material";
import ReactPlayer from "react-player";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import { getThumbnailImg } from "../../../utils/helper";

const TrainingCellItem = ({
  item,
  onDelete,
  onActive
}: {
  item: TrainingItem;
  onDelete: (id: string) => void;
  onActive: (data: TrainingItem, value: Status) => void;
}) => {
  const navigate = useNavigate();

  return (
    <Box
      minWidth={250}
      maxWidth={345}
      height={471}
      borderRadius={"10px"}
      overflow="hidden"
      boxShadow={
        "0px 2px 4px rgba(0, 0, 0, 0.05), 0px 4px 8px rgba(0, 0, 0, 0.05)"
      }
    >
      {item.link_URL && (
        <MediaSliderContainer
          sx={{
            width: "100%",
            mx: "auto", // Center horizontally
            overflow: "hidden"
          }}
        >
          <Slider {...mediaSliderConfig}>
            {[item?.link_URL].map((url, index) => (
              <ReactPlayer
                key={"video" + index}
                controls={false}
                width={"100%"}
                height={246}
                light={item.link_thumbnail ?? getThumbnailImg(url)}
                url={url}
              />
            ))}
          </Slider>
        </MediaSliderContainer>
      )}
      <Box display="flex" flexDirection="column" px={5}>
        <Typography
          fontSize={20}
          minHeight={60}
          fontWeight={600}
          overflow="hidden"
          textOverflow="ellipsis"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical"
          }}
        >
          {item.name}
        </Typography>
        <Typography
          marginY={3}
          minHeight={69}
          height={69}
          fontSize={15}
          overflow="hidden"
          textOverflow="ellipsis"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            overflow: "hidden",
            WebkitBoxOrient: "vertical"
          }}
        >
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
            color={mapStatus[item.status]?.color}
            value={mapStatus[item.status].text}
          />
          <MenuAction
            style={undefined}
            onEdit={function (): void {
              navigate(`/training/edit`, { state: { selectedProd: item } });
            }}
            permittedRole={[RoutePermittedRoleWrite.Training]}
            status={item.status}
            onDelete={() => onDelete(item.id)}
            onStop={(value) => onActive(item, value)}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default TrainingCellItem;

import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import { mediaSliderConfig } from "@crema/constants/defaultConfig";
import BadgeCustom from "@csm/components/Badge/BadgeCustom";
import MediaSliderContainer from "@csm/components/Container/MediaSliderContainer";
import MenuAction from "@csm/components/MenuAction";
import AutoScaleText from "@csm/components/ScaleText/AutoScaleText";
import { Status, mapStatus } from "@csm/constants/AppEnums";
import { CampaignItem } from "@csm/constants/AppInterfaces";
import { Box, MenuItem, Typography } from "@mui/material";
import moment from "moment";
import { useState } from "react";
import { BsCalendar2Check, BsClock, BsEye } from "react-icons/bs";
import { FormattedMessage } from "react-intl";
import ReactPlayer from "react-player";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import dbIcon from "../../../assets/icon/db.png";
import logo from "../../../assets/icon/mahai_logo.png";
import { getThumbnailImg } from "../../../utils/helper";
import PreviewModal from "./PreviewCampaign/PreviewModal";
const CampaignCell = ({
  item,
  onDelete,
  onActive
}: {
  item: CampaignItem;
  onDelete: (id: string) => void;
  onActive: (data: CampaignItem, value: Status) => void;
}) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Box
        maxWidth={345}
        minWidth={310}
        height={461}
        borderRadius={"10px"}
        overflow="hidden"
        boxShadow={
          "0px 2px 4px rgba(0, 0, 0, 0.05), 0px 4px 8px rgba(0, 0, 0, 0.05)"
        }
      >
        {item.training ? (
          item.training?.link_URL && (
            <MediaSliderContainer
              sx={{
                width: "100%",
                mx: "auto",
                overflow: "hidden"
              }}
            >
              <Slider {...mediaSliderConfig}>
                {[item?.training?.link_URL].map((url, index) => (
                  <ReactPlayer
                    key={"video" + index}
                    controls={false}
                    width={"100%"}
                    height={246}
                    light={
                      item?.training?.link_thumbnail ?? getThumbnailImg(url)
                    }
                    url={url}
                  />
                ))}
              </Slider>
            </MediaSliderContainer>
          )
        ) : (
          <Box
            component="img"
            src={logo}
            sx={{
              width: "100%",
              height: 266
            }}
          ></Box>
        )}
        <Box display="flex" flexDirection="column" px={5}>
          <Typography
            fontSize={20}
            textOverflow="ellipsis"
            whiteSpace="nowrap"
            overflow="hidden"
            fontWeight={600}
          >
            {item.name}
          </Typography>
          <Typography paddingY={2} minHeight={"61px"} fontSize={15}>
            {item.descriptions}
          </Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <BsClock
              size={12}
              style={{
                marginTop: 2
              }}
            />
            <Typography fontSize={12}>
              <FormattedMessage
                id={"campaign.startAt"}
                values={{
                  time: moment(item.start_date).format("HH:mm")
                }}
              />
            </Typography>
          </Box>
          <Box display="flex" alignItems="center" paddingY={2} gap={2}>
            <BsCalendar2Check
              style={{
                marginTop: 2
              }}
              size={12}
            />
            <Typography fontSize={12}>
              <i>{`${moment(item.start_date).format("DD/MM/YYYY")} - ${moment(item.end_date).format("DD/MM/YYYY")}`}</i>
            </Typography>
          </Box>
          <Box
            display="flex"
            height="fit-content"
            justifyContent="space-between"
            alignItems="center"
            pb={3}
          >
            <BadgeCustom
              p={2.5}
              width="fit-content"
              mr={2}
              color={mapStatus[item.status]?.color}
              value={mapStatus[item.status].text}
            />
            <Box display="flex" alignItems="center" gap={1}>
              <BadgeCustom
                backgroundColor="#FFF2C5"
                width="100px"
                color={"#C27133"}
                height="36px"
                p={2.5}
                value={
                  <Box
                    height="100%"
                    display="flex"
                    justifyContent={"center"}
                    alignItems="center"
                    fontSize={12}
                    fontWeight="medium"
                  >
                    <Box
                      width={14}
                      height={14}
                      marginTop={"1px"}
                      marginRight={"7px"}
                      component={"img"}
                      src={dbIcon}
                    />
                    <AutoScaleText defaultFontSize={12}>
                      {`${item.point_amount ?? 0} điểm`}
                    </AutoScaleText>
                  </Box>
                }
              />
              <MenuAction
                onEdit={function (): void {
                  navigate(`/campaign/edit`, { state: { selectedProd: item } });
                }}
                editLabel="Chi tiết"
                permittedRole={RoutePermittedRoleWrite.Campaign}
                status={item.status}
                onDelete={() => onDelete(item.id)}
                onStop={(value) =>
                  onActive(
                    {
                      ...item,
                      trainingId:
                        typeof item.trainingId === "string" && item.trainingId
                          ? {
                              id: item.trainingId
                            }
                          : undefined,
                      surveyId:
                        typeof item.surveyId === "string" && item.surveyId
                          ? {
                              id: item.surveyId
                            }
                          : undefined
                    },
                    value
                  )
                }
                options={[
                  <MenuItem
                    key={"preview"}
                    sx={{
                      color: "green"
                    }}
                    onClick={() => setOpen(true)}
                    disableRipple
                  >
                    <BsEye
                      style={{
                        marginTop: "2px",
                        width: "20px",
                        marginRight: "8px"
                      }}
                    />
                    <FormattedMessage id={"common.preview"} />
                  </MenuItem>
                ]}
              />
            </Box>
          </Box>
        </Box>
      </Box>
      <PreviewModal
        open={open}
        handleClose={() => setOpen(false)}
        trainingItem={item.training}
        surveyItem={item.survey}
        campaignItem={item}
      />
    </>
  );
};

export default CampaignCell;

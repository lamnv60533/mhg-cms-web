import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppsContainer from "@crema/components/AppsContainer";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import useTraining from "@crema/hooks/training/useTraining";
import ButtonRound from "@csm/components/Button/ButtonRound";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import CategoryFilter from "./CategoryFilter";
import TrainingCellItem from "./TrainingCellItem";

const Training = () => {
  const navigate = useNavigate();
  const { messages } = useIntl();
  const [selectedItem, setSelectedItem] = useState("Tất cả khoá đào tạo");
  const { loading, data, total, page } = useTraining();
  const handleButtonClick = (item) => {
    setSelectedItem(item);
  };

  return (
    <AppAnimate animation="transition.slideUpIn" delay={200}>
      <AppsContainer title={messages["sidebar.data.training"] as string}>
        <AppsHeader>
          <Box width="100%" display="flex" flexDirection="column">
            <CardTableHeader
              onSearch={function (e: string): void {
                throw new Error("Function not implemented.");
              }}
              onPageChange={(_, value: number) => {
                page.value = value;
              }}
              listLength={data?.length}
              totalProducts={total}
              page={page.value}
              trailingButton={
                <ButtonRound onClick={() => navigate("/training/add")}>
                  <BsPlusLg
                    style={{
                      marginRight: 5,
                      marginTop: 3,
                    }}
                  />
                  <Typography lineHeight={1}>
                    {messages["common.addNew"] as string}
                  </Typography>
                </ButtonRound>
              }
            />
            <CategoryFilter
              selectedItem={selectedItem}
              handleButtonClick={handleButtonClick}
            />
          </Box>
        </AppsHeader>
        {loading ? (
          <AppLoader />
        ) : (
          <Box
            sx={{
              flex: 1,
              overflow: "overlay",
              paddingY: 8,
              paddingX: 8,
              display: "flex",
              flexWrap: "wrap",

              gap: 10,
            }}
          >
            {data?.map((item) => (
              <TrainingCellItem key={item.id} item={item} />
            ))}
            {/* <TrainingCellItem
            item={{
              id: "1",
              title: "Khoá học React",
              description:
                "Mục tiêu khoá đào tạo chiên gà ngon, This is a extensive course for learning",
              images: [
                "https://via.placeholder.com/150",
                "https://via.placeholder.com/150",
                "https://via.placeholder.com/150",
              ],
              videos: [
                "https://www.youtube.com/watch?v=Ke90Tje7VS0",
                "https://www.youtube.com/watch?v=Ke90Tje7VS0",
                "https://www.youtube.com/watch?v=Ke90Tje7VS0",
              ],
              category: "React",
              duration: "3 tháng",
              price: 100,
              rating: 5,
              status: "inactive",
              trainingType: TrainingType.ONLINE,
              youtubeURL: "https://www.youtube.com/watch?v=Ke90Tje7VS0",
            }}
          /> */}
          </Box>
        )}
      </AppsContainer>
    </AppAnimate>
  );
};

export default Training;

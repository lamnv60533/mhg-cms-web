import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppsContainer from "@crema/components/AppsContainer";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import { Box, css } from "@mui/material";
import { useState } from "react";
import { useIntl } from "react-intl";
import CategoryFilter from "./CategoryFilter";
import TrainingCellItem from "./TrainingCellItem";

const customScrollbar = css`
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 4px;
    border: 2px solid transparent;
    background-clip: content-box;
  }
`;
const Training = () => {
  const { messages } = useIntl();
  const [selectedItem, setSelectedItem] = useState("Tất cả khoá đào tạo");

  const handleButtonClick = (item) => {
    setSelectedItem(item);
  };

  const loading = false;
  return loading ? (
    <AppLoader />
  ) : (
    <AppAnimate animation="transition.slideUpIn" delay={200}>
      <AppsContainer title={messages["sidebar.data.training"] as string}>
        <AppsHeader>
          <Box width="100%" display="flex" flexDirection="column">
            <CardTableHeader
              onSearch={function (e: string): void {
                throw new Error("Function not implemented.");
              }}
              onPageChange={function (event: any, value: number): void {
                throw new Error("Function not implemented.");
              }}
              viewType={""}
              listLength={5}
              totalProducts={1}
              page={0}
              setViewType={function (data: string): void {
                throw new Error("Function not implemented.");
              }}
            />
            <CategoryFilter
              selectedItem={selectedItem}
              handleButtonClick={handleButtonClick}
            />
          </Box>
        </AppsHeader>
        <Box
          sx={{
            flex: 1,
            overflow: "overlay",
            paddingY: 8,
            paddingX: 8,
            display: "grid",
            //add gap between grid items
            //grid height fit child content
            gridAutoRows: "min-content",
            gridTemplateColumns: "repeat(auto-fill, minmax(345px, 1fr))",
            gap: 10,
          }}
        >
          <TrainingCellItem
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
              status: "Đang mở",
            }}
          />
          <TrainingCellItem
            item={{
              id: "1",
              title: "Khoá học React",
              description:
                "Mục tiêu khoá đào tạo chiên gà ngon, This is a extensive course for learning , This is a extensive course for learning , This is a extensive course for learning, ",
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
              status: "Đang mở",
            }}
          />
          <TrainingCellItem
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
              status: "Đang mở",
            }}
          />
          <TrainingCellItem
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
              status: "Đang mở",
            }}
          />
          <TrainingCellItem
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
              status: "Đang mở",
            }}
          />
          <TrainingCellItem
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
              status: "Đang mở",
            }}
          />
          <TrainingCellItem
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
              status: "Đang mở",
            }}
          />
        </Box>
      </AppsContainer>
    </AppAnimate>
  );
};

export default Training;

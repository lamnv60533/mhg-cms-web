import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppsContainer from "@crema/components/AppsContainer";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import ButtonAdd from "@csm/components/Button/ButtonAdd";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CategoryFilter from "@csm/components/CategoryFilter";
import TagFilter from "@csm/components/TagFilter";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import { Box } from "@mui/material";
import { batch } from "@preact/signals-react";
import { useState } from "react";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import TrainingCellItem from "./TrainingCellItem";

const Training = () => {
  const navigate = useNavigate();
  const { messages } = useIntl();
  const [selectedItem, setSelectedItem] = useState(-1);
  const [tagSelect, setTagSelect] = useState<string[]>([]);
  const {
    loading,
    data,
    total,
    page,
    tag,
    category,
    handleRemove,
    handleUpdateStatus,
    handleSearch
  } = useCommonGetList<TrainingItem>({
    url: "/training",
    additionalParams: {
      status: ["ACTIVE", "INACTIVE"]
    },
    permittedRole: [RoutePermittedRoleWrite.Training]
  });

  const handleButtonClick = (item: number) => {
    batch(() => {
      category.value = item;
      page.value = 0;
    });
    setSelectedItem(item);
  };

  const handleButtonClickTag = (item: string) => {
    batch(() => {
      const newTags = tagSelect.includes(item)
        ? tagSelect.filter((tag) => tag !== item)
        : [...tagSelect, item];
  
      tag.value = newTags;
      setTagSelect(newTags);
      page.value = 0;
    });
  };
  return (
    <AppAnimate animation="transition.slideUpIn" delay={200}>
      <AppsContainer title={messages["sidebar.data.training"] as string}>
        <AppsHeader>
          <Box width="100%" display="flex" flexDirection="column">
            <CardTableHeader
              onSearch={handleSearch}
              onPageChange={(_, value: number) => {
                page.value = value;
              }}
              listLength={data?.length}
              totalProducts={total}
              page={page.value}
              trailingButton={
                <ButtonAdd
                  permittedRole={RoutePermittedRoleWrite.Training}
                  onClick={() => navigate("/training/add")}
                />
              }
            />
            <CategoryFilter
              selectedItem={selectedItem}
              handleButtonClick={handleButtonClick}
            />
            <TagFilter
              selectedItem={tagSelect}
              handleButtonClick={handleButtonClickTag}
            />
          </Box>
        </AppsHeader>
        {loading ? (
          <AppLoader />
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 10,
              paddingY: 8,
              paddingX: 8
            }}
            overflow="overlay"
          >
            {data?.map((item) => (
              <TrainingCellItem
                key={item.id}
                item={item}
                onActive={handleUpdateStatus}
                onDelete={handleRemove}
              />
            ))}
          </Box>
        )}
      </AppsContainer>
    </AppAnimate>
  );
};

export default Training;

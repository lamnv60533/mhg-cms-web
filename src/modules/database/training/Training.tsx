import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppsContainer from "@crema/components/AppsContainer";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import { RoutePermittedRoleWrite } from "@crema/constants/AppEnums";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import ButtonRound from "@csm/components/Button/ButtonRound";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CategoryFilter from "@csm/components/CategoryFilter";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import { Box, Typography } from "@mui/material";
import { batch } from "@preact/signals-react";
import { useState } from "react";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import TrainingCellItem from "./TrainingCellItem";

const Training = () => {
  const navigate = useNavigate();
  const { messages } = useIntl();
  const [selectedItem, setSelectedItem] = useState(-1);
  const {
    loading,
    data,
    total,
    page,
    category,
    handleRemove,
    handleUpdateStatus,
    handleSearch
  } = useCommonGetList<TrainingItem>({
    url: "/training",
    permittedRole: [RoutePermittedRoleWrite.Training]
  });

  const handleButtonClick = (item: number) => {
    batch(() => {
      category.value = item;
      page.value = 0;
    });
    setSelectedItem(item);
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
                <ButtonRound onClick={() => navigate("/training/add")}>
                  <BsPlusLg
                    style={{
                      marginRight: 5,
                      marginTop: 3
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

              gap: 10
            }}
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

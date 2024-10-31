import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppsContainer from "@crema/components/AppsContainer";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import useCommonGetList from "@crema/hooks/useCommonGetList";
import ButtonRound from "@csm/components/Button/ButtonRound";
import CardTableHeader from "@csm/components/CardHeaderWithSearch";
import CategoryFilter from "@csm/components/CategoryFilter";
import { CampaignProcessStatus } from "@csm/constants/AppEnums";
import { CampaignItem } from "@csm/constants/AppInterfaces";
import { Box, Typography } from "@mui/material";
import { batch, useSignal } from "@preact/signals-react";
import { useState } from "react";
import { BsPlusLg } from "react-icons/bs";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import CampaignCell from "./CampaignCell";

const Campaign = () => {
  const navigate = useNavigate();
  const { messages } = useIntl();
  const [selectedItem, setSelectedItem] = useState<string>(
    CampaignProcessStatus.ALL
  );
  const startDate = useSignal<string>();
  const endDate = useSignal<string>();
  const {
    loading,
    data,
    total,
    page,
    category,
    handleRemove,
    handleUpdateStatus,
  } = useCommonGetList<CampaignItem>({
    url: "/campaigns",
    additionalParams: {
      startDate: startDate.value,
      endDate: endDate.value,
    },
  });

  const handleButtonClick = (item: string) => {
    batch(() => {
      // category.value = item;
      switch (item) {
        case CampaignProcessStatus.ALL:
          startDate.value = undefined;
          endDate.value = undefined;
          break;
        default:
          startDate.value = undefined;
          endDate.value = undefined;
          break;
        // case CampaignProcessStatus.INPROCESS:
        //   startDate.value = moment().format("YYYY-MM-DD");
        //   endDate.value = undefined;
        //   break;
        // case CampaignProcessStatus.COMPLETED:
        //   endDate.value = moment().format("YYYY-MM-DD");
        //   startDate.value = undefined;
        //   break;
        // case CampaignProcessStatus.NOT_STARTED:
        //   startDate.value = moment().add(1, "d").format("YYYY-MM-DD");
        //   break;
        // case CampaignProcessStatus.INCOMMING:
        //   startDate.value = moment().add(2, "d").format("YYYY-MM-DD");
        //   endDate.value = undefined;
        //   break;
      }

      page.value = 0;
    });
    setSelectedItem(item);
  };
  return (
    <AppAnimate animation="transition.slideUpIn" delay={200}>
      <AppsContainer title={messages["sidebar.data.campaign"] as string}>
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
                <ButtonRound onClick={() => navigate("/campaign/add")}>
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
              categoriesList={Object.values(CampaignProcessStatus).map(
                (item) => ({
                  id: item,
                  name: messages[
                    `campaign.filter.${item.toLocaleLowerCase()}`
                  ] as string,
                })
              )}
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
              <CampaignCell
                key={item.id}
                item={item}
                onDelete={handleRemove}
                onActive={handleUpdateStatus}
              />
            ))}
          </Box>
        )}
      </AppsContainer>
    </AppAnimate>
  );
};

export default Campaign;

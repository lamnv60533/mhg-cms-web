import React from "react";
import { useIntl } from "react-intl";
import { Hidden } from "@mui/material";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsPagination from "@crema/components/AppsPagination";
import Box from "@mui/material/Box";
import AppSearchBar from "@crema/components/AppSearchBar";
import Container from "@csm/components/Container";
import { CSMSwitch } from "@csm/components/CSMSwitch";
import CoreTable from "@csm/components/Table/CoreTable.tsx";
import { useRoleAdd } from "@crema/hooks/superAdmin/useRoleAdd.ts";

const label = { inputProps: { "aria-label": "Switch " } };

const AddRole = () => {
  const { messages } = useIntl();
  const {
    screenCount,
    screenDataList,
    page,
    matches,
    onPageChange,
    onSearchCustomer,
  } = useRoleAdd();

  return (
    <Container
      title={messages["sidebar.admin.addRole"] as string}
      isButton
      titleStyle={{
        fontSize: 20,
        cursor: "pointer",
      }}
    >
      <AppsHeader>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            width: 1,
            paddingLeft: matches ? "30px" : "0",
          }}
        >
          <AppSearchBar
            overlap={false}
            onChange={onSearchCustomer}
            placeholder={messages["common.searchHere"] as string}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              ml: "auto",
            }}
          >
            <Hidden smDown>
              <AppsPagination
                rowsPerPage={10}
                count={screenCount}
                page={page}
                onPageChange={onPageChange}
              />
            </Hidden>
          </Box>
        </Box>
      </AppsHeader>

      <AppsContent
        sx={{
          paddingTop: 2.5,
          paddingBottom: 2.5,
        }}
      >
        <CoreTable
          tableName="screenDataList"
          tableData={screenDataList}
          isOrderAction={false}
          defaultValue={{
            functionScreen: "",
            view: false,
            edit: false,
            export: false,
          }}
          customColumns={{
            view: {
              cell: () => <CSMSwitch {...label} />,
            },
            edit: {
              cell: () => <CSMSwitch {...label} />,
            },
            export: {
              cell: () => <CSMSwitch {...label} />,
            },
          }}
        />
      </AppsContent>

      <Hidden smUp>
        <AppsPagination
          rowsPerPage={10}
          count={screenCount}
          page={page}
          onPageChange={onPageChange}
        />
      </Hidden>
    </Container>
  );
};

export default AddRole;

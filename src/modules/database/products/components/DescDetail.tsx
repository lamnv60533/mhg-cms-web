import { joditConfig } from "@crema/constants/defaultConfig";
import IntlMessages from "@crema/helpers/IntlMessages";
import { Label } from "@csm/form-components/UI.styles";
import UIInput from "@csm/form-components/UIInput";
import { Box, Typography } from "@mui/material";
import JoditEditor from "jodit-react";
import { useRef } from "react";
import { Controller } from "react-hook-form";
import { useIntl } from "react-intl";

const DescDetail = ({ methods }) => {
  const { messages } = useIntl();
  const editor = useRef(null);

  return (
    <Box
      sx={{
        padding: "30px",
      }}
    >
      <Typography fontSize="20px" fontWeight="600" mb="20px">
        {messages["product.title.description"] as string}
      </Typography>
      <Box display="grid" gridTemplateColumns="repeat(1, 1fr)" gap={5}>
        <Controller
          name="packaging"
          control={methods.control}
          render={({ field }) => (
            <Box
              sx={{
                width: "100%",
              }}
            >
              <Label>
                <IntlMessages id="product.packaging" />
              </Label>
              <JoditEditor ref={editor} config={joditConfig} {...field} />
            </Box>
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="ingredients"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.ingredients"] as string}`}
              placeholder={messages["product.ingredients"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="usageInstructions"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.usageInstructions"] as string}`}
              placeholder={messages["product.usageInstructions"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="storageInstructions"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.storageInstructions"] as string}`}
              placeholder={messages["product.storageInstructions"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="expiryDate"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.expiryDate"] as string}`}
              placeholder={messages["product.expiryDate"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="warningInfo"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.warningInfo"] as string}`}
              placeholder={messages["product.warningInfo"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="shippingInfo"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.shippingInfo"] as string}`}
              placeholder={messages["product.shippingInfo"] as string}
            />
          )}
        />
      </Box>
    </Box>
  );
};

export default DescDetail;

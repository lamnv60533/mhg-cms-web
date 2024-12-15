import { ProductDataInterface } from "@crema/types/models/products/Products";
import {
  mapStatus,
  ProductTag,
  ProductType,
  Status
} from "@csm/constants/AppEnums";
import { UnitItem } from "@csm/constants/AppInterfaces";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import { Box, Typography } from "@mui/material";
import { Controller, UseFormReturn } from "react-hook-form";
import { useIntl } from "react-intl";

const InfoDetail = ({
  methods,
  unitsOptions
}: {
  methods: UseFormReturn<ProductDataInterface, any, undefined>;
  unitsOptions: UnitItem[];
}) => {
  const { messages } = useIntl();
  return (
    <Box
      sx={{
        padding: " 0 30px"
      }}
    >
      <Typography fontSize="20px" fontWeight="600" mb="20px">
        {messages["product.title.info"] as string}
      </Typography>
      <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={5}>
        <Controller
          rules={{ required: "Trường này bắt buộc nhập" }}
          name="SKU"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              disabled
              label={`${messages["product.code"] as string}`}
              placeholder={messages["product.code"] as string}
            />
          )}
        />
        <Controller
          rules={{ required: "Trường này bắt buộc nhập" }}
          name="name"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.name"] as string}`}
              placeholder={messages["product.name"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="source"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              field={field}
              fieldState={fieldState}
              label={`${messages["product.source"] as string}`}
              placeholder={messages["product.source"] as string}
            />
          )}
        />
        <Controller
          rules={{ required: "Trường này bắt buộc nhập" }}
          name="type"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              disabled
              field={field}
              fieldState={fieldState}
              label={`${messages["common.type"] as string}`}
              placeholder={messages["common.typee"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="category"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              disabled
              field={field}
              fieldState={fieldState}
              label={`${messages["product.category"] as string}`}
              placeholder={messages["product.category"] as string}
            />
          )}
        />
        <Controller
          // rules={{ required: "Trường này bắt buộc nhập" }}
          name="subCategory"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              disabled
              field={field}
              fieldState={fieldState}
              label={`${messages["product.subCategory"] as string}`}
              placeholder={messages["product.subCategory"] as string}
            />
          )}
        />
        <Controller
          rules={{ required: "Trường này bắt buộc nhập" }}
          name="price"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UIInput
              isNumber
              field={field}
              fieldState={fieldState}
              label={`${messages["common.price"] as string}`}
              placeholder={messages["common.price"] as string}
            />
          )}
        />
        <Controller
          rules={{ required: "Trường này bắt buộc nhập" }}
          name="unit"
          control={methods.control}
          render={({ field, fieldState }) => (
            <UISelect
              fieldState={fieldState}
              options={unitsOptions.map((unit) => ({
                value: unit.id,
                label: unit.name
              }))}
              label={`${messages["product.unit"] as string}`}
              {...field}
            />
          )}
        />
        <Controller
          name="tag"
          control={methods.control}
          render={({ field, fieldState }) => {
            return (
              <UISelect
                multiple
                fieldState={fieldState}
                name="tag"
                options={[
                  {
                    value: ProductTag.hot,
                    label: messages["product.hot"].toString()
                  },
                  {
                    value: ProductTag.new,
                    label: messages["product.new"].toString()
                  }
                ]}
                label={messages["common.labels"].toString()}
                {...field}
              />
            );
          }}
        />
        <Controller
          rules={{ required: "Trường này bắt buộc nhập" }}
          name="label"
          control={methods.control}
          render={({ field, fieldState }) => {
            return (
              <UISelect
                fieldState={fieldState}
                name="label"
                options={[
                  {
                    value: ProductType.chaCa,
                    label: ProductType.chaCa
                  },
                  {
                    value: ProductType.gaRan,
                    label: ProductType.gaRan
                  },
                  {
                    value: ProductType.nuocSot,
                    label: ProductType.nuocSot
                  },
                  {
                    value: ProductType.phuKien,
                    label: ProductType.phuKien
                  }
                ]}
                label={messages["product.type"].toString()}
                {...field}
              />
            );
          }}
        />
        <Controller
          name="status"
          control={methods.control}
          render={({ field, fieldState }) => {
            return (
              <UISelect
                fieldState={fieldState}
                name="status"
                options={[
                  {
                    value: Status.active,
                    label: mapStatus[Status.active].text
                  },
                  {
                    value: Status.inactive,
                    label: mapStatus[Status.inactive].text
                  }
                ]}
                label={messages["common.status"].toString()}
                renderValue={(value) => {
                  return mapStatus[value as Status]?.text;
                }}
                {...field}
              />
            );
          }}
        />
      </Box>
    </Box>
  );
};
export default InfoDetail;

import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { getDataApi, postDataApi } from "@crema/hooks/APIHooks.tsx";
import {
  BaseResponse,
  CustomerItem,
  LocationItem
} from "@csm/constants/AppInterfaces";
import { NotifyDataType } from "@csm/types/UserApp.ts";
import { useSignal } from "@preact/signals-react";
import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

export const useAddEditCustomer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { customerProps } = location.state || {};
  const locationInfo = useSignal<{
    districts?: LocationItem[];
    provinces?: LocationItem[];
    wards?: LocationItem[];
  }>({
    districts: null,
    provinces: null,
    wards: null
  });

  const selectedLocation = useSignal<{
    province?: LocationItem;
    district?: LocationItem;
    ward?: LocationItem;
  }>({});
  useEffect(() => {
    if (Object.keys(customerProps || {}).length > 0) {
      selectedLocation.value = {
        province: {
          name: customerProps.billing_province
        },
        district: {
          name: customerProps.billing_district
        },
        ward: {
          name: customerProps.billing_ward
        }
      };
    }
  }, [customerProps]);

  const { item }: { item: NotifyDataType } = location?.state ?? {};
  const methods = useForm({
    defaultValues: customerProps ?? {
      account_name: "",
      account_number: "",
      account_short_name: "",
      owner_name: "",
      organization_unit_name: "",
      account_type: "",
      custom_field57: "",
      office_tel: "",
      office_email: "",
      tax_code: "",
      business_type: "",
      sector_name: "",
      industry: "",
      shipping_country: "Việt Nam",
      shipping_province: null,
      shipping_district: null,
      shipping_ward: null,
      shipping_street: null,
      shipping_address: "",
      billing_country: "Việt Nam",
      billing_province: null,
      billing_district: null,
      billing_ward: null,
      billing_street: null,
      billing_address: ""
    }
  });

  const infoViewActionsContext = useInfoViewActionsContext();

  const getAreas = async () => {
    const res = await getDataApi<BaseResponse<LocationItem[]>>(
      "/utility/geo/provinces",
      infoViewActionsContext
    );
    locationInfo.value.provinces = res.data;
  };

  useEffect(() => {
    if (selectedLocation.value.province) {
      getDataApi<BaseResponse<LocationItem[]>>(
        `/utility/geo/districts?province_name=${selectedLocation.value.province.name}`,
        infoViewActionsContext
      ).then((res) => {
        locationInfo.value.districts = res.data;
      });
    }
  }, [selectedLocation.value.province]);

  useEffect(() => {
    if (selectedLocation.value.district) {
      getDataApi<BaseResponse<LocationItem[]>>(
        `/utility/geo/communes?districts_name=${selectedLocation.value.district.name}`,

        infoViewActionsContext
      ).then((res) => {
        locationInfo.value.wards = res.data;
      });
    }
  }, [selectedLocation.value.district]);

  useEffect(() => {
    // if (item) {
    //   methods.reset({
    //     ...item,
    //     shipping_country: item.shipping_country || "VN",
    //     billing_country: item.billing_country || "VN"
    //   });
    //   address.value.district = item.shipping_district;
    //   address.value.province = item.shipping_province;
    //   address.value.ward = item.shipping_ward;
    // }
  }, [item]);

  const handleBack = () => {
    navigate(-1);
  };

  const addEditCustomer = useCallback((data: CustomerItem) => {
    // if (!data.shipping_province) {
    //   data.shipping_province = data.billing_province;
    // }
    // if (!data.shipping_district) {
    //   data.shipping_district = data.billing_district;
    // }
    // if (!data.shipping_ward) {
    //   data.shipping_ward = data.billing_ward;
    // }
    // if (!data.shipping_street) {
    //   data.shipping_street = data.billing_street;
    // }
    // if (!data.shipping_address) {
    //   data.shipping_address = data.billing_address;
    // }

    return postDataApi("/customer", infoViewActionsContext, data);
  }, []);

  useEffect(() => {
    getAreas();
  }, []);

  return {
    methods,
    addEditCustomer,
    item,
    handleBack,
    locationInfo,
    selectedLocation
  };
};

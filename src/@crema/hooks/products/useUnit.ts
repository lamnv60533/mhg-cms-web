import { ProductDataInterface } from "@crema/types/models/products/Products";
import { UnitItem } from "@csm/constants/AppInterfaces";
import useCommonGetList from "../useCommonGetList";

interface UnitsResponse {
  data?: UnitItem[];
  statusCode?: number;
}
const useUnit = () => {
  return useCommonGetList<UnitItem, ProductDataInterface>({
    url: "/unit",
    mapData: (item: UnitItem) => {
      return {
        id: item.id,
        unitName: item.name,
        unitCode: item.code,
        description: item.description,
      };
    },
  });
};

export default useUnit;

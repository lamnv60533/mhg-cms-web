import { UnitItem } from "@csm/constants/AppInterfaces";
import useCommonGetList from "../useCommonGetList";

const useUnit = () => {
  return useCommonGetList<UnitItem>({
    url: "/unit",
    mapData: (item: UnitItem) => {
      return {
        id: item.id,
        name: item.name,
        code: item.code,
        description: item.description,
      };
    },
  });
};

export default useUnit;

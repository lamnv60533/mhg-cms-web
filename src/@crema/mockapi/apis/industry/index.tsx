import { multiPropsFilter } from "@crema/helpers/Common"
import { AxiosRequestConfig } from "axios"
import { industryTableData } from "../../fakedb/industry/industryData"
import mock from "../MockConfig"

mock.onGet('/api/industry/table').reply((request: AxiosRequestConfig) => {
    const { search, page } = request.params;
  
    const industry = [...industryTableData];
  
  
    return [
      200,
      {
        count: industry.length,
        data: industry.splice(page * 10, (page + 1) * 10),
      },
    ];
  });

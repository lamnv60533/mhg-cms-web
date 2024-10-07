import { AxiosRequestConfig } from "axios";
import mock from "../MockConfig";
import ecommerceData, {
  recentOrders,
} from "../../fakedb/ecommerce/ecommerceData";
import { ProductDataType } from "@crema/types/models/ecommerce/EcommerceApp";
import { multiPropsFilter } from "@crema/helpers/Common";
import { usersData } from "@crema/mockapi/fakedb/admin";
import {
  rolesData,
  ScreenData,
} from "@crema/mockapi/fakedb/admin/adminData.tsx";

let ecommerceListingData = ecommerceData;

mock.onGet("/api/ecommerce/list").reply((request: AxiosRequestConfig) => {
  const { filterData, page } = request.params;
  const data = multiPropsFilter(ecommerceListingData, filterData);
  const index = page * 10;
  const total = data.length;
  const list = data.length > 10 ? data.slice(index, index + 10) : data;
  return [200, { list, total }];
});

mock.onPost("/api/ecommerce/list/add").reply((request) => {
  const { product } = JSON.parse(request.data);
  ecommerceListingData = ecommerceListingData.concat({
    id: ecommerceListingData.length + 1,
    ...product,
  });
  return [200, ecommerceListingData];
});

mock.onPut("/api/ecommerce/list/update").reply((request) => {
  const { product } = JSON.parse(request.data);
  ecommerceListingData = ecommerceListingData.map((item) => {
    if (item.id === product.id) {
      return product;
    }
    return item;
  });
  return [200, ecommerceListingData];
});

mock.onGet("/api/ecommerce/get").reply((request: AxiosRequestConfig) => {
  const { id } = request.params;
  if (id >= 1) {
    const data = ecommerceListingData.filter(
      (item: ProductDataType) => +item.id === +id,
    );
    if (data.length > 0) return [200, data[0]];
  }
  return [200, ecommerceListingData[0]];
});

mock.onGet("/api/ecommerce/orders").reply((request: AxiosRequestConfig) => {
  const { search, page } = request.params;

  let orders = [...recentOrders];

  if (search) {
    orders = orders.filter(
      (order) =>
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.product.toLowerCase().includes(search.toLowerCase()),
    );
  }

  return [
    200,
    {
      count: orders.length,
      data: orders.splice(page * 10, (page + 1) * 10),
    },
  ];
});

mock.onGet("/api/admin/users").reply((request: AxiosRequestConfig) => {
  const { search, page } = request.params;

  let users = [...usersData];

  if (search) {
    users = users.filter(
      (user) =>
        user.fullName.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()),
    );
  }

  return [
    200,
    {
      userCount: users.length,
      users: users.splice(page * 10, (page + 1) * 10),
    },
  ];
});

mock.onGet("/api/admin/roles").reply((request: AxiosRequestConfig) => {
  const { search, page } = request.params;

  let roles = [...rolesData];

  if (search) {
    roles = roles.filter(
      (role) =>
        role.roleName.toLowerCase().includes(search.toLowerCase()) ||
        role.roleDescription.toLowerCase().includes(search.toLowerCase()),
    );
  }

  return [
    200,
    {
      roleCount: roles.length,
      roles: roles.splice(page * 10, (page + 1) * 10),
    },
  ];
});

mock.onGet("/api/admin/addFunction").reply((request: AxiosRequestConfig) => {
  const { search, page } = request.params;

  let screenData = [...ScreenData];

  if (search) {
    screenData = screenData.filter((screen) =>
      screen.functionScreen.toLowerCase().includes(search.toLowerCase()),
    );
  }

  return [
    200,
    {
      screenCount: screenData.length,
      screenDataList: screenData.splice(page * 10, (page + 1) * 10),
    },
  ];
});

import {
  AddFunctionDataType,
  AddressesType,
  BrandDataType,
  CartItemsType,
  DiscountListType,
  IdealForType,
  ProductColorsType,
  RecentOrdersType,
  RoleDataType,
  UserDataType,
} from "@csm/types/admin/UserApp";

export const productCategory = [
  {
    id: 1,
    name: "Laptop",
  },
  {
    id: 2,
    name: "Camera",
  },
  {
    id: 3,
    name: "Headphone",
  },
  {
    id: 4,
    name: "Watch",
  },
  {
    id: 5,
    name: "Mobile",
  },
];

export const brandData: BrandDataType[] = [
  {
    id: 1,
    name: "FastTrack",
  },
  {
    id: 2,
    name: "Titan",
  },
  {
    id: 3,
    name: "Casio",
  },
  {
    id: 4,
    name: "Sonata",
  },
];
export const ProductColors: ProductColorsType = {
  BLUE: "#0A8FDC",
  GREY: "#8781BD",
  PARROT: "#A3D39C",
  LIGHT_PINK: "#F5989D",
  PINK: "#F69679",
};

export const idealFor: IdealForType[] = [
  {
    id: 1,
    name: "Couple",
  },
  {
    id: 2,
    name: "Men",
  },
  {
    id: 3,
    name: "Women",
  },
  {
    id: 4,
    name: "ALL",
  },
];

export const addresses: AddressesType[] = [
  {
    id: 1,
    name: "Crema User",
    mobile: "+1 508-966-0591",
    addressLine: "777 Brockton Avenue",
    city: "Abington MA",
    pin: "2351",
  },
  {
    id: 2,
    name: "Crema User",
    mobile: "+1 508-966-0592",
    addressLine: "250 Hartford Avenue",
    city: "Bellingham MA",
    pin: "2322",
  },
  {
    id: 3,
    name: "Crema User",
    mobile: "+1 508-966-0593",
    addressLine: "700 Oak Street",
    city: "Brockton MA",
    pin: "2301",
  },
];

export const discountList: DiscountListType[] = [
  {
    id: 1,
    name: "60% or more",
  },
  {
    id: 2,
    name: "50% or more",
  },
  {
    id: 3,
    name: "40% or more",
  },
  {
    id: 4,
    name: "30% or more",
  },
  {
    id: 5,
    name: "20% or more",
  },
  {
    id: 6,
    name: "10% or more",
  },
];

export const cartItems: CartItemsType[] = [
  {
    id: 1,
    title: "Mens's Exclusive Watch",
    mrp: 120,
    discount: "25",
    brand: "FastTrack",
    image: "/assets/images/ecommerce/watch1.png",
    count: 1,
  },
  {
    id: 2,
    title: "HP Pavilion Gaming Ryzen 7 Octa Core 4800H",
    mrp: 1250,
    discount: "20",
    brand: "FastTrack",
    image: "/assets/images/ecommerce/item-2.png",
    count: 1,
  },
  {
    id: 3,
    title: "NIKON Z6 II Body Mirrorless Camera with 64GB SD Card",
    mrp: 1199,
    discount: "30",
    brand: "FastTrack",
    image: "/assets/images/ecommerce/item-4.png",
    count: 1,
  },
];

export const recentOrders: RecentOrdersType[] = [
  {
    id: "#SK231",
    customer: "Ina Hughes",
    product: "HP Pavilion Gaming Ryzen 7 Octa Core 4800H",
    date: "08-21-2020",
    paymentType: "COD",
    price: "$1250",
    status: "Cancelled",
  },
  {
    id: "#SK232",
    customer: "Myrtie Ferguson",
    date: "08-12-2020",
    product: "Addida Shoes",
    paymentType: "Prepaid",
    price: "$100",
    status: "Delivered",
  },
  {
    id: "#SK233",
    customer: "Johnny Herrera",
    date: "07-30-2020",
    product: "Sleeve Jacket",
    price: "$1,020",
    paymentType: "Prepaid",
    status: "Pending",
  },
  {
    id: "#SK234",
    customer: "Ina Hughes",
    product: "Mens's Exclusive Watch",
    date: "08-21-2020",
    paymentType: "COD",
    price: "$125",
    status: "Cancelled",
  },
  {
    id: "#SK235",
    customer: "Myrtie Ferguson",
    date: "08-12-2020",
    product: "Addida Shoes",
    paymentType: "Prepaid",
    price: "$100",
    status: "Delivered",
  },
  {
    id: "#SK236",
    customer: "Johnny Herrera",
    date: "07-30-2020",
    product: "Sleeve Jacket",
    price: "$1,020",
    paymentType: "Prepaid",
    status: "Pending",
  },
  {
    id: "#SK2317",
    customer: "Ina Hughes",
    product: "Bicycle",
    date: "08-21-2020",
    paymentType: "COD",
    price: "$125",
    status: "Cancelled",
  },
  {
    id: "#SK2328",
    customer: "Myrtie Ferguson",
    date: "08-12-2020",
    product: "Addida Shoes",
    paymentType: "Prepaid",
    price: "$100",
    status: "Delivered",
  },
  {
    id: "#SK2393",
    customer: "Johnny Herrera",
    date: "07-30-2020",
    product: "Sleeve Jacket",
    price: "$1,020",
    paymentType: "Prepaid",
    status: "Pending",
  },
  {
    id: "#SK2319",
    customer: "Ina Hughes",
    product: "Bicycle",
    date: "08-21-2020",
    paymentType: "COD",
    price: "$125",
    status: "Cancelled",
  },
  {
    id: "#SK2323",
    customer: "Mens's Exclusive Watch",
    date: "08-12-2020",
    product: "Addida Shoes",
    paymentType: "Prepaid",
    price: "$100",
    status: "Delivered",
  },
  {
    id: "#SK2333",
    customer: "Johnny Herrera",
    date: "07-30-2020",
    product: "Sleeve Jacket",
    price: "$1,020",
    paymentType: "Prepaid",
    status: "Pending",
  },
  {
    id: "#SK2331",
    customer: "Ina Hughes",
    product: "Bicycle",
    date: "08-21-2020",
    paymentType: "COD",
    price: "$125",
    status: "Cancelled",
  },
  {
    id: "#SK2232",
    customer: "Myrtie Ferguson",
    date: "08-12-2020",
    product: "Addida Shoes",
    paymentType: "Prepaid",
    price: "$100",
    status: "Delivered",
  },
  {
    id: "#SK2343",
    customer: "Johnny Herrera",
    date: "07-30-2020",
    product: "Sleeve Jacket",
    price: "$1,020",
    paymentType: "Prepaid",
    status: "Pending",
  },
  {
    id: "#SK2318",
    customer: "Ina Hughes",
    product: "Bicycle",
    date: "08-21-2020",
    paymentType: "COD",
    price: "$125",
    status: "Cancelled",
  },
  {
    id: "#SK2329",
    customer: "Myrtie Ferguson",
    date: "08-12-2020",
    product: "Addida Shoes",
    paymentType: "Prepaid",
    price: "$100",
    status: "Delivered",
  },
  {
    id: "#SK2379",
    customer: "Johnny Herrera",
    date: "07-30-2020",
    product: "Sleeve Jacket",
    price: "$1,020",
    paymentType: "Prepaid",
    status: "Pending",
  },
];

export const usersData: UserDataType[] = [
  {
    id: 1,
    fullName: "Hoàng Văn A",
    email: "johnny.herrera@exmaple.com",
    phoneNumber: "090000000",
    birthDay: "01/01/1991",
    role: "System Manager",
    userName: "Admin",
    status: "Đang hoạt động",
    creator: "System",
    creationDate: "01/01/2024",
  },
  {
    id: 2,
    fullName: "Myrtie Ferguson",
    email: "myrtie.ferguson@exmaple.com",
    phoneNumber: "090000000",
    birthDay: "01/01/1991",
    role: "System Manager",
    userName: "Admin",
    status: "Ngưng hoạt động",
    creator: "System",
    creationDate: "01/01/2024",
  },
  {
    id: 3,
    fullName: "Myrtie Ferguson",
    email: "myrtie.ferguson@exmaple.com",
    phoneNumber: "090000000",
    birthDay: "01/01/1991",
    role: "System Manager",
    userName: "Admin",
    status: "Đang hoạt động",
    creator: "System",
    creationDate: "01/01/2024",
  },
];

export const rolesData: RoleDataType[] = [
  {
    id: 1,
    roleName: "Admin",
    roleDescription: "Admin",
    creator: "System",
    creationDate: "01/01/2024",
  },
  {
    id: 2,
    roleName: "Admin",
    roleDescription: "Admin",
    creator: "System",
    creationDate: "01/01/2024",
  },
  {
    id: 3,
    roleName: "Admin",
    roleDescription: "Admin",
    creator: "System",
    creationDate: "01/01/2024",
  },
];

export const ScreenData: AddFunctionDataType[] = [
  {
    id: 1,
    functionScreen: "Dashboard",
  },
  {
    id: 2,
    functionScreen: "Dashboard",
  },
  {
    id: 3,
    functionScreen: "Dashboard",
  },
];

export default usersData;

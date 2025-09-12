export type OrderHistoryDataType = {
  serialNumber: string;
  orderDate: string;
  transactionCode: string;
  orderCode: string;
  customerCode: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  orderType: string;
  orderStatus: string;
  paymentStatus: string;
  totalOrderAmount: string;
  orderDiscount: string;
  amountPaid: string;
  totalPayment: string;
  orderCreator: string;
  products?: Product[];
};

export type Product = {
  productImage: string;
  productName: string;
  quantity: string;
  unit: string;
  unitPrice: string;
  totalPrice: string;
  subCategory?: string;
};

export type SaleOrderDataType = {
  id: string;
  account_id: string;
  account_name: string;
  amount_summary: number;
  async_id: string;
  bill_image?: { image_url: string } | null;
  billing_account: string | null;
  billing_account_id: string | null;
  billing_address: string;
  billing_contact: string | null;
  billing_country: string;
  billing_district: string;
  billing_province: string;
  billing_street: string;
  billing_ward: string;
  book_date: string;
  created_by: string | null;
  created_date: string | null;
  currency_type: string;
  deadline_date: string | null;
  delivery_date: string | null;
  delivery_status: string;
  description: string;
  exchange_rate: number | null;
  form_layout_id: string | null;
  form_layout_id_text: string | null;
  invoiced_amount: number;
  is_contract_partner: boolean;
  is_invoiced: boolean;
  is_parent_sale_order: boolean;
  is_public: boolean | null;
  is_use_currency: boolean;
  modified_by: string | null;
  modified_date: string | null;
  organization_unit_id: string | null;
  organization_unit_name: string | null;
  owner_id: number;
  owner_id_text: string | null;
  pay_status: string;
  phone: string;
  recorded_sale_organization_unit_id: string | null;
  recorded_sale_organization_unit_name: string | null;
  recorded_sale_users_id: string | null;
  recorded_sale_users_name: string | null;
  sale_order_amount: number;
  sale_order_date: string;
  sale_order_name: string;
  sale_order_no: string;
  sale_order_process_cost: number;
  shipping_amount_summary: number;
  shipping_contact_name: string;
  shipping_country: string;
  shipping_district: string;
  shipping_province: string;
  shipping_street: string;
  shipping_ward: string;
  sign_date: string;
  status: string;
  total_summary: number;
  to_currency_summary: number;
  to_currency_summary_oc: number;
  un_invoiced_amount: number | null;
  un_subcrible: string | null;
  customersId: string;
  due_date: string | null;
  sale_order_type: string | null;
  revenue_status: string | null;
  total_receipted_amount: number | null;
  tax_summary: number | null;
  owner_name: string | null;
  sale_order_product_mappings: SaleOrderProductMappingDataType[];
  discount_summary: number | null;
  created_at: string | null;
};

export type SaleOrderDataTypeInterface = {
  serialNumber?: number;
  orderDate: string;
  transactionCode?: string;
  orderCode: string;
  customerCode: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  orderType: string;
  orderStatus: string;
  paymentStatus: string;
  totalOrderAmount: string;
  orderDiscount: string;
  amountPaid: string;
  totalPayment?: string;
  orderCreator: string;
  products?: Product[];
  billImage?: string;
};

export type SaleOrderProductMappingDataType = {
  tax: number | null;
  unit: string | null;
  price: number;
  ratio: number | null;
  total: number;
  amount: number;
  tax_oc: number | null;
  async_id: string;
  auto_add: boolean | null;
  discount: number | null;
  total_oc: number | null;
  created_by: string | null;
  product_id: number;
  sort_order: number | null;
  usage_unit: string | null;
  description: string;
  discount_oc: number | null;
  expire_date: string | null;
  modified_by: string | null;
  to_currency: number;
  created_date: string | null;
  exist_amount: number | null;
  product_code: string;
  product_name: string;
  modified_date: string | null;
  product_image: string;
  category_price: string | null;
  to_currency_oc: number;
  price_after_tax: number | null;
  shipping_amount: number;
  discount_percent: number | null;
  usage_unit_price: number | null;
  usage_unit_amount: number | null;
  is_discount_directly: boolean | null;
  sub_category?: {
    id: string;
    name: string;
  };
};

export const orderTypeData = [
  {
    label: "Đơn hàng bán",
    value: "none"
  },
  {
    label: "Đơn hàng đổi quà",
    value: "full"
  }
];

export const orderStatusOption = [
  {
    label: "Đã giao hàng",
    value: "Đã giao hàng"
  },
  {
    label: "Đang giao hàng",
    value: "Đang giao hàng"
  },
  {
    label: "Chưa giao hàng",
    value: "Chưa giao hàng"
  }
];

export const paymentStatusOption = [
  {
    label: "Đã thanh toán",
    value: "Đã thanh toán"
  },
  {
    label: "Chưa thanh toán",
    value: "Chưa thanh toán"
  },
  {
    label: "Đã thanh toán một phần",
    value: "Đã thanh toán một phần"
  }
];

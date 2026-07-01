
export class StatusExChangeOfShippingPartner {
  tracking_code?: number | string;
  name?: string;
}

export class ShippingPartnerModel {
  status?: StatusExChangeOfShippingPartner[] = []
  id?: number;
  code?: string;
  name?: string;//don vi
  owner_name?: string;//ten doanh nghiep
  business_code?: string;//mst
  tax_code?: string;//mst
  contact_name?: string//nguoi giao
  phone_number?: string;//sdt
  email?: string;//email
  address?: string;//dia chi
  is_integrated?: number = 1//trang thai
  image_ids?: number[]//img
  is_active?: string
  created_at?: string
  shipping_fee?: string
  transport_code?: string
}

export enum SHIPPING_INTERGRATE {
  ALREADY_INTERGRATED = 0,
  NOT_INTERGRATED = 1
}

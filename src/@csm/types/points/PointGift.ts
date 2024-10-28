import { Status } from "@csm/constants/AppEnums"

export type GiftTable = {
  id?: string
  name: string
  code: string
  numberConvert: number
  unitConvert: string
  pointConvert: number
  industry: string
  subIndustry: string
  status: Status
}

export type PointsTable = {
  id?: string
  title: string
  present: string
  dateFrom: string
  dateTo: string
  subIndustry: string
  money: string
  point: string
  status: Status
}

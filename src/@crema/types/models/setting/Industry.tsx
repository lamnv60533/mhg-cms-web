import { SubCategory } from "@csm/constants/AppInterfaces"

export type IndustryTableType = {
  name: string,
  level: string,
  code: string,
  value: string,
  parent: string,
  note: string,
  suCategory?: SubCategory[]
}

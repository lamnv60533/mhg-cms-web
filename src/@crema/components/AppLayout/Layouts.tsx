import { NavStyle } from "@crema/constants/AppEnums";
import Default from "./DefaultLayout";

import Standard from "./Standard";

const Layouts: any = {
  [NavStyle.DEFAULT]: Default,
  [NavStyle.STANDARD]: Standard,
};
export default Layouts;

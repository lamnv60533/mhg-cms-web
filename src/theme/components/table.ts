import { StyleFunctionProps } from "@chakra-ui/react";
import { mode } from "@chakra-ui/theme-tools";

export const tableStyle = {
  components: {
    Table: {
      variants: {
        simple: (props: StyleFunctionProps) => ({
          th: {
            borderColor: mode("gray.200", "gray.700")(props),
          },
          td: {
            borderColor: mode("gray.200", "gray.700")(props),
          },
        }),
      },
    },
  },
};

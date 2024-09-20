import { StyleFunctionProps } from "@chakra-ui/react";
import { mode } from "@chakra-ui/theme-tools";
export const buttonStyles = {
  components: {
    Button: {
      baseStyle: {
        borderRadius: "16px",
        boxShadow: "45px 76px 113px 7px rgba(112, 144, 176, 0.08)",
        transition: ".25s all ease",
        boxSizing: "border-box",
        _focus: {
          boxShadow: "none",
        },
        _active: {
          boxShadow: "none",
        },
      },
      variants: {
        outlineWhite: (props: StyleFunctionProps) =>
          mode(
            {
              borderRadius: "16px",
              background: "white",
              boxShadow: "var(--chakra-shadows-lg)",
            },
            {
              bg: "transparent",
              border: "1px solid",
              borderColor: "rgba(255, 255, 255, 0.2)",
              boxShadow: "var(--chakra-shadows-lg)",
            }
          )(props),
        outlineAction: (props: StyleFunctionProps) =>
          mode(
            {
              borderRadius: "16px",
              border: "1px solid",
              borderColor: "brand.300",
              color: "brand.500",
              background: "trasparent",
              _hover: {
                opacity: 0.8,
                background: "var(--chakra-colors-gray-100)",
              },
            },
            {
              borderRadius: "16px",
              bg: "transparent",
              border: "1px solid",
              borderColor: "brand.300",
              background: "rgba(255, 255, 255, 0.05)",
              color: "brand.400",
              boxShadow: "var(--chakra-shadows-sm)",
              _hover: {
                opacity: 0.8,
              },
            }
          )(props),
        outline: (props: StyleFunctionProps) =>
          mode(
            {
              borderRadius: "16px",
              background: "trasparent",
              _hover: {
                opacity: 0.8,
              },
              color: "var(--chakra-colors-gray-400)",
            },
            {
              borderRadius: "16px",
              bg: "transparent",
              border: "1px solid",
              color: "rgba(255,255,255,0.5)",
              borderColor: "rgba(255, 255, 255, 0.2)",
              _hover: {
                opacity: 0.8,
              },
            }
          )(props),

        brand: (props: StyleFunctionProps) =>
          mode(
            {
              bg: "brand.200",
              color: "brand.700",
              boxShadow: "var(--chakra-shadows-sm)",
              _focus: {
                opacity: 0.8,
              },
              _active: {
                opacity: 0.8,
              },
              _hover: {
                opacity: 0.8,
              },
            },
            {
              bg: "transparent",
              border: "1px solid",
              borderColor: "brand.300",
              color: "brand.300",
              boxShadow: "var(--chakra-shadows-sm)",

              _focus: {
                opacity: 0.8,
              },
              _active: {
                opacity: 0.8,
              },
              _hover: {
                opacity: 0.8,
              },
            }
          )(props),

        lightBrand: (props: StyleFunctionProps) => ({
          bg: mode("#F2EFFF", "whiteAlpha.100")(props),
          color: mode("brand.500", "white")(props),
          _focus: {
            bg: mode("#F2EFFF", "whiteAlpha.100")(props),
          },
          _active: {
            bg: mode("secondaryGray.300", "whiteAlpha.100")(props),
          },
          _hover: {
            bg: mode("secondaryGray.400", "whiteAlpha.200")(props),
          },
        }),
        light: (props: StyleFunctionProps) => ({
          bg: mode("secondaryGray.300", "whiteAlpha.100")(props),
          color: mode("secondaryGray.900", "white")(props),
          _focus: {
            bg: mode("secondaryGray.300", "whiteAlpha.100")(props),
          },
          _active: {
            bg: mode("secondaryGray.300", "whiteAlpha.100")(props),
          },
          _hover: {
            bg: mode("secondaryGray.400", "whiteAlpha.200")(props),
          },
        }),
        action: (props: StyleFunctionProps) => ({
          fontWeight: "500",
          borderRadius: "50px",
          bg: mode("secondaryGray.300", "brand.400")(props),
          color: mode("brand.500", "white")(props),
          _focus: {
            bg: mode("secondaryGray.300", "brand.400")(props),
          },
          _active: { bg: mode("secondaryGray.300", "brand.400")(props) },
          _hover: {
            bg: mode("secondaryGray.200", "brand.400")(props),
          },
        }),
        setup: (props: StyleFunctionProps) => ({
          fontWeight: "500",
          borderRadius: "50px",
          bg: mode("transparent", "brand.400")(props),
          border: mode("1px solid", "0px solid")(props),
          borderColor: mode("secondaryGray.400", "transparent")(props),
          color: mode("secondaryGray.900", "white")(props),
          _focus: {
            bg: mode("transparent", "brand.400")(props),
          },
          _active: { bg: mode("transparent", "brand.400")(props) },
          _hover: {
            bg: mode("secondaryGray.100", "brand.400")(props),
          },
        }),
      },
    },
  },
};

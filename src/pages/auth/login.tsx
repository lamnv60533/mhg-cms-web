import React from "react";
// Chakra imports
import {
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Icon,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
// Custom components
import DefaultAuth from "@src/layouts/auth/Default";
// Assets
import { UserInterface } from "@src/interface";
import { useAuth } from "@src/providers/Auth";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { RiEyeCloseLine } from "react-icons/ri";

function SignIn() {
  // Chakra color mode
  const toast = useToast({ position: "top", duration: 4000 });
  const textColor = useColorModeValue("navy.700", "white");
  const textColorSecondary = "gray.400";
  const brandStars = useColorModeValue("red.500", "red.400");
  const { login } = useAuth();
  const handleLogin = async (data: UserInterface) => {
    try {
      // const user = await window.electron.ipcRenderer.invoke(serviceName.Login, {
      //   params: {
      //     username: data.username,
      //     password: data.password
      //   }
      // })
      login?.(data ?? { username: "test", password: "test" });
    } catch {
      toast({
        title: "Lỗi",
        description: "Sai tài khoản hoặc mật khẩu",
        status: "error",
      });
    }
  };

  const { control, handleSubmit } = useForm({
    defaultValues: {
      username: "",
      password: "",
      isRemember: false,
    },
  });

  const onSubmit: SubmitHandler<UserInterface> = async (
    data: UserInterface
  ) => {
    await handleLogin(data);
  };
  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);
  return (
    <DefaultAuth>
      <Flex
        as="form"
        maxW={{ base: "100%", md: "max-content" }}
        w="100%"
        mx={{ base: "auto", lg: "0px" }}
        me="auto"
        h="100%"
        alignItems="center"
        justifyContent="center"
        mb={{ base: "30px", md: "60px" }}
        px={{ base: "25px", md: "0px" }}
        mt={{ base: "40px", md: "14vh" }}
        flexDirection="column"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Heading color={textColor} fontSize="36px" mb="20px">
          Đăng nhập
        </Heading>
        <Flex
          zIndex="2"
          direction="column"
          w={{ base: "100%", md: "420px" }}
          maxW="100%"
          background="transparent"
          borderRadius="15px"
          mx={{ base: "auto", lg: "unset" }}
          me="auto"
          mb={{ base: "20px", md: "auto" }}
        >
          <FormControl>
            <FormLabel
              display="flex"
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              mb="8px"
            >
              Username<Text color={brandStars}>*</Text>
            </FormLabel>
            <Controller
              render={({ field }) => (
                <Input
                  {...field}
                  isRequired={true}
                  fontSize="sm"
                  placeholder="Enter your username"
                  size="lg"
                  variant="auth"
                />
              )}
              name="username"
              control={control}
            />
            <FormLabel
              mt={"10px"}
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              display="flex"
            >
              Password<Text color={brandStars}>*</Text>
            </FormLabel>
            <Controller
              render={({ field }) => (
                <InputGroup size="md">
                  <Input
                    {...field}
                    isRequired={true}
                    fontSize="sm"
                    placeholder="Min. 8 characters"
                    mb="24px"
                    size="lg"
                    type={show ? "text" : "password"}
                    variant="auth"
                  />
                  <InputRightElement
                    display="flex"
                    alignItems="center"
                    mt="4px"
                  >
                    <Icon
                      color={textColorSecondary}
                      _hover={{ cursor: "pointer" }}
                      as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
                      onClick={handleClick}
                    />
                  </InputRightElement>
                </InputGroup>
              )}
              name="password"
              control={control}
            />
            <Flex justifyContent="space-between" align="center" mb="24px">
              <FormControl display="flex" alignItems="center">
                <Controller
                  render={({ field }) => (
                    <Checkbox {...field} value={field.value.toString()} />
                  )}
                  name="isRemember"
                  control={control}
                />
                <FormLabel
                  ml={2}
                  htmlFor="remember-login"
                  mb="0"
                  fontWeight="normal"
                  color={textColor}
                  fontSize="sm"
                >
                  Ghi nhớ tài khoản
                </FormLabel>
              </FormControl>
            </Flex>
            <Button
              fontSize="sm"
              variant="brand"
              fontWeight="500"
              w="100%"
              h="50"
              mb="24px"
              type="submit"
            >
              Đăng nhập
            </Button>
          </FormControl>
        </Flex>
      </Flex>
    </DefaultAuth>
  );
}

export default SignIn;

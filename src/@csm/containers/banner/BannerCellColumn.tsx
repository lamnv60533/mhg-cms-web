import { Avatar, Box, Link } from "@mui/material";
import { BannerType } from "@csm/types/UserApp.ts";

const BannerCellColumn = ({ data }: { data: BannerType }) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      maxHeight={"100%"}
      width={"fit-content"}
    >
      <Avatar
        src={data.image_url}
        alt="Profile Image"
        sx={{ width: 50, height: 50, objectFit: "cover", mr: 2 }}
      >
        {data.name.charAt(0)}
      </Avatar>

      <Link
        minWidth={"fit-content !important"}
        sx={{
          textDecoration: "none"
        }}
        mr="50px"
      >
        {data.name}
      </Link>
    </Box>
  );
};

export default BannerCellColumn;

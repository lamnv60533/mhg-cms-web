import ImageUpload from "@csm/containers/admin/ImageUpload";
import { Box } from "@mui/material";
import { isEmpty } from "lodash";
import uploadIcon from "/assets/images/Image.svg";

const SurveySingleImage = ({ valueAnswer, onAnswer }) => {
  return (
    <Box>
      <ImageUpload
        width="100%"
        defaultSrc={isEmpty(valueAnswer) ? uploadIcon : valueAnswer}
        isCrop
        onChanged={(file: Blob) => {
          onAnswer(file);
        }}
      />
    </Box>
  );
};

export default SurveySingleImage;

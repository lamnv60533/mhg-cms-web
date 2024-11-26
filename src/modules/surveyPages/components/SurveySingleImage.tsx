import ImageUpload from "@csm/containers/admin/ImageUpload";
import { isEmpty } from "lodash";
import uploadIcon from "/assets/images/Image.svg";
import { useSignal } from "@preact/signals-react";
import { Box } from "@mui/material";

const SurveySingleImage = ({ valueAnswer, onAnswer }) => {
  return (
    <Box>
        <ImageUpload
          width="100%"
          defaultSrc={isEmpty(valueAnswer) ? uploadIcon : valueAnswer}
          isCrop
          onChanged={(file: Blob) => {
            onAnswer(URL.createObjectURL(file));
          }}
        />
    </Box>
  );
};

export default SurveySingleImage;

import { Box, styled } from "@mui/material";
import { useState } from "react";

interface UIInputProps {
  label: string;
  placeholder: string;
  validator?: (value: string) => boolean;
}

const Input = styled("input")(({ theme }) => ({
  width: "100%",
  height: "40px",
  borderRadius: "4px",
  border: "1px solid #E5E7E8",
  color: "#000",
  padding: "10px 16px",
  "::placeholder": {
    color: "#959FA3",
  },
}));

const Label = styled("label")({
  display: "block",
  marginBottom: "8px",
  fontWeight: 400,
  fontSize: "14px",
});

const UIInput = ({ label, placeholder, validator }: UIInputProps) => {
  const [value, setValue] = useState("");
  const [isValid, setIsValid] = useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setValue(newValue);
    if (validator) {
      setIsValid(validator(newValue));
    }
  };

  return (
    <Box>
      <Label>{label}</Label>
      <Input
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        style={{ borderColor: isValid ? "#E5E7E8" : "red" }}
      />
    </Box>
  );
};

export default UIInput;
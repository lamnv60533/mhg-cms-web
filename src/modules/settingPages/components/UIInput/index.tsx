import { Box, styled } from "@mui/material"

interface UIInputProps {
  label: string
  placeholder: string
}

const UIInput = ({ label, placeholder }: UIInputProps) => {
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
  }))
  const Label = styled("label")({
    display: "block",
    marginBottom: "8px",
    fontWeight: 400,
    fontSize: "14px",
  })
  return (
    <Box>
      <Label>{label}</Label>
      <Input placeholder={placeholder} />
    </Box>
  )
}

export default UIInput

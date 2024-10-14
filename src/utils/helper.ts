export const getStatus = (value) => {
  if (value === "active") {
    return "Đang hoạt động"
  } else {
    return "Ngưng hoạt động"
  }
}

import { Box } from "@mui/material"
import { useDrag, useDrop } from "react-dnd"
import { FormContainerStyle } from "./Survey.styles"

const ItemType = "FORM_CONTAINER"

const DraggableFormContainer = ({ item, index, moveItem, children }) => {
  const [, ref, preview] = useDrag({
    type: ItemType,
    item: { index },
  })

  const [, drop] = useDrop({
    accept: ItemType,
    hover: (draggedItem: { index: number }) => {
      if (draggedItem.index !== index) {
        moveItem(draggedItem.index, index)
        draggedItem.index = index
      }
    },
  })

  return (
    <Box ref={(node: HTMLElement) => preview(drop(node))}>
      <FormContainerStyle>{children(ref)}</FormContainerStyle>
    </Box>
  )
}

export default DraggableFormContainer

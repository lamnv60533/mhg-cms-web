import { Box } from "@mui/material"
import { useDrag, useDrop } from "react-dnd"
import { FormContainerStyle } from "./Survey.styles"
import React, { memo,useEffect } from 'react';

const ItemType = "FORM_CONTAINER"

interface DraggableFormContainerProps {
  index: number;
  moveItem: (fromIndex: number, toIndex: number) => void;
  children: (ref: any) => React.ReactNode;
  setIsDrag: (isDrag: boolean) => void;
}

const DraggableFormContainer = memo(({ index, moveItem, children,setIsDrag }: DraggableFormContainerProps) => {
  const [{ isDragging }, ref, preview] = useDrag({
    type: ItemType,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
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

  useEffect(() => {
    setIsDrag(isDragging)
  }, [isDragging])

  return (
    <Box
      ref={(node: HTMLElement) => preview(drop(node))}
      sx={{
        opacity: isDragging ? 0 : 1,
      }}
    >
      <FormContainerStyle>{children(ref)}</FormContainerStyle>
    </Box>
  )
})

export default DraggableFormContainer

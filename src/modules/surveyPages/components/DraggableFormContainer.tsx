import { Box } from "@mui/material";
import { useDrag, useDrop } from "react-dnd";
import { FormContainerStyle } from "./Survey.styles";
import React, { memo, useCallback, useEffect, useRef } from "react";
import DragIcon from "/src/assets/icon/drag.svg";

const ItemType = "FORM_CONTAINER";

interface DraggableFormContainerProps {
  index: number;
  moveItem: (fromIndex: number, toIndex: number) => void;
  children: (ref: any) => React.ReactNode;
  setIsDrag: (isDrag: boolean) => void;
}

const DraggableFormContainer = memo(
  ({ index, moveItem, children, setIsDrag }: DraggableFormContainerProps) => {
    const refContainer = useRef<HTMLDivElement | null>(null);

    const [{ isDragging }, drag, preview] = useDrag({
      type: ItemType,
      item: { index },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    });

    const [, drop] = useDrop({
      accept: ItemType,
      hover: useCallback(
        (draggedItem: { index: number }, monitor) => {
          if (draggedItem.index === index) return;

          const targetBoundingRect =
            refContainer.current?.getBoundingClientRect();
          if (!targetBoundingRect) return;

          const targetMiddleY =
            (targetBoundingRect.bottom - targetBoundingRect.top) / 2;
          const clientOffset = monitor.getClientOffset();
          if (!clientOffset) return;

          const hoverClientY = clientOffset.y - targetBoundingRect.top;

          if (draggedItem.index < index && hoverClientY > targetMiddleY) {
            moveItem(draggedItem.index, index);
            draggedItem.index = index;
          } else if (
            draggedItem.index > index &&
            hoverClientY < targetMiddleY
          ) {
            moveItem(draggedItem.index, index);
            draggedItem.index = index;
          }
        },
        [index, moveItem],
      ),
    });

    useEffect(() => {
      setIsDrag(isDragging);
    }, [isDragging, setIsDrag]);

    return (
      <Box
        ref={(node: any) => {
          preview(drop(node));
          refContainer.current = node;
        }}
        sx={{
          opacity: isDragging ? 0 : 1,
          position: "relative",
        }}
      >
        <FormContainerStyle>
          <Box
            component="img"
            src={DragIcon}
            alt="Drag Icon"
            ref={drag} 
            sx={{
              width: "20px",
              height: "20px",
              cursor: "grab",
              position: "absolute",
              top: "20px",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
          {children(refContainer)}
        </FormContainerStyle>
      </Box>
    );
  },
);

export default DraggableFormContainer;

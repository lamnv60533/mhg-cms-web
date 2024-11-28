import React, { useState } from "react";
import { useDrag, useDrop } from "react-dnd";
import DragIcon from "/src/assets/icon/drag.svg";
import { Box, styled } from "@mui/material";

const ItemType = "ANSWER";

const DraggableAnswer = ({ answer, index, moveAnswer, renderQuestion }) => {
  const [isHovered, setIsHovered] = useState(false);

  const [, drop] = useDrop({
    accept: ItemType,
    hover(item: { index: number }) {
      if (item.index !== index) {
        moveAnswer(item.index, index);
        item.index = index;
      }
    },
  });

  const [{ isDragging }, ref, preview] = useDrag({
    type: ItemType,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <Box
      ref={(node: HTMLElement) => preview(drop(node))}
      sx={{
        position: 'relative',
        opacity: isDragging ? 0.5 : 1,
        '& .drag-icon': {
          display: 'none',
          position: 'absolute',
          left: '-30px',
          top: '50%',
          transform: 'translateY(-100%) rotate(90deg)',
          cursor: 'grab',
        },
        '&:hover .drag-icon': {
          display: 'inline-block',
        },
        '&::before': {
          content: '""',
          display: 'block',
          width: '30px',
          position: 'absolute',
          left: '-30px',
          top: '0',
          bottom: '0',
        },
      }}
    >
        <img
          className="drag-icon"
          ref={ref}
          src={DragIcon}
          alt="Drag Icon"
        />
        {renderQuestion(answer)}
    </Box>
  );
};

export default DraggableAnswer;

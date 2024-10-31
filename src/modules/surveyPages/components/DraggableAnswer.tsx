import React, { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import DragIcon from '/src/assets/icon/drag.svg'; 
import { Box,styled } from '@mui/material';

const ItemType = 'ANSWER';

const DraggableAnswer = ({ answer, index, moveAnswer, renderQuestion }) => {
  const ref = React.useRef(null);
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

  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));




  return (
    <div
    ref={ref}
      style={{ opacity: isDragging ? 0.5 : 1, position: 'relative' }}
    >
       
      {renderQuestion(answer)}
    </div>
  );
};

export default DraggableAnswer;
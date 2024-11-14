import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import { canvasPreview } from "@csm/components/ImageCrop/canvasPreview.ts";
import { Box, Modal } from "@mui/material";
import { Signal, useSignal } from "@preact/signals-react";
import { useEffect, useRef } from "react";
import ReactCrop, { Crop, PixelCrop } from "react-image-crop";

const ImageCrop = ({
  isOpen,
  imgSrc,
  onCrop,
  aspectRatio
}: {
  isOpen: Signal<boolean>;
  imgSrc: string;
  aspectRatio?: number;
  onCrop?: (image: Blob | string) => void;
}) => {
  //Default crop width height percent with aspect ratio

  const crop = useSignal<Crop>();
  useEffect(() => {
    setTimeout(() => {
      crop.value = {
        x: 0,
        y: 0,
        width: imgRef.current?.width ?? 100,
        height: imgRef.current?.height ?? 100,
        unit: imgRef.current ? "px" : "%"
      };
    });
  }, []);
  //percent to pixel crop

  const completedCrop = useSignal<PixelCrop>();
  const imgRef = useRef<HTMLImageElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  const handleCrop = async () => {
    const image = imgRef.current;
    const previewCanvas = previewCanvasRef.current;

    if (!completedCrop.value) {
      onCrop?.(image.src);
      crop.value = undefined;
      isOpen.value = false;
      return;
    }

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const offscreen = new OffscreenCanvas(
      completedCrop.value?.width ?? image.width * scaleX,
      completedCrop.value?.height ?? image.height * scaleY
    );
    const ctx = offscreen.getContext("2d");
    if (!ctx) {
      throw new Error("No 2d context");
    }

    ctx.drawImage(
      previewCanvas,
      0,
      0,
      previewCanvas.width,
      previewCanvas.height,
      0,
      0,
      offscreen.width,
      offscreen.height
    );
    // reduce image size
    const blob = await offscreen.convertToBlob({
      type: "image/png"
    });

    onCrop?.(blob);
    crop.value = undefined;
    isOpen.value = false;
  };

  useEffect(() => {
    if (
      completedCrop.value?.width &&
      completedCrop.value?.height &&
      imgRef.current &&
      previewCanvasRef.current
    ) {
      setTimeout(() => {
        canvasPreview(
          imgRef.current,
          previewCanvasRef.current,
          completedCrop.value
        );
      }, 100);
    }
  }, [imgRef.current, previewCanvasRef.current, completedCrop.value]);

  return (
    <Modal
      open={isOpen.value}
      onClose={() => (isOpen.value = false)}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          overflowY: "auto",
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: "10px",
          maxHeight: "80vh"
        }}
      >
        <Box
          p={3}
          position="relative"
          height="calc(100% - 60px)"
          overflow="auto"
        >
          <ReactCrop
            crop={crop.value}
            aspect={aspectRatio}
            onChange={(_, percentCrop) => (crop.value = percentCrop)}
            onComplete={(c) => {
              completedCrop.value = c;
            }}
          >
            <img
              alt="Crop me"
              style={{
                objectFit: "contain",
                width: "100%",
                height: "100%"
              }}
              src={imgSrc}
              ref={imgRef}
            />
          </ReactCrop>
          {!!completedCrop && (
            <canvas
              ref={previewCanvasRef}
              style={{
                opacity: 0,
                border: "1px solid black",
                objectFit: "contain",
                width: 0,
                height: 0
              }}
            />
          )}
        </Box>
        <Box
          display={"flex"}
          gap={2}
          justifyContent="center"
          width="100%"
          padding="10px"
        >
          <ButtonRound
            customVariant="secondary"
            onClick={() => (isOpen.value = false)}
          >
            <IntlMessages id="common.cancel" />
          </ButtonRound>
          <ButtonRound onClick={handleCrop} customVariant="primary">
            <IntlMessages id="common.save" />
          </ButtonRound>
        </Box>
      </Box>
    </Modal>
  );
};

export default ImageCrop;

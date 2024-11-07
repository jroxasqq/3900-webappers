import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/material/styles";
import { fileToDataUrl } from "../../helpers/apiHelpers";
import { Button } from "@mui/material";

// an invisible input component
const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

/**
 * A button that prompts an image file upload
 */
const ImageUploadButtton: React.FC<{
  setImage: (_: string) => void;
  setError: (_: string) => void;
}> = ({ setImage, setError }) => {
  const handleThumbnailUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!event.target.files) return;
    try {
      const imageFile = event.target.files[0];
      const imageUrl = await fileToDataUrl(imageFile);
      setImage(imageUrl as string);
    } catch (error) {
      console.log(error);
      setError("provided file must be a png, jpg or jpeg image.");
    }
  };

  return (
    <Button
      component="label"
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Upload image file
      <VisuallyHiddenInput
        type="file"
        onChange={handleThumbnailUpload}
        multiple
      />
    </Button>
  );
};

export default ImageUploadButtton;

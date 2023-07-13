"use client";

import { Quiz } from "@/interfaces/Quiz";
import { AddAPhoto } from "@mui/icons-material";
import Button from "@mui/material/Button";

type Props = {
  quiz: Quiz;
};

const ChangeQuizBackgroundButton = (props: Props) => {
  const { quiz } = props;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Do something with the selected file
    console.log(file);
  };

  return (
    <div>
      <input
        accept="image/*"
        id="contained-button-file"
        multiple
        type="file"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <label htmlFor="contained-button-file">
        <Button variant="outlined" component="span" startIcon={<AddAPhoto />}>
          Change background
        </Button>
      </label>
    </div>
  );
};

export default ChangeQuizBackgroundButton;

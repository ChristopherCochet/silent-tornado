import Avatar from "@mui/material/Avatar";

type Props = {
  name: string;
};

const NameAvatar = (props: Props) => {
  const { name } = props;

  if (!name) {
    return null;
  }

  let displayName = name;

  if (name.split(" ").length < 2) {
    displayName = `${name[0]}`;
  } else {
    displayName = `${name?.split(" ")[0][0]}${name?.split(" ")[1][0]}`;
  }

  return (
    <Avatar
      sx={{
        bgcolor: "secondary.main",
      }}
    >
      {displayName}
    </Avatar>
  );
};

export default NameAvatar;

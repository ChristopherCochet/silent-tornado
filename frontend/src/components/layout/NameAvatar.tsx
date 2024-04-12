import Avatar from "@mui/material/Avatar";

type Props = {
  name: string;
};

function stringAvatar(name: string) {
  if (name.split(" ").length < 2) {
    return `${name[0]}`;
  }
  return `${name?.split(" ")[0][0]}${name?.split(" ")[1][0]}`;
}

const NameAvatar = (props: Props) => {
  const { name } = props;
  return (
    <Avatar
      sx={{
        bgcolor: "secondary.main",
      }}
    >
      {stringAvatar(name)}
    </Avatar>
  );
};

export default NameAvatar;

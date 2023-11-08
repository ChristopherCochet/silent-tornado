import Avatar from "@mui/material/Avatar";

type Props = {
  name: string;
};

function stringAvatar(name: string) {
  if (name.split(" ").length < 2) {
    return {
      children: `${name[0]}`,
    };
  }

  return {
    children: `${name?.split(" ")[0][0]}${name?.split(" ")[1][0]}`,
  };
}

const NameAvatar = (props: Props) => {
  const { name } = props;
  return (
    <Avatar
      sx={{
        bgcolor: "secondary.main",
      }}
      {...stringAvatar(name)}
    />
  );
};

export default NameAvatar;

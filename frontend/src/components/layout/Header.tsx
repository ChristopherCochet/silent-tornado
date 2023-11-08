"use client";
import { colors } from "@/components/providers/styles/theme";
import { User } from "@/interfaces/User";
import MenuIcon from "@mui/icons-material/Menu";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import styled from "@mui/material/styles/styled";
import Link from "next/link";
import { ColoredAppBar } from "./ColoredAppBar";
import { HeaderMenu } from "./HeaderMenu";
import t from "./translations";

export interface HeaderProps {
  onDrawerOpen?: () => void;
  me?: User;
}

const Offset = styled("div")(({ theme }) => theme.mixins.toolbar);

export function Header(props: HeaderProps) {
  const { me, onDrawerOpen } = props;

  const theme = useTheme();

  const appBarColor = colors.appBar;
  const backgroundColor = appBarColor;
  const appBarContrastColor = theme.palette.getContrastText(appBarColor);

  return (
    <>
      <ColoredAppBar
        position="fixed"
        sx={{
          backgroundColor: backgroundColor,
          backgroundImage: "none",
          color: appBarContrastColor,
          zIndex: theme.zIndex.drawer + 1,
          border: "none",
        }}
      >
        <Toolbar
          sx={{
            paddingLeft: 1,
            paddingRight: 1,
            display: "flex",
            direction: "row",
            justifyItems: "space-between",
          }}
        >
          <Grid container direction="row" alignItems="center" spacing={1}>
            {onDrawerOpen && (
              <Grid item>
                <Box
                  sx={{
                    display: { sm: "none", xs: "block" },
                    ml: {
                      sm: 0,
                      xs: 1,
                    },
                  }}
                >
                  <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    size="medium"
                    onClick={onDrawerOpen}
                  >
                    <MenuIcon />
                  </IconButton>
                </Box>
              </Grid>
            )}
            <Grid item>
              <Box
                component={Link}
                href="/dashboard"
                sx={{
                  textDecoration: "none",
                  color: (theme) => theme.palette.primary.contrastText,
                }}
              >
                <Typography
                  fontSize={20}
                  sx={{
                    letterSpacing: 2,
                    color: appBarContrastColor,
                  }}
                >
                  {t.brand.title}
                </Typography>
              </Box>
            </Grid>
            <Box flexGrow={1} />
            {me && (
              <Grid item>
                <HeaderMenu me={me} />
              </Grid>
            )}
          </Grid>
        </Toolbar>
      </ColoredAppBar>
      <Offset />
    </>
  );
}

"use client";
import { useNavigation } from "@/hooks";
import { User } from "@/interfaces/User";
import MenuIcon from "@mui/icons-material/Menu";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import styled from "@mui/material/styles/styled";
import Link from "next/link";
import { ColoredAppBar } from "./ColoredAppBar";
import { HeaderMenu } from "./HeaderMenu";

export interface HeaderProps {
	onDrawerOpen?: () => void;
	me?: User;
}

const Offset = styled("div")(({ theme }) => theme.mixins.toolbar);

export function Header(props: HeaderProps) {
	const { me, onDrawerOpen } = props;

	const router = useNavigation();

	return (
		<>
			<ColoredAppBar position="fixed">
				<Toolbar
					sx={{
						paddingLeft: 1,
						paddingRight: 1,
						display: "flex",
						direction: "row",
						justifyItems: "space-between",
					}}
				>
					<Grid
						container
						direction="row"
						alignItems="center"
						spacing={1}
					>
						{onDrawerOpen && (
							<Box sx={{ display: { xl: "none", xs: "block" } }}>
								<Grid item>
									<IconButton
										color="inherit"
										aria-label="open drawer"
										edge="start"
										size="large"
										onClick={onDrawerOpen}
									>
										<MenuIcon />
									</IconButton>
								</Grid>
							</Box>
						)}
						<Grid item>
							<Box
								component={Link}
								href="/dashboard"
								sx={{
									textDecoration: "none",
									color: (theme) =>
										theme.palette.primary.contrastText,
								}}
							>
								<Typography
									fontSize={20}
									sx={{
										letterSpacing: 6,
										textTransform: "uppercase",
									}}
								>
									Leadspotr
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

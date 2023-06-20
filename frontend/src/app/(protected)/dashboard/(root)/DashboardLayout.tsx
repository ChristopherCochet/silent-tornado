"use client";
import { Layout } from "@/app/(components)/(layout)/Layout";
import { User } from "@/interfaces/User";
import Container from "@mui/material/Container";
type Props = {
	children: React.ReactNode;
	me?: User;
};

const DashboardLayout = (props: Props) => {
	const { children, me } = props;

	return (
		<Layout me={me}>
			<Container maxWidth="lg" disableGutters>
				{children}
			</Container>
		</Layout>
	);
};

export default DashboardLayout;

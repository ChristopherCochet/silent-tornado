import { config } from "@/config";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import Image from "next/image";

type Props = {
	companyLogo: string;
	isLoading: boolean;
	showCompanyLogo: boolean;
};

const QuizCompanyLogoContainer = (props: Props) => {
	const {
		companyLogo = "",
		isLoading = false,
		showCompanyLogo = false,
	} = props;
	return (
		<Box
			sx={{
				...config.image.sizes.logo,
				position: "relative",
				alignSelf: "center",
				borderRadius: 2,
				overflow: "hidden",
				...(!showCompanyLogo && {
					border: "0.5px solid",
				}),
			}}
		>
			{isLoading ? (
				<Skeleton variant="rounded" width="100%" height="100%" />
			) : showCompanyLogo ? (
				<Image
					src={companyLogo}
					alt="Company logo"
					fill
					style={{
						objectFit: "cover",
						overflow: "hidden",
					}}
				/>
			) : (
				<Box
					sx={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						textAlign: "center",
						height: "100%",
					}}
				>
					<Typography variant="body2" color="text.secondary">
						Check the switch below to show company logo here
					</Typography>
				</Box>
			)}
		</Box>
	);
};

export default QuizCompanyLogoContainer;

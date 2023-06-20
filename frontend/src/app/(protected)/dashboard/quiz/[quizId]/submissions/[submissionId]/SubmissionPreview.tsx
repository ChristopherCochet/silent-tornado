"use client";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import EmailIcon from "@mui/icons-material/Email";
import ScoreboardIcon from "@mui/icons-material/Scoreboard";
import { styled } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Container from "@mui/material/Container";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import QuestionPreview from "../../../../../../(components)/(question)/QuestionPreview";
import { PageHeading } from "../../../../../../(components)/PageHeading";

const CustomListItemIcon = styled(ListItemIcon)(({ theme }) => ({
	minWidth: theme.spacing(5),
}));

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const SubmissionPreview = (props: Props) => {
	const { quiz, submission } = props;

	const router = useNavigation();

	return (
		<Stack spacing={1} alignItems="center">
			<PageHeading
				title="Submission Details"
				description={
					<List dense>
						<ListItem>
							<CustomListItemIcon>
								<EmailIcon />
							</CustomListItemIcon>
							<ListItemText
								primary="Submitted By"
								secondary={submission?.email}
							/>
						</ListItem>
						<ListItem>
							<CustomListItemIcon>
								<CalendarTodayIcon />
							</CustomListItemIcon>
							<ListItemText
								primary="Submitted Date"
								secondary={new Date(
									submission?.submittedDate || ""
								).toLocaleString()}
							/>
						</ListItem>
						<ListItem>
							<CustomListItemIcon>
								<ScoreboardIcon />
							</CustomListItemIcon>
							<ListItemText
								primary="Score"
								secondary={submission?.score}
							/>
						</ListItem>
					</List>
				}
			/>
			<Box alignSelf="flex-start" width="100%">
				<Button
					startIcon={<ChevronLeft />}
					onClick={() =>
						router.push(`/dashboard/quiz/${quiz.id}/submissions`)
					}
				>
					Submissions
				</Button>
			</Box>
			<Container maxWidth="lg">
				<Stack spacing={1}>
					{submission?.answers?.map((answer, index) => (
						<Card key={answer.id}>
							<CardHeader title={`Question ${index + 1}`} />
							<CardContent>
								<QuestionPreview
									question={
										(quiz?.questions || []).find(
											(question) =>
												question?.id ===
												answer?.questionId
										)!
									}
									submission={submission}
									readOnly
								/>
							</CardContent>
						</Card>
					))}
				</Stack>
			</Container>
		</Stack>
	);
};

export default SubmissionPreview;

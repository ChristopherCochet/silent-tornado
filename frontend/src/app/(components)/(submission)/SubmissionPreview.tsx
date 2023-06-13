"use client";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import { findTier } from "@/utils/findTier";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EmailIcon from "@mui/icons-material/Email";
import ScoreboardIcon from "@mui/icons-material/Scoreboard";
import { styled } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import QuestionPreview from "./QuestionPreview";

const CustomListItemIcon = styled(ListItemIcon)(({ theme }) => ({
	minWidth: theme.spacing(5),
}));

type Props = {
	quiz: Quiz;
	submission: Submission;
};

const SubmissionPreview = (props: Props) => {
	const { quiz, submission } = props;
	const tierExists = !!findTier(quiz, submission?.score || 0);

	return (
		<Stack spacing={2}>
			<Card>
				<CardHeader title="Submission Details" />
				<CardContent>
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
				</CardContent>
			</Card>

			{submission?.answers?.map((answer, index) => (
				<Card key={answer.id}>
					<CardHeader title={`Question ${index + 1}`} />
					<CardContent>
						<QuestionPreview
							question={
								(quiz?.questions || []).find(
									(question) =>
										question?.id === answer?.questionId
								)!
							}
							submission={submission}
							readOnly
						/>
					</CardContent>
				</Card>
			))}
		</Stack>
	);
};

export default SubmissionPreview;

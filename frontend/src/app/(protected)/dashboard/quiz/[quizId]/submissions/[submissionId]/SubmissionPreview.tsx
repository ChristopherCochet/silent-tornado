"use client";
import QuestionPreview from "@/app/(components)/(question)/QuestionPreview";
import { PageHeading } from "@/app/(components)/PageHeading";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import { Submission } from "@/interfaces/Submission";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CategoryIcon from "@mui/icons-material/Category";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import EmailIcon from "@mui/icons-material/Email";
import PercentageIcon from "@mui/icons-material/Percent";
import ScoreboardIcon from "@mui/icons-material/Scoreboard";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Container from "@mui/material/Container";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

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
          <Stack spacing={1} direction="row">
            <Stack spacing={1}>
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
                  <ScoreboardIcon />
                </CustomListItemIcon>
                <ListItemText
                  primary="Total points"
                  secondary={submission?.points || 0}
                />
              </ListItem>
            </Stack>
            <Stack spacing={1}>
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
                  <PercentageIcon />
                </CustomListItemIcon>
                <ListItemText
                  primary="Score percentage"
                  secondary={`${submission?.score || 0}%`}
                />
              </ListItem>
            </Stack>
            <Stack spacing={1}>
              {submission.tier && (
                <ListItem>
                  <CustomListItemIcon>
                    <CategoryIcon />
                  </CustomListItemIcon>
                  <ListItemText
                    primary="Tier"
                    secondary={
                      submission?.tier.charAt(0).toUpperCase() +
                      submission?.tier.slice(1)
                    }
                  />
                </ListItem>
              )}
            </Stack>
          </Stack>
        }
      />
      <Box alignSelf="flex-start" width="100%">
        <Button
          startIcon={<ChevronLeft />}
          onClick={() => router.push(`/dashboard/quiz/${quiz.id}/submissions`)}
          color="inherit"
        >
          Submissions
        </Button>
      </Box>

      <Container maxWidth="lg">
        <Stack spacing={1} width="100%">
          {submission?.answers?.map((answer, index) => (
            <Card key={answer.id}>
              <CardHeader title={`Question ${index + 1}`} />
              <CardContent>
                <QuestionPreview
                  question={
                    (quiz?.questions || []).find(
                      (question) => question?.id === answer?.questionId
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

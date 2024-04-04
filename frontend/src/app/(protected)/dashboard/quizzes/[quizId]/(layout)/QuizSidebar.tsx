"use client";

import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import SubmissionIcon from "@mui/icons-material/Assessment";
import CategoryIcon from "@mui/icons-material/Category";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import QuizIcon from "@mui/icons-material/Quiz";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import EditQuizButton from "./EditQuizButton";
import QuestionsList from "./QuestionsList";
import t from "./translations";

export type QuizSidebarItem = "" | "submissions" | "tiers";

type QuizSidebarProps = {
  selected?: QuizSidebarItem;
  quiz: Quiz;
};

const QuizSidebar = (props: QuizSidebarProps) => {
  const { quiz } = props;
  const urlPrefix = `/dashboard/quizzes/${quiz.id}`;

  const { pathName } = useNavigation();

  return (
    <>
      <Stack
        spacing={1}
        alignItems="center"
        justifyContent="center"
        minHeight={100}
        my={2}
      >
        <Avatar sx={{ bgcolor: (theme) => theme.palette.secondary.light }}>
          <QuizIcon />
        </Avatar>
        <Stack alignItems="center">
          <Typography variant="h6">Quiz</Typography>
          <Typography
            variant="body2"
            textAlign="center"
            gutterBottom
            sx={{
              mb: 1,
            }}
          >
            {quiz.title}
          </Typography>
          <EditQuizButton quiz={quiz} />
        </Stack>
      </Stack>
      <Divider />

      <List style={{ padding: 0 }}>
        <ListItemButton href="/" LinkComponent={Link}>
          <ListItemIcon>
            <ChevronLeftIcon />
          </ListItemIcon>
          <ListItemText
            disableTypography
            primary={<Typography variant="button">{t.common.home}</Typography>}
          />
        </ListItemButton>

        <Divider />
        <QuestionsList questions={quiz.questions || []} urlPrefix={urlPrefix} />
        <ListItemButton
          selected={(pathName || "").startsWith(`${urlPrefix}/submissions`)}
          LinkComponent={Link}
          href={`${urlPrefix}/submissions`}
        >
          <ListItemIcon>
            <SubmissionIcon />
          </ListItemIcon>
          <ListItemText primary={t.sidebar.submissions} />
        </ListItemButton>
        <ListItemButton
          selected={pathName === `${urlPrefix}/tiers`}
          LinkComponent={Link}
          href={`${urlPrefix}/tiers`}
        >
          <ListItemIcon>
            <CategoryIcon />
          </ListItemIcon>
          <ListItemText primary={t.sidebar.tiers} />
        </ListItemButton>
      </List>
      <Box sx={{ minHeight: 80, flexGrow: 1 }} />
      <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          zIndex: (theme) => theme.zIndex.drawer + 1,
          width: 239,
        }}
      >
        <Divider />

        <ListItemButton
          key="do-quiz"
          LinkComponent={Link}
          href={`/do/${quiz.slug}`}
          target="_blank"
          disabled={!(quiz.questions || []).length}
        >
          <ListItemIcon>
            <PsychologyAltIcon />
          </ListItemIcon>
          <ListItemText primary={t.sidebar.doQuiz} />
        </ListItemButton>
      </Box>
    </>
  );
};

export default QuizSidebar;

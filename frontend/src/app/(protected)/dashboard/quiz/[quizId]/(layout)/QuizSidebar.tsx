"use client";

import { CircledNumberIcon } from "@/app/(components)/CircledNumberIcon";
import { useNavigation } from "@/hooks/navigation";
import { Quiz } from "@/interfaces/Quiz";
import SubmissionIcon from "@mui/icons-material/Assessment";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColor";
import CategoryIcon from "@mui/icons-material/Category";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import QuizIcon from "@mui/icons-material/Quiz";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import QuestionsListItem from "./QuestionsListItem";

export type QuizSidebarItem = "" | "introduction" | "submissions" | "tiers";

type QuizSidebarProps = {
  selected?: QuizSidebarItem;
  quiz: Quiz;
};

const QuizSidebar = (props: QuizSidebarProps) => {
  const { quiz } = props;
  const router = useNavigation();
  const urlPrefix = `/dashboard/quiz/${quiz.id}`;

  const [open, setOpen] = useState(true);

  const isIntroductionStep =
    router.searchParams.get("step") === null ||
    router.searchParams.get("step") === "0";

  const handleClick = () => {
    if (router.pathName === urlPrefix && isIntroductionStep) {
      setOpen(!open);
      return;
    }
    router.push(urlPrefix);
  };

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
          <Typography variant="body2" textAlign="center">
            {quiz.title}
          </Typography>
        </Stack>
      </Stack>
      <Divider />

      <List style={{ padding: 0 }}>
        <ListItemButton onClick={() => router.push("/")}>
          <ListItemIcon>
            <ChevronLeftIcon />
          </ListItemIcon>
          <ListItemText
            disableTypography
            primary={<Typography variant="button">Home</Typography>}
          />
        </ListItemButton>

        <Divider />
        <ListItemButton
          selected={router.pathName === urlPrefix && isIntroductionStep}
          onClick={handleClick}
        >
          <ListItemIcon>
            <BorderColorOutlinedIcon />
          </ListItemIcon>
          <ListItemText primary="Editor" />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding dense>
            <ListItemButton
              sx={{ pl: 4 }}
              selected={router.pathName === `${urlPrefix}/introduction`}
              onClick={() => router.push(`${urlPrefix}/introduction`)}
            >
              <ListItemIcon>
                <CircledNumberIcon />
              </ListItemIcon>
              <ListItemText primary="Introduction" />
            </ListItemButton>
            {(quiz?.questions ?? []).map((question, index) => {
              return (
                <QuestionsListItem
                  key={question.id}
                  question={question}
                  index={index}
                  urlPrefix={urlPrefix}
                />
              );
            })}
          </List>
        </Collapse>
        <ListItemButton
          selected={(router.pathName || "").startsWith(
            `${urlPrefix}/submissions`
          )}
          onClick={() => router.push(`${urlPrefix}/submissions`)}
        >
          <ListItemIcon>
            <SubmissionIcon />
          </ListItemIcon>
          <ListItemText primary="Submissions" />
        </ListItemButton>
        <ListItemButton
          selected={router.pathName === `${urlPrefix}/tiers`}
          onClick={() => router.push(`${urlPrefix}/tiers`)}
        >
          <ListItemIcon>
            <CategoryIcon />
          </ListItemIcon>
          <ListItemText primary="Tiers" />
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
          onClick={() => router.newTab(`/do/${quiz.slug}`)}
        >
          <ListItemIcon>
            <PsychologyAltIcon />
          </ListItemIcon>
          <ListItemText primary="Do Quiz" />
        </ListItemButton>
      </Box>
    </>
  );
};

export default QuizSidebar;

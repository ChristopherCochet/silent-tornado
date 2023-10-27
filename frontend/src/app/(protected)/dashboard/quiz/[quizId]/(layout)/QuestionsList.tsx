"use client";

import { useNavigation } from "@/hooks/navigation";
import { Question } from "@/interfaces/Question";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColor";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Collapse from "@mui/material/Collapse";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useState } from "react";
import QuestionsListItem from "./QuestionsListItem";
import t from "./translations";

type Props = {
  questions: Question[];
  urlPrefix: string;
};

const QuestionsList = (props: Props) => {
  const { urlPrefix, questions = [] } = props;

  const router = useNavigation();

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
      <ListItemButton
        selected={router.pathName === urlPrefix && isIntroductionStep}
        onClick={handleClick}
      >
        <ListItemIcon>
          <BorderColorOutlinedIcon />
        </ListItemIcon>
        <ListItemText primary={t.sidebar.editor} />
        {!!questions.length ? open ? <ExpandLess /> : <ExpandMore /> : null}
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding dense>
          {questions.map((question, index) => {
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
    </>
  );
};

export default QuestionsList;

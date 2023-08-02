"use client";
import { Submission } from "@/interfaces/Submission";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CategoryIcon from "@mui/icons-material/Category";
import EmailIcon from "@mui/icons-material/Email";
import PercentageIcon from "@mui/icons-material/Percent";
import ScoreboardIcon from "@mui/icons-material/Scoreboard";
import Grid from "@mui/material/Grid";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { styled } from "@mui/material/styles";

type Props = {
  submission: Submission;
};

const CustomListItemIcon = styled(ListItemIcon)(({ theme }) => ({
  minWidth: theme.spacing(5),
}));

const SubmissionPreviewInfoList = (props: Props) => {
  const { submission } = props;
  return (
    <Grid
      container
      spacing={1}
      sx={{
        maxWidth: (theme) => theme.breakpoints.values.md,
      }}
    >
      <Grid item xs={12} md={6}>
        <ListItem>
          <CustomListItemIcon>
            <EmailIcon />
          </CustomListItemIcon>
          <ListItemText primary="Submitted By" secondary={submission?.email} />
        </ListItem>
      </Grid>
      <Grid item xs={6}>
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
      </Grid>
      <Grid item xs={6}>
        <ListItem>
          <CustomListItemIcon>
            <ScoreboardIcon />
          </CustomListItemIcon>
          <ListItemText
            primary="Total points"
            secondary={submission?.points || 0}
          />
        </ListItem>
      </Grid>
      <Grid item xs={6}>
        <ListItem>
          <CustomListItemIcon>
            <PercentageIcon />
          </CustomListItemIcon>
          <ListItemText
            primary="Score percentage"
            secondary={`${submission?.score || 0}%`}
          />
        </ListItem>
      </Grid>
      {submission.tier && (
        <Grid item xs={6}>
          <ListItem>
            <CustomListItemIcon>
              <CategoryIcon />
            </CustomListItemIcon>
            <ListItemText
              primary="Tier"
              secondary={
                submission?.tier?.charAt(0).toUpperCase() +
                submission?.tier?.slice(1)
              }
            />
          </ListItem>
        </Grid>
      )}
    </Grid>
  );
};

export default SubmissionPreviewInfoList;

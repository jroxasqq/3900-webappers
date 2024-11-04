import { Avatar } from "@mui/material";
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';

/**
 * An icon displaying a student's tutorial progress status
 */
const ProgressStatusIcon: React.FC<{
  progressStatus: string,
}> = ({
  progressStatus
}) => {
  let color = "";
  switch(progressStatus) {
    case "not_started": {
      color = "#03A9F4"
      break;
    }
    case "in_progress": {
      color = "#FFB400"
      break;
    }
    case "complete": {
      color = "#4CAF50"
      break;
   }
    default: {
      break;
    }
  }

  const getIcon = () => {
    switch(progressStatus) {
      case "not_started": {
        return <PlayArrowRoundedIcon fontSize="large" />
      }
      case "in_progress": {
        return <PauseRoundedIcon fontSize="large" />
      }
      case "complete": {
        return <CheckRoundedIcon fontSize="large" />
      }
      default: {
        return;
      }
    }
  }


  // "in_progress", "complete" and "not_started"
  return (
    <Avatar
      sx={{
        position: 'absolute',
        top: 90,
        width: 60,
        height: 60,
        right: 20,
        backgroundColor: color
      }}>
      {getIcon()}
    </Avatar>
  )
}

export default ProgressStatusIcon;
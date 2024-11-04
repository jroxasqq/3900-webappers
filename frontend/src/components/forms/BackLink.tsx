import { Box, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

/**
 * A button to navigate back to the previous page
 */
const BackLink: React.FC<
  {
    text?: string,
    link?: string
  }
> = (
  {
    text = 'Go back',
    link = ''
  }
) => {
    const router = useRouter();

    return (
      <Box
        sx={{
          width: '100%',
          justifyContent: 'left'
        }}
      >
        <Typography
          sx={{
            width: 'fit-content',
            color: 'gray',
            fontSize: '1.5em',
            textAlign: 'left',
            cursor: 'pointer'
          }}
          onClick={() => (link ? router.push(link) : router.back())}
        >
          {`＜ ${text}`}
        </Typography>
      </Box>
    )
  }

export default BackLink;
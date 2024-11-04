import { Box, Typography } from '@mui/material';

import logoImage from '@/assets/Catalyst.svg';

/**
 * A logo component with image and text
 */
const Logo = () => {
  return (
    <Box
      sx={{
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'row',
        gap: '1em'
      }}
    >
      <Box
        sx={{ height: '5em' }}
        component='img'
        src={logoImage.src}
      />
      <Typography variant='h3'>Catalyst</Typography>
    </Box>
  )
}

export default Logo;
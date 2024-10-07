import { Box, Typography } from '@mui/material';

import logoImage from '@/assets/Catalyst.svg';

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
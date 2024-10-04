import { Box, Typography } from '@mui/material';
import React from 'react';
import Icon from './../../assets/Catalyst.svg';
import Image from 'next/image';

const NavbarLogo: React.FC = () => {
  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Image src={Icon} width={60} height={60} alt='Catalyst logo' />
        <Typography
          variant='h4'
          sx={{ color: '#000000', flexGrow: '1', ml: '10px', mr: '40px' }}
        >
          Catalyst
        </Typography>
      </Box>
    </Box>
  );
};

export default NavbarLogo;

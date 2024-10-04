import { Box, Typography } from '@mui/material';
import React from 'react';
import Icon from './../../../assets/Catalyst.svg';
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
        <Image src={Icon} width={50} height={50} alt='Catalyst logo' />
        <Typography
          variant='h5'
          sx={{ color: '#000000', flexGrow: '1', ml: 1 }}
        >
          Catalyst
        </Typography>
      </Box>
    </Box>
  );
};

export default NavbarLogo;

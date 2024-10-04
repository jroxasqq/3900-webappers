import { Box } from '@mui/material';
import React from 'react';
import Icon from './../../assets/Catalyst.svg';
import Image from 'next/image';

const NavbarLogo: React.FC = () => {
  return (
    <Box>
      <Image src={Icon} width={60} height={60} alt='Catalyst logo' />
    </Box>
  );
};

export default NavbarLogo;

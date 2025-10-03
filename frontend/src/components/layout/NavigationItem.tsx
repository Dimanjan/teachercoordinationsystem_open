import React from 'react';
import { ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavigationItemProps {
  text: string;
  icon: React.ReactNode;
  path?: string;
  onClick?: () => void;
}

const NavigationItem: React.FC<NavigationItemProps> = ({ text, icon, path, onClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (path) {
      navigate(path);
    }
    if (onClick) {
      onClick();
    }
  };

  const isSelected = path ? location.pathname === path : false;

  return (
    <ListItem disablePadding>
      <ListItemButton onClick={handleClick} selected={isSelected}>
        <ListItemIcon>{icon}</ListItemIcon>
        <ListItemText primary={text} />
      </ListItemButton>
    </ListItem>
  );
};

export default NavigationItem;

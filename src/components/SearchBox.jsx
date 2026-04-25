import React from 'react'
import SearchIcon from '@mui/icons-material/Search';
import styled from '@emotion/styled';
import { alpha, InputBase } from '@mui/material';

const SearchBar = styled('div')(({ theme }) => ({
  borderRadius: 28,
  backgroundColor: alpha(theme.palette.text.secondary, 0.06),
  color: theme.palette.text.primary,
  '&.Mui-focused': {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `0 0 0 2px ${theme.palette.primary.main}`,
  },
  marginRight: 0,
  width: '100%',
  maxWidth: 400,
  display: 'flex',
  alignItems: 'center',
  padding: "0 10px",
}));


const StyledInputBase = styled(InputBase)(({ theme }) => ({
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1),
    fontSize: '0.875rem',
  },
}));



function SearchBox({value, onChange, placeholder}) {
  const handleChange = (e) => {
    onChange(e.target.value);
  }

  return (
    <SearchBar>
      <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
      <StyledInputBase
        placeholder={placeholder || "Search products, specs..."}
        value={value}
        onChange={handleChange}
      />
  </SearchBar>
  )
}

export default SearchBox
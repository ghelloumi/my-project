import { useSelector } from 'react-redux';

export const getThemeSelector = () => {
  const { theme } = useSelector((data) => data && data.mainReducer);
  return theme;
};

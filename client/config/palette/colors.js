import { useSelector } from 'react-redux';
import { getThemeSelector } from '../../redux/mainSelectors';

const palette = {
  dark: {
    primary: {
      default: 'darkPrimary',
      type1: ''
    },
    secondary: {
      default: '',
      type1: ''
    },
    tertiary: {
      default: '',
      type1: ''
    },
    info: {
      default: '',
      type1: ''
    },
    warning: {
      default: '',
      type1: ''
    },
    danger: {
      default: '',
      type1: ''
    }
  },
  light: {
    primary: {
      default: 'lightPrimary',
      type1: ''
    },
    secondary: {
      default: '',
      type1: ''
    },
    tertiary: {
      default: '',
      type1: ''
    },
    info: {
      default: '',
      type1: ''
    },
    warning: {
      default: '',
      type1: ''
    },
    danger: {
      default: '',
      type1: ''
    }
  }
};

export const getColor = (variant, type = 'default') => {
  const theme = getThemeSelector();
  return palette[theme][variant][type];
};

import { getThemeSelector } from '../../redux/mainSelectors';

const palette = {
  dark: {
    primary: {
      default: 'black',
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
      default: 'white',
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

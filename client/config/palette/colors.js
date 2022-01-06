const palette = {
  dark: {
    primary: {
      default: '',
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
      default: '',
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

export const getColor = (theme = 'dark', variant = 'primary', type = 'default') =>
  palette[theme][variant][type];

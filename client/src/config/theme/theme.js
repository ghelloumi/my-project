import { selectTheme } from '../../redux/main/mainSelectors';

export const paletteModel = [
  {
    name: 'black',
    types: ['default', 'inverse']
  },
  {
    name: 'white',
    types: ['default', 'inverse']
  },
  {
    name: 'background',
    types: ['default', 'type1', 'type2', 'type3', 'type4', 'type5']
  },
  {
    name: 'icon',
    types: ['default']
  },
  {
    name: 'disabled',
    types: ['default']
  },
  {
    name: 'primary',
    types: ['default', 'type1']
  },
  {
    name: 'secondary',
    types: ['default', 'type1']
  },
  {
    name: 'tertiary',
    types: ['default', 'type1']
  },
  {
    name: 'info',
    types: ['default', 'type1']
  },
  {
    name: 'warning',
    types: ['default', 'type1']
  },
  {
    name: 'danger',
    types: ['default', 'type1']
  }
];

export const defaultColor = paletteModel[0].types[0];

const blackAndWhite = {
  white: {
    default: 'white',
    inverse: 'black'
  },
  black: {
    default: 'black',
    inverse: 'white'
  }
};

export const palette = {
  light: {
    ...blackAndWhite,
    background: {
      default: '#FFFFFF',
      type1: '#FFFFFF',
      type2: '#F2F3F7',
      type3: '#858796',
      type4: '#464546',
      type5: '#27292d'
    },
    icon: {
      default: '#424242'
    },
    disabled: {
      default: 'silver'
    },
    primary: {
      default: '#00B2FF',
      type1: '#006AFF'
    },
    secondary: {
      default: '#555555',
      type1: '#8a8a8a'
    },
    tertiary: {
      default: '#00A699',
      type1: '#00dcca'
    },
    info: {
      default: '#2EB67D',
      type1: '#62f8b2'
    },
    warning: {
      default: '#ECB22E',
      type1: '#f1c152'
    },
    danger: {
      default: '#E01E5A',
      type1: '#e03e70'
    }
  },
  dark: {
    ...blackAndWhite,
    background: {
      default: '#161819',
      type1: '#1A1D1E',
      type2: '#27292d',
      type3: '#323337',
      type4: '#818384',
      type5: '#FFFFFF'
    },
    icon: {
      default: '#fafafa'
    },
    disabled: {
      default: 'silver'
    },
    primary: {
      default: '#555555',
      type1: '#8a8a8a'
    },
    secondary: {
      default: '#00B2FF',
      type1: '#006AFF'
    },
    tertiary: {
      default: '#00A699',
      type1: '#00dcca'
    },
    info: {
      default: '#2EB67D',
      type1: '#62f8b2'
    },
    warning: {
      default: '#ECB22E',
      type1: '#f1c152'
    },
    danger: {
      default: '#E01E5A',
      type1: '#e03e70'
    }
  }
};

export const getColorsNames = () => {
  const colors = [];

  paletteModel.forEach((variant) =>
    variant.types.forEach((type) => colors.push(`${variant.name}.${type}`))
  );

  return colors;
};

export const typography = {
  thin: '100',
  light: '300',
  regular: '400',
  medium: '500',
  bold: '700'
};

const sizes = {
  xs: 4,
  s: 8,
  m: 16,
  l: 32,
  xl: 64
};

export const getColor = (variant = 'background', type = 'default') =>
  palette[selectTheme()][variant][type];

export const inverseTheme = (theme) => (theme === 'dark' ? 'light' : 'dark');

export default (theme) => ({
  name: theme.toUpperCase(),
  palette: palette[theme],
  typography,
  sizes
});

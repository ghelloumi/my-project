// Palette.stories.js

import ColorComponent from './ColorComponent';

import './Palette.stories.css';
import { palette } from '../theme';

export default {
  title: 'Palette',
  component: ColorComponent
};

const darkThemeColorList = Object.keys(palette.dark).map((key) => ({
  name: key,
  types: Object.keys(palette.dark[key]).map((key1) => ({
    name: key1,
    color: palette.dark[key][key1]
  }))
}));

const lightThemeColorList = Object.keys(palette.light).map((key) => ({
  name: key,
  types: Object.keys(palette.light[key]).map((key1) => ({
    name: key1,
    color: palette.light[key][key1]
  }))
}));

export const DarkTheme = () => (
  <div>
    {darkThemeColorList.map((variant) => (
      <div className="Palette" key={variant.name}>
        <p className="Palette__variantTitle">{variant.name}</p>
        <div className="Palette__colorsContainer">
          {variant.types.map((type) => (
            <div className="Palette__color" key={type.name}>
              <ColorComponent color={palette.dark[variant.name][type.name]} name={type.name} />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export const LightTheme = () => (
  <div>
    {lightThemeColorList.map((variant) => (
      <div className="Palette" key={variant.name}>
        <p className="Palette__variantTitle">{variant.name}</p>
        <div className="Palette__colorsContainer">
          {variant.types.map((type) => (
            <div className="Palette__color" key={type.name}>
              <ColorComponent color={palette.light[variant.name][type.name]} name={type.name} />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

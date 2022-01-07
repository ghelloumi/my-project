// Palette.stories.js

import ColorComponent from './ColorComponent';

import './Palette.stories.css';
import { paletteModel } from '../theme';

export default {
  title: 'Palette',
  component: ColorComponent,
  args: {
    name: 'color',
    variant: 'background',
    type: 'default'
  },
  argTypes: {
    name: { control: 'text' },
    variant: {
      control: { type: 'select' },
      options: paletteModel.map((v) => v.name)
    },
    type: {
      control: { type: 'text' }
    }
  }
};

export const Color = (args) => <ColorComponent {...args} />;

export const DefaultTheme = () => (
  <div>
    {paletteModel.map((variant) => (
      <div className="Palette" key={variant.name}>
        <p className="Palette__variantTitle">{variant.name}</p>
        <div className="Palette__colorsContainer">
          {variant.types.map((type) => (
            <div className="Palette__color" key={type}>
              <ColorComponent name={type} variant={variant.name} type={type} />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

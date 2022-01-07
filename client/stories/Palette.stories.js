// Palette.stories.js
import styled from 'styled-components';
import { paletteModel } from '../config/theme/theme';
import ColorComponent from '../UI/atoms/ColorComponent';

const PaletteVariantTitle = styled.p`
  font-weight: bold;
  &::first-letter {
    text-transform: capitalize;
  }
`;

const PaletteColorsContainer = styled.div`
  display: flex;
`;

const PaletteColor = styled.div`
  margin: ${({ theme }) => theme.sizes.s + theme.sizes.xs}px;
`;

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
      <div key={variant.name}>
        <PaletteVariantTitle>{variant.name}</PaletteVariantTitle>
        <PaletteColorsContainer>
          {variant.types.map((type) => (
            <PaletteColor key={type}>
              <ColorComponent name={type} variant={variant.name} type={type} />
            </PaletteColor>
          ))}
        </PaletteColorsContainer>
      </div>
    ))}
  </div>
);

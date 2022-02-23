// Palette.stories.js
import styled from 'styled-components';
import { paletteModel } from '../../config/theme/theme';
import ColorComponent from '../../UI/atoms/ColorComponent';

const PaletteContainer = styled.div``;

const PaletteVariantTitle = styled.p`
  font-weight: bold;
  &::first-letter {
    text-transform: capitalize;
  }
`;

const PaletteColorsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

const PaletteColor = styled.div`
  margin: ${({ theme }) => theme.sizes.s / 4}px;
`;

export default {
  title: 'Base/Palette'
};

export const Theme = () => (
  <PaletteContainer>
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
  </PaletteContainer>
);

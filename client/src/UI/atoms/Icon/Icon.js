import PropTypes from 'prop-types';
import styled from 'styled-components';
import _get from 'lodash/get';
import { hover, square } from '../../../config/theme/mixins';
import { defaultColor, getColorsNames } from '../../../config/theme/theme';

import icons from './icons.json';

export const ICONS_NAMES = [
  'account',
  'add',
  'add2',
  'alert',
  'apps',
  'bars',
  'browse',
  'calendar',
  'cards',
  'check',
  'chevron-down',
  'chevron-up',
  'close',
  'collapse',
  'comment',
  'comments',
  'compare',
  'copy',
  'clone',
  'dashboard',
  'delete',
  'dots',
  'dots-v',
  'down',
  'download',
  'drag',
  'edit',
  'error',
  'expand',
  'export',
  'favorite',
  'filter',
  'help',
  'hide',
  'import',
  'info',
  'json',
  'list',
  'list-bulleted',
  'lock',
  'map-marker',
  'paperclip',
  'pie',
  'print',
  'remove',
  'save',
  'search',
  'settings',
  'show',
  'sort',
  'stats',
  'treemap',
  'undo',
  'up',
  'upload'
];

export const ICONS_SIZES = ['tiny', 'small', 'medium', 'large', 'big', 'huge', 'none'];

const getIconSize = (squareDim, padding, svgSquare, svgTop, divTop, divLeft) => `
	  ${square(`${squareDim}px`)};
	  ${padding && `padding:${padding}px;`}

	  > svg{
      @include square(${svgSquare}px);
      ${svgTop && `top:${svgTop}px;`}
    }
    > div{
      top: ${divTop}px;
      ${divLeft && `left:${divLeft}px;`}
    }
`;

const handleIconSize = (theme, size) => {
  const n4 = _get(theme, 'sizes.xs');
  const n2 = n4 / 2;
  const n8 = _get(theme, 'sizes.s');
  const n10 = n8 + n4 / 2;
  const n12 = n8 + n4;
  const n28 = n12 + n8;
  const n64 = _get(theme, 'sizes.xl');

  switch (size) {
    case 'tiny':
      return getIconSize(n28, n8, n12, -n4, n28 + n4 / 2, 0);
    case 'small':
      return getIconSize(3 * n10 + n8, 0, n10 + n8, 0, 10 * n10, 0);
    case 'medium':
      return getIconSize(n12 * 3 + n10, 0, 3 * n12 - n10, 0, 3 * n12 + n10, 0);
    case 'large':
      return getIconSize(n64 - n2, 0, 4 * n10 + n2, 0, 6 * n10, 0);
    case 'big':
      return getIconSize(10 * n10, 0, 8 * n10, 0, 9 * n10 + n4, 0);
    case 'huge':
      return getIconSize(14 * n10, 0, 12 * n10, 0, 13 * n10 + n8, n10);
    default:
      return '';
  }
};

const IconContainer = styled.a`
  z-index: 999;
  position: relative;
  display: inline-block;
  padding: ${({ theme }) => _get(theme, 'sizes.s') + _get(theme, 'sizes.xs') / 2}px;
  border-radius: 50%;
  box-sizing: border-box;
  cursor: ${({ disabled }) => (disabled ? 'default' : 'pointer')};

  ${({ theme, size }) => size && handleIconSize(theme, size)}
  &:hover {
    transition: background-color 0.2s linear 0.1s;
    > div {
      opacity: 1;
      visibility: visible;
      transition: opacity 0.3s linear 0.3s, visibility 0s linear 0.3s;
    }

    > svg {
      ${({ disabled }) => !disabled && hover()}
    }
  }
`;

const SVG = styled.svg`
  position: relative;
  top: -1px;
  fill: ${({ theme, disabled, color }) =>
    _get(theme, `palette.${disabled ? 'disabled.default' : color}`, defaultColor)};
`;

const Icon = ({ name, size, color, disabled, onClick }) => {
  const iconPath = icons[name] || null;

  const onKeyUpHandler = (event) => {
    if (event.keyCode === 13) {
      onClick(event);
    }
  };

  const tabIndex = !disabled && onClick ? 0 : 1;

  return iconPath ? (
    <IconContainer
      role="button"
      tabIndex={tabIndex}
      onKeyUp={onKeyUpHandler}
      onClick={onClick || null}
      disabled={disabled}
      size={size}>
      <SVG
        focusable="false"
        viewBox="0 0 24 24"
        aria-hidden="true"
        role="presentation"
        disabled={disabled}
        color={color}>
        <path d={iconPath} />
      </SVG>
    </IconContainer>
  ) : (
    <div>icon error</div>
  );
};

Icon.defaultProps = {
  disabled: false,
  size: 'medium',
  onClick: undefined,
  color: 'icon.default'
};

Icon.propTypes = {
  name: PropTypes.oneOf(ICONS_NAMES).isRequired,
  size: PropTypes.oneOf(ICONS_SIZES),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  color: PropTypes.oneOf(getColorsNames())
};

export default Icon;

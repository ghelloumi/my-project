import PropTypes from 'prop-types';
import styled from 'styled-components';
import _get from 'lodash/get';
import { square } from '../../../config/theme/mixins';
import { defaultColor } from '../../../config/theme/theme';

import icons from './icons.json';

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

const handleIconSize = (size) => {
	switch (size) {
		case 'tiny':
			return getIconSize(28, 8, 12, -4, 30, 0);
		case 'small':
			return getIconSize(38, 0, 18, 0, 40, 0);
		case 'medium':
			return getIconSize(46, 0, 26, 0, 46, 0);
		case 'large':
			return getIconSize(62, 0, 42, 0, 60, 0);
		case 'big':
			return getIconSize(100, 0, 80, 0, 94, 0);
		case 'huge':
			return getIconSize(140, 0, 120, 0, 138, 10);
		default:
			return '';
	}
};

const IconContainer = styled.a`
	position: relative;
	display: inline-block;
	padding: 10px;
	border-radius: 50%;
	box-sizing: border-box;
	cursor: ${({ disabled }) => (disabled ? 'default' : 'pointer')};

	${({ size }) => size && handleIconSize(size)}
	&:hover {
		transition: background-color 0.2s linear 0.1s;

		> div {
			opacity: 1;
			visibility: visible;
			transition: opacity 0.3s linear 0.3s, visibility 0s linear 0.3s;
		}

		> svg {
			${({ theme, disabled }) =>
				!disabled && `fill: ${_get(theme, 'palette.icon.hover', defaultColor)}`};
		}
	}
`;

const SVG = styled.svg`
	position: relative;
	top: -1px;
	fill: ${({ theme, disabled }) =>
		_get(theme, `palette.${disabled ? 'disabled.default' : 'icon.default'}`, defaultColor)};
`;

const Tooltip = styled.div`
	z-index: 300;
	visibility: hidden;
	opacity: 0;
	position: absolute;
	padding: 4px 7px 3px;
	top: 34px;
	left: 0;
	color: white;
	background-color: grey;
	border-radius: 3px;
	font-size: 12px;
	font-style: normal;
`;

const Icon = ({ className, name, size, tooltip, disabled, onClick }) => {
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
				className={className}
				focusable="false"
				viewBox="0 0 24 24"
				aria-hidden="true"
				role="presentation"
				disabled={disabled}>
				<path d={iconPath} />
			</SVG>
			{tooltip && <Tooltip>{tooltip}</Tooltip>}
		</IconContainer>
	) : (
		<div>icon error</div>
	);
};

Icon.defaultProps = {
	className: '',
	disabled: false,
	size: 'medium',
	tooltip: '',
	onClick: undefined
};

Icon.propTypes = {
	className: PropTypes.string,
	name: PropTypes.oneOf([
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
		'clock-open',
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
	]).isRequired,
	size: PropTypes.oneOf(['tiny', 'small', 'medium', 'large', 'big', 'huge', 'none']),
	tooltip: PropTypes.string,
	disabled: PropTypes.bool,
	onClick: PropTypes.func,
	color: PropTypes.string
};

export default Icon;

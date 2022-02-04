import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import _get from 'lodash/get';
import { lighten } from 'polished';
import Icon, { IconType } from './Icon/Icon';
import { defaultColor, getColorsNames } from '../../config/theme/theme';

export const TOGGLE_SWITCH_SIZES = ['small', 'medium', 'large'];

const Container = styled.div`
	position: relative;
	display: flex;
	width: fit-content;
	align-items: center;

	&::before {
		content: '';
		position: absolute;
		height: ${({ theme }) => `calc(100% - ${_get(theme, 'sizes.xs')}px)`};
		width: ${({ theme, beforeWidth, switched }) =>
			switched
				? `calc(100% - ${beforeWidth + _get(theme, 'sizes.xs')}px)`
				: `${beforeWidth - _get(theme, 'sizes.xs')}px`};
		background: ${({ theme, color1, color2, switched }) =>
			_get(theme, `palette.${switched ? color2 : color1}`)};
		transform: translate3d(
			${({ theme, beforeWidth, switched }) =>
				switched ? beforeWidth + _get(theme, 'sizes.xs') / 2 : _get(theme, 'sizes.xs') / 2}px,
			0,
			0
		);
		border-radius: ${({ switched, borderRadius }) =>
			switched
				? `0 ${borderRadius}px ${borderRadius}px 0`
				: `${borderRadius}px 0 0 ${borderRadius}px`};
		transition: transform 100ms ease-in, border-radius 100ms ease-in;
	}

	> div {
		display: flex;
		align-items: center;
		justify-content: space-between;
		cursor: pointer;
		border: 1px solid
			${({ theme }) => lighten(0.4, _get(theme, 'palette.background.type4', defaultColor))};
		height: ${({ theme, size }) => {
			switch (size) {
				case 'small':
					return `${_get(theme, 'sizes.m')}px`;
				case 'large':
					return `${_get(theme, 'sizes.xl')}px`;
				default:
					return `${_get(theme, 'sizes.l') + _get(theme, 'sizes.xs')}px`;
			}
		}};

		& > p {
			width: 100%;
			padding: ${({ theme }) => `0 ${_get(theme, 'sizes.s')}px`};
			text-align: center;
			z-index: 2;
			font-size: ${({ size }) => {
				switch (size) {
					case 'small':
						return '0.6rem';
					case 'large':
						return '2rem';
					default:
						return '1rem';
				}
			}};
		}

		&:first-of-type {
			border-right: 0;
			border-radius: ${({ borderRadius }) => `${borderRadius}px 0 0 ${borderRadius}px`};
			pointer-events: ${({ switched }) => (switched ? 'unset' : 'none')};
		}

		&:last-of-type {
			border-left: 0;
			border-radius: ${({ borderRadius }) => `0 ${borderRadius}px ${borderRadius}px 0`};
			pointer-events: ${({ switched }) => (switched ? 'none' : 'unset')};
		}
	}
`;

const ToggleSwitch = ({
	size,
	label1,
	label2,
	icon1,
	icon2,
	color1,
	color2,
	borderRadius,
	onChange,
	isSwitched
}) => {
	const [switched, setSwitched] = useState(isSwitched);
	const label1Ref = useRef();
	const label2Ref = useRef();

	useEffect(() => {
		setSwitched(isSwitched);
	}, [isSwitched]);

	const beforeWidth = label1Ref?.current?.getBoundingClientRect().width;

	const onKeyUpHandler = (event, pos) => {
		if (event.keyCode === 13) {
			setSwitched(pos);
		}
	};

	const handleClick = (pos) => {
		onChange({
			label: pos ? label2 : label1,
			element: pos ? label2Ref?.current : label1Ref?.current
		});
		setSwitched(pos);
	};

	return (
		<Container
			switched={switched}
			beforeWidth={beforeWidth || 0}
			color1={color1}
			color2={color2}
			borderRadius={borderRadius}
			size={size}>
			<div
				role="button"
				onClick={() => {
					handleClick(false);
				}}
				onKeyUp={(event) => onKeyUpHandler(event, false)}
				tabIndex={0}
				ref={label1Ref}>
				<div>{icon1 && <Icon name={icon1} size={size === 'small' ? 'tiny' : size} />}</div>
				{label1 && <p>{label1}</p>}
			</div>
			<div
				role="button"
				onClick={() => {
					handleClick(true);
				}}
				onKeyUp={(event) => onKeyUpHandler(event, true)}
				tabIndex={0}
				ref={label2Ref}>
				{label2 && <p>{label2}</p>}
				<div>{icon2 && <Icon name={icon2} size={size === 'small' ? 'tiny' : size} />}</div>
			</div>
		</Container>
	);
};

ToggleSwitch.defaultProps = {
	size: 'medium',
	color1: 'primary.type1',
	color2: 'primary.type1',
	borderRadius: 4,
	onChange: undefined,
	isSwitched: false
};

ToggleSwitch.propTypes = {
	size: PropTypes.oneOf(TOGGLE_SWITCH_SIZES),
	label1: PropTypes.string,
	label2: PropTypes.string,
	icon1: IconType,
	icon2: IconType,
	color1: PropTypes.oneOf(getColorsNames()),
	color2: PropTypes.oneOf(getColorsNames()),
	borderRadius: PropTypes.number,
	onChange: PropTypes.func,
	isSwitched: PropTypes.bool
};

export default ToggleSwitch;

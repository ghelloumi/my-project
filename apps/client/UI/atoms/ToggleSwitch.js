import styled from 'styled-components';
import { useState } from 'react';
import PropTypes from 'prop-types';
import Icon, { IconType } from './Icon/Icon';

const Container = styled.div`
	display: flex;
	border-radius: 20px;
	border: 0;
	background: #353b48;
	position: relative;
	height: 52px;
	width: fit-content;

	&::before {
		top: 50%;
		left: ${({ switched }) => (switched ? '0%' : '50%')};
		content: '';
		position: absolute;
		height: calc(100% - 4px);
		width: calc(50% - 4px);
		border-radius: ${({ switched }) => (switched ? '18px 0 0 18px' : '0 18px 18px 0')};
		border: 2px solid #353b48;
		background: ${({ switched }) => (switched ? 'red' : 'blue')};
		transition: left 0.1s linear, background 0.1s linear, border-radius 0.1s linear;
		transform: translateY(-50%);
		z-index: 1;
	}
`;

const ToggleSide = styled.div`
	display: flex;
	align-items: center;
	width: 50%;
	cursor: pointer;

	&:first-of-type {
		border-radius: 18px 0 0 18px;
	}

	&:last-of-type {
		border-radius: 0 18px 18px 0;
	}
`;

const Label = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 14px;
	width: 100%;
	height: 100%;
	color: #f5f6fa;
	z-index: 2;
	transition: color 0.1s linear;
	padding: 0 8px;
`;

export const TOGGLE_SWITCH_SIZES = ['small', 'medium', 'large'];

const ToggleSwitch = ({ size, label1, label2, icon1, icon2 }) => {
	const [switched, setSwitched] = useState(true);

	return (
		<Container switched={switched}>
			<ToggleSide onClick={() => setSwitched(true)}>
				<Label>
					{icon1 && <Icon name={icon1} />}
					{label1 && label1}
				</Label>
			</ToggleSide>
			<ToggleSide onClick={() => setSwitched(false)}>
				<Label>
					{label2 && label2}
					{icon2 && <Icon name={icon2} />}
				</Label>
			</ToggleSide>
		</Container>
	);
};

ToggleSwitch.propTypes = {
	size: PropTypes.oneOf(TOGGLE_SWITCH_SIZES),
	label1: PropTypes.string,
	label2: PropTypes.string,
	icon1: IconType,
	icon2: IconType
};

export default ToggleSwitch;

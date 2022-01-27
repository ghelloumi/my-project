import styled from 'styled-components';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import { lighten } from 'polished';
import { useEffect, useState } from 'react';
import Icon from '../atoms/Icon/Icon';
import Text from '../atoms/Text';
import { defaultColor } from '../../config/theme/theme';

const MessageBoxContainer = styled.div`
	width: ${({ theme }) => _get(theme, 'sizes.xl') * 6}px;
	background: ${({ theme }) => _get(theme, 'palette.background.type2', defaultColor)};
	border: 1px solid ${({ theme, color }) => _get(theme, `palette.${color}`, defaultColor)};
	border-radius: ${({ theme }) => _get(theme, 'sizes.xs') / 2}px;
	display: flex;
	align-items: center;
	text-align: left;
	position: fixed;
	z-index: 1000;
	${({ theme, position, translate, destruct }) => {
		const distance = `${_get(theme, 'sizes.s')}px`;
		let translateX = `calc(100% + ${distance})`;
		let opacity = 0;
		if (translate) {
			translateX = 0;
			opacity = 1;
		}

		if (destruct) {
			translateX = `calc(-10% + ${distance})`;
			opacity = 0;
		}

		return `
			${position === 'bottom' ? 'bottom' : 'top'}: ${distance};
			right: ${distance};
			opacity: ${opacity};
			transform: translate3d(${translateX},0, 0);
			transition: transform 500ms ease-in-out 25ms, opacity 500ms ease-in-out 25ms;
		`;
	}}
`;

const Message = styled.div`
	display: flex;
	width: 100%;

	& > p {
		padding: 0 ${({ theme }) => _get(theme, 'sizes.m')}px;
	}
`;

const IconContainer = styled.div`
	display: flex;
	align-items: center;
	background: ${({ theme, color }) => lighten(0.35, _get(theme, `palette.${color}`, defaultColor))};
`;

const CloseButton = styled.div``;

const MESSAGE_BOX_TYPES = ['success', 'warning', 'error'];

const MESSAGE_POSITIONS = ['top', 'bottom'];

const MessageBox = ({ type, message, delay, position }) => {
	const [translate, setTranslate] = useState(false);
	const [destruct, setDestruct] = useState(false);

	let timeout;
	let iconName;
	let color;
	if (type === 'success') {
		iconName = 'check';
		color = 'info.default';
	} else if (type === 'error') {
		iconName = 'error';
		color = 'danger.default';
	} else {
		iconName = 'info';
		color = 'warning.default';
	}

	useEffect(() => {
		setTimeout(() => setTranslate(true), 1);

		timeout = setTimeout(() => setDestruct(true), delay);
	}, []);

	const handleClose = () => {
		setDestruct(true);
		clearTimeout(timeout);
	};

	return (
		<MessageBoxContainer
			color={color}
			position={position}
			translate={translate}
			destruct={destruct}>
			<Message>
				<IconContainer color={color}>
					<Icon name={iconName} color={color} />
				</IconContainer>
				<Text color={color}>{message}</Text>
			</Message>
			<CloseButton>
				<Icon name="close" size="small" onClick={handleClose} />
			</CloseButton>
		</MessageBoxContainer>
	);
};

MessageBox.defaultProps = {
	delay: 2000,
	position: 'bottom'
};

MessageBox.propTypes = {
	type: PropTypes.oneOf(MESSAGE_BOX_TYPES).isRequired,
	message: PropTypes.string.isRequired,
	delay: PropTypes.number,
	position: PropTypes.oneOf(MESSAGE_POSITIONS)
};

export default MessageBox;

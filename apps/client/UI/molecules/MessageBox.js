import styled from 'styled-components';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import { lighten } from 'polished';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import Icon from '../atoms/Icon/Icon';
import Text from '../atoms/Text';
import { defaultColor } from '../../config/theme/theme';
import { removeMessageBoxAction } from '../../redux/main/mainActions';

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
	${({ theme, position, translate, destruct, index }) => {
		const distance = `${_get(theme, 'sizes.s')}px`;
		const translateY = `calc(${position === 'bottom' ? '-' : ''}${index} * (100% + 8px))`;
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
			transform: translate3d(${translateX},${translateY}, 0);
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

const Progress = styled.div`
	height: ${({ theme }) => _get(theme, 'sizes.xs') / 2}px;
	width: ${({ progressing }) => (progressing ? '100%' : '0')};
	background: ${({ theme, color }) => _get(theme, `palette.${color}`, defaultColor)};
	position: absolute;
	bottom: 0;
	transition: width ${({ delay }) => delay}ms ease;
	transition-delay: 0.5s;
`;

const Close = styled.a`
	cursor: pointer;
`;

export const MESSAGE_BOX_TYPES = ['success', 'warning', 'error'];

export const MESSAGE_POSITIONS = ['top', 'bottom'];

const MessageBox = ({ id, type, message, delay, position, index, withProgress }) => {
	const [translate, setTranslate] = useState(false);
	const [destruct, setDestruct] = useState(false);
	const [progressing, setProgressing] = useState(false);
	const dispatch = useDispatch();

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

	// Functions
	const removeMessageHandler = () => {
		setDestruct(true);
		setTimeout(() => dispatch(removeMessageBoxAction(id, position)), 500);
	};

	const handleClose = () => {
		removeMessageHandler();
		clearTimeout(timeout);
	};

	const onKeyUpHandler = (event) => {
		if (event.keyCode === 13) {
			onClick(event);
		}
	};

	// Effects
	useEffect(() => {
		setTimeout(() => {
			setTranslate(true);
			if (withProgress) {
				setProgressing(true);
			}
		}, 1);
		if (delay) {
			timeout = setTimeout(() => removeMessageHandler(), delay);
		}
	}, [delay]);

	return (
		<MessageBoxContainer
			color={color}
			position={position}
			translate={translate}
			destruct={destruct}
			index={index}>
			<Message>
				<IconContainer color={color}>
					<Icon name={iconName} color={color} />
				</IconContainer>
				<Text color={color}>{message}</Text>
			</Message>
			<div>
				<Close role="button" onKeyUp={onKeyUpHandler} onClick={handleClose} tabIndex={0}>
					<Icon name="close" size="small" />
				</Close>
			</div>
			{withProgress && <Progress color={color} progressing={progressing} delay={delay} />}
		</MessageBoxContainer>
	);
};

MessageBox.defaultProps = {
	delay: 0,
	position: 'bottom',
	withProgress: false
};

MessageBox.propTypes = {
	id: PropTypes.string.isRequired,
	type: PropTypes.oneOf(MESSAGE_BOX_TYPES).isRequired,
	message: PropTypes.string.isRequired,
	delay: PropTypes.number,
	position: PropTypes.oneOf(MESSAGE_POSITIONS),
	index: PropTypes.number.isRequired,
	withProgress: PropTypes.bool
};

export default MessageBox;

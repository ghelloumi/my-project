import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { isElementInViewport } from '../../utils/elements';
import { removeItemByValueFromArray } from '../../utils/arrays';

const TooltipWrapper = styled.div`
	display: inline-block;
	position: relative;
`;

const textColor = 'white';
const bg = 'black';
const margin = '1px';
const arrowSize = '6px';

const TooltipElem = styled.div`
	position: absolute;
	border-radius: 4px;
	left: 50%;
	transform: translateX(-50%);
	padding: 6px;
	color: ${textColor};
	background: ${bg};
	font-size: 14px;
	font-family: sans-serif;
	line-height: 1;
	z-index: 100;
	white-space: nowrap;

	&::before {
		content: '  ';
		left: 50%;
		border: ${arrowSize} solid transparent;
		height: 0;
		width: 0;
		position: absolute;
		pointer-events: none;
		margin-left: calc(${arrowSize} * -1);
	}

	${({ direction }) => {
		switch (direction) {
			case 'right':
				return `
					  left: calc(100% + ${margin});
					  top: 50%;
  					transform: translateX(0) translateY(-50%);
						&::before {
							left: calc(${arrowSize} * -1);
							top: 50%;
							transform: translateX(0) translateY(-50%);
							border-right-color: ${bg};

						}
				`;
			case 'left':
				return `
					  right: calc(100% + ${margin});
					  top: 50%;
  					transform: translateX(0) translateY(-50%);
  					left: auto;
						&::before {
							left: auto;
							right: calc(${arrowSize} * -2);
							top: 50%;
							transform: translateX(0) translateY(-50%);
							border-left-color: ${bg};
						}
				`;
			case 'bottom':
				return `
					bottom: calc(${margin} * -1);
					&::before {
						bottom: 100%;
						border-bottom-color: ${bg};
					}
				`;

			default:
				return `
					top: calc(${margin} * -1);
					&::before {
						top: 100%;
						border-top-color: ${bg};
					}
				`;
		}
	}}
`;

export const TOOLTIP_DIRECTIONS = ['top', 'right', 'bottom', 'left'];

const Tooltip = ({ children, content, direction, delay }) => {
	const [active, setActive] = useState(false);
	const [tooltipDirection, setTooltipDirection] = useState(direction);
	const [remainDirections, setRemainDirections] = useState(
		TOOLTIP_DIRECTIONS.filter((tooltipDir) => tooltipDir !== direction)
	);
	const tooltipElement = useRef();

	useEffect(() => {
		if (tooltipElement.current && !isElementInViewport(tooltipElement.current)) {
			if (remainDirections.length) {
				const item = remainDirections[0];
				setTooltipDirection(item);
				setRemainDirections((prevState) => removeItemByValueFromArray(prevState, item));
			}
		}
	}, [active, direction]);

	const showTip = () => {
		setActive(true);
	};

	const hideTip = () => {
		setTimeout(() => {
			setActive(false);
		}, delay);
	};

	return content ? (
		<TooltipWrapper onMouseEnter={showTip} onMouseLeave={hideTip}>
			{children}
			{active && (
				<TooltipElem ref={tooltipElement} direction={tooltipDirection}>
					{content}
				</TooltipElem>
			)}
		</TooltipWrapper>
	) : (
		children
	);
};

Tooltip.propTypes = {
	direction: PropTypes.oneOf(TOOLTIP_DIRECTIONS),
	content: PropTypes.string.isRequired,
	delay: PropTypes.number,
	children: PropTypes.node.isRequired
};

Tooltip.defaultProps = {
	direction: 'top',
	delay: 1
};

export default Tooltip;

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import { isElementInViewport } from '../../utils/elements';
import { removeItemByValueFromArray } from '../../utils/arrays';
import { defaultColor } from '../../config/theme/theme';

const TooltipWrapper = styled.div`
  display: inline-block;
  position: relative;
`;

const TooltipElem = styled.div`
  --textColor: ${({ theme }) => _get(theme, `palette.background.default`, defaultColor)};
  --bg: ${({ theme }) => _get(theme, `palette.background.type4`, defaultColor)};
  --margin: ${({ theme }) => `${_get(theme, `sizes.s`) / 2}px`};
  --arrowSize: ${({ theme }) => `${(_get(theme, `sizes.xs`) / 2) * 3}px`};

  position: absolute;
  border-radius: ${({ theme }) => `${_get(theme, `sizes.s`) / 2}px`};
  left: 50%;
  transform: translateX(-50%);
  padding: var(--arrowSize);
  color: var(--textColor);
  background: var(--bg);
  font-size: 0.8rem;
  font-family: sans-serif;
  line-height: 1;
  z-index: 100;
  white-space: nowrap;

  &::before {
    content: '  ';
    left: 50%;
    border: var(--arrowSize) solid transparent;
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
    margin-left: calc(var(--arrowSize) * -1);
  }

  ${({ direction }) => {
    switch (direction) {
      case 'right':
        return `
					  left: calc(100% + var(--margin));
					  top: 50%;
  					transform: translateX(0) translateY(-50%);
						&::before {
							left: calc(var(--arrowSize) * -1);
							top: 50%;
							transform: translateX(0) translateY(-50%);
							border-right-color: var(--bg);

						}
				`;
      case 'left':
        return `
					  right: calc(100% + var(--margin));
					  top: 50%;
  					transform: translateX(0) translateY(-50%);
  					left: auto;
						&::before {
							left: auto;
							right: calc(var(--arrowSize) * -2);
							top: 50%;
							transform: translateX(0) translateY(-50%);
							border-left-color: var(--bg);
						}
				`;
      case 'bottom':
        return `
					bottom: calc(var(--margin) * -1);
					&::before {
						bottom: 100%;
						border-bottom-color: var(--bg);
					}
				`;

      default:
        return `
					top: calc(var(--margin) * -1);
					&::before {
						top: 100%;
						border-top-color: var(--bg);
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
    if (
      tooltipElement.current &&
      !isElementInViewport(tooltipElement.current) &&
      remainDirections.length
    ) {
      const item = remainDirections[0];
      setTooltipDirection(item);
      setRemainDirections((prevState) => removeItemByValueFromArray(prevState, item));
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

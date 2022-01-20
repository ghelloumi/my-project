import PropTypes from 'prop-types';
import styled from 'styled-components';
import { useEffect, useRef, useState } from 'react';

const Input = styled.input`
	border: none;
	width: 100%;
	background: ${({ isSelected }) => (isSelected ? '#4caf5024' : 'none')};
	text-align: center;
	padding: 4px 0;
	display: block;
	cursor: ${({ isSelected }) => (isSelected ? 'default' : 'pointer')};
`;

const ModifiableCell = ({ name, currentValue, updateField }) => {
	// Hooks
	const [clicked, setClicked] = useState(false);
	const [value, _setValue] = useState(currentValue);
	const valueRef = useRef(value);

	const setValue = (data) => {
		valueRef.current = data;
		_setValue(data);
	};
	const input = useRef();

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (input.current && !input.current?.contains(event.target)) {
				event.preventDefault();

				if ((name === 'value' && valueRef.current) || name === 'description') {
					setClicked(false);
					updateField(valueRef.current);
				}
			}
		};

		const handleEnterClick = (event) => {
			if (event.keyCode === 13) {
				event.preventDefault();

				if ((name === 'value' && valueRef.current) || name === 'description') {
					setClicked(false);
					updateField(valueRef.current);
				}
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('keyup', handleEnterClick);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keyup', handleEnterClick);
		};
	}, []);

	useEffect(() => {
		if (clicked) {
			input.current.select();
		}
	}, [clicked]);

	const inputProps = {
		type: 'submit',
		onClick: () => setClicked(true),
		value: currentValue
	};

	const selectedInputProps = {
		ref: input,
		value: valueRef.current,
		onChange: (e) => setValue(e.target.value),
		isSelected: true
	};

	return (
		<td>
			<Input {...(clicked ? selectedInputProps : inputProps)} />
		</td>
	);
};

ModifiableCell.propTypes = {
	name: PropTypes.string.isRequired,
	updateField: PropTypes.func.isRequired,
	currentValue: PropTypes.string.isRequired
};

export default ModifiableCell;

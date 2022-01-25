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
	const [value, setValue] = useState(currentValue);
	const input = useRef();

	const valueRef = useRef(value);
	const setValueByRef = (data) => {
		valueRef.current = data;
		setValue(data);
	};

	// Functions
	const handleClick = () => {
		setClicked(true);
	};

	const handleChange = (event) => {
		setValueByRef(event.target.value);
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

	useEffect(() => {
		setValueByRef(currentValue);
	}, [currentValue]);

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

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	useEffect(() => {
		if (clicked) {
			input.current.select();
		}
	}, [clicked]);

	const inputProps = {
		type: 'submit',
		onClick: handleClick,
		value: valueRef.current
	};

	const selectedInputProps = {
		ref: input,
		value: valueRef.current,
		isSelected: true,
		onChange: handleChange,
		onKeyUp: handleEnterClick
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

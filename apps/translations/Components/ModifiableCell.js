import PropTypes from 'prop-types';
import styled from 'styled-components';
import { useEffect, useRef, useState } from 'react';

const Button = styled.button`
	background: none;
	border: none;
	width: 100%;
	padding: 4px 0;
	cursor: pointer;
`;

const Input = styled.input`
	border: none;
	width: 100%;
	background: #4caf5024;
	text-align: center;
	padding: 4px 0;
`;

const ModifiableCell = ({ value, updateField }) => {
	const [clicked, setClicked] = useState(false);
	const [newValue, setNewValue] = useState(value);

	const input = useRef();

	const handleClick = () => {
		setClicked(true);
	};

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (input.current && !input.current?.contains(event.target)) {
				setClicked(false);
			}
		};

		const handleEnterClick = (event) => {
			if (event.keyCode === 13) {
				event.preventDefault();
				setClicked(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('keyup', handleEnterClick);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keyup', handleClickOutside);
		};
	}, [input]);

	useEffect(() => {
		if (clicked) {
			input.current.select();
		} else {
			updateField(newValue);
		}
	}, [clicked, input]);

	return (
		<td>
			{clicked ? (
				<Input ref={input} value={newValue} onChange={(e) => setNewValue(e.target.value)} />
			) : (
				<Button onClick={handleClick}>{value}</Button>
			)}
		</td>
	);
};

ModifiableCell.propTypes = {
	updateField: PropTypes.func,
	value: PropTypes.string
};

export default ModifiableCell;

import { Fragment, useState } from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';

const AddTranslationKeyButton = styled.button`
	text-align: center;
	width: 100%;
	cursor: pointer;
	border-radius: 0;
	border: 0;
`;

const AddNewTranslationKeyInput = styled.input`
	width: 100%;
	box-sizing: border-box;
	border-radius: 0;
	border: 0;
	background: ${({ error }) => error && '#ff00001f'};
	padding: 2px 5px;
	text-align: center;
`;

const AddNewTranslationKey = ({ addTranslationKey }) => {
	const initNewTranslationKeyValues = {
		key: '',
		value: '',
		description: ''
	};

	const [addingNewTranslationKey, setAddingNewTranslationKey] = useState(false);
	const [newTranslationKeyValues, setNewTranslationKeyValues] = useState(
		initNewTranslationKeyValues
	);
	const [errors, setErrors] = useState({ key: false, value: false });

	const onChangeHandle = (event) => {
		setErrors((prevState) => ({
			...prevState,
			[event.target.name]: !event.target.value
		}));

		if (event.target.name === 'key' && event.target.value.split(' ').length > 1) {
			setErrors({ ...errors, key: true });
		}

		setNewTranslationKeyValues((prevState) => ({
			...prevState,
			[event.target.name]: event.target.value
		}));
	};

	const addNewTranslationKey = () => {
		if (!errors.key && newTranslationKeyValues.key && newTranslationKeyValues.value) {
			addTranslationKey(newTranslationKeyValues);
			setAddingNewTranslationKey(false);
			setNewTranslationKeyValues(initNewTranslationKeyValues);
		}
	};

	return addingNewTranslationKey ? (
		<Fragment>
			<tr>
				<td>
					<AddNewTranslationKeyInput
						type="text"
						name="key"
						value={newTranslationKeyValues.translationKey}
						onChange={onChangeHandle}
						error={errors.key}
					/>
				</td>
				<td>
					<AddNewTranslationKeyInput
						type="text"
						name="value"
						value={newTranslationKeyValues.value}
						onChange={onChangeHandle}
						error={errors.value}
					/>
				</td>
				<td>
					<AddNewTranslationKeyInput
						type="text"
						name="description"
						value={newTranslationKeyValues.description}
						onChange={onChangeHandle}
					/>
				</td>
			</tr>
			<tr>
				<td colSpan={3}>
					<AddTranslationKeyButton onClick={addNewTranslationKey}>+</AddTranslationKeyButton>
				</td>
			</tr>
			<tr>
				<td colSpan={3}>
					<AddTranslationKeyButton onClick={() => setAddingNewTranslationKey(false)}>
						Cancel
					</AddTranslationKeyButton>
				</td>
			</tr>
		</Fragment>
	) : (
		<tr>
			<td colSpan={3}>
				<AddTranslationKeyButton onClick={() => setAddingNewTranslationKey(true)}>
					+
				</AddTranslationKeyButton>
			</td>
		</tr>
	);
};

AddNewTranslationKey.propTypes = {
	addTranslationKey: PropTypes.func.isRequired
};

export default AddNewTranslationKey;

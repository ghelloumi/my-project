import styled from 'styled-components';
import PropTypes from 'prop-types';
import { Fragment, useState } from 'react';

const AddTranslationKey = styled.button`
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
`;

const TableBody = ({ selectedTranslations, translationSection }) => {
	const [addingNewTranslationKey, setAddingNewTranslationKey] = useState(false);
	const [values, setValues] = useState({ key: '', value: '', description: '' });
	const [errors, setErrors] = useState({ key: false, value: false });

	const onChangeHandle = (event) => {
		setValues((prevState) => ({ ...prevState, [event.target.name]: event.target.value }));
	};

	const addTranslation = () => {
		const { key, value } = values;
		if (key && value) {
			setErrors({ key: false, value: false });
			setAddingNewTranslationKey(false);
		} else {
			setErrors({ key: !key, value: !value });
		}
	};

	return (
		<tbody>
			{selectedTranslations.translations
				.find((e) => e.sectionName.toLowerCase() === translationSection.toLowerCase())
				.translationKeys.map((translation) => (
					<tr key={translation.key} className="Translations__section">
						<td>{translation.key}</td>
						<td>{translation.value}</td>
						<td>{translation.description}</td>
					</tr>
				))}
			{addingNewTranslationKey ? (
				<Fragment>
					<tr>
						<td>
							<AddNewTranslationKeyInput
								type="text"
								name="key"
								value={values.key}
								onChange={onChangeHandle}
								error={errors.key}
							/>
						</td>
						<td>
							<AddNewTranslationKeyInput
								type="text"
								name="value"
								value={values.value}
								onChange={onChangeHandle}
								error={errors.value}
							/>
						</td>
						<td>
							<AddNewTranslationKeyInput
								type="text"
								name="description"
								value={values.description}
								onChange={onChangeHandle}
							/>
						</td>
					</tr>
					<tr>
						<td colSpan={3}>
							<AddTranslationKey onClick={addTranslation}>+</AddTranslationKey>
						</td>
					</tr>
					<tr>
						<td colSpan={3}>
							<AddTranslationKey onClick={() => setAddingNewTranslationKey(false)}>
								Cancel
							</AddTranslationKey>
						</td>
					</tr>
				</Fragment>
			) : (
				<tr>
					<td colSpan={3}>
						<AddTranslationKey onClick={() => setAddingNewTranslationKey(true)}>
							+
						</AddTranslationKey>
					</td>
				</tr>
			)}
		</tbody>
	);
};

TableBody.propTypes = {
	selectedTranslations: PropTypes.object,
	translationSection: PropTypes.string
};

export default TableBody;

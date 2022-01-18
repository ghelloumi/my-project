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

const TableBody = ({ selectedTranslations, translationSection, getTranslations }) => {
	const initValues = {
		translationKey: '',
		translationValue: '',
		translationDescription: ''
	};

	const [addingNewTranslationKey, setAddingNewTranslationKey] = useState(false);
	const [values, setValues] = useState(initValues);
	const [errors, setErrors] = useState({ translationKey: false, translationValue: false });

	const onChangeHandle = (event) => {
		setValues((prevState) => ({ ...prevState, [event.target.name]: event.target.value }));
	};

	const addTranslation = async () => {
		const { translationKey, translationValue } = values;
		if (translationKey && translationValue) {
			try {
				const params = {
					method: 'PUT',
					headers: { 'Content-Type': 'application/json' },
					mode: 'cors',
					cache: 'default',
					body: JSON.stringify({
						...values,
						translationSection,
						translationLocale: selectedTranslations.locale
					})
				};

				await fetch('/translations/add_translation_key', params);
				setErrors({ translationKey: false, translationValue: false });
				setAddingNewTranslationKey(false);
				setValues(initValues);
				getTranslations();
			} catch (e) {
				console.error(e);
			}
		} else {
			setErrors({ translationKey: !translationKey, translationValue: !translationValue });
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
								name="translationKey"
								value={values.translationKey}
								onChange={onChangeHandle}
								error={errors.translationKey}
							/>
						</td>
						<td>
							<AddNewTranslationKeyInput
								type="text"
								name="translationValue"
								value={values.translationValue}
								onChange={onChangeHandle}
								error={errors.translationValue}
							/>
						</td>
						<td>
							<AddNewTranslationKeyInput
								type="text"
								name="translationDescription"
								value={values.translationDescription}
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
	translationSection: PropTypes.string,
	getTranslations: PropTypes.func
};

export default TableBody;

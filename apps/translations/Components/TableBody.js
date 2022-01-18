import styled from 'styled-components';
import PropTypes from 'prop-types';
import { Fragment, memo, useState } from 'react';
import ModifiableCell from './ModifiableCell';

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

const KeyContainer = styled.div`
	position: relative;
`;

const RemoveButton = styled.button`
	position: absolute;
	left: 9px;
	height: 16px;
	width: 16px;
	display: flex;
	align-items: center;
	justify-content: center;
	background: #ff9c9c;
	border: 1px solid #ff6767;
	cursor: pointer;
	font-weight: bold;
	top: 1px;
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
					method: 'POST',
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

	const removeTranslation = async (key) => {
		try {
			const params = {
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				mode: 'cors',
				cache: 'default',
				body: JSON.stringify({
					translationKey: key,
					translationSection,
					translationLocale: selectedTranslations.locale
				})
			};

			await fetch('/translations/remove_translation_key', params);
			getTranslations();
		} catch (e) {
			console.error(e);
		}
	};

	const updateField = async (fieldToUpdate, newFieldValue, translationKey) => {
		try {
			const params = {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				mode: 'cors',
				cache: 'default',
				body: JSON.stringify({
					fieldToUpdate,
					newFieldValue,
					translationKey,
					translationSection,
					translationLocale: selectedTranslations.locale
				})
			};

			await fetch('/translations/update_translation_key', params);
			getTranslations();
		} catch (e) {
			console.error(e);
		}
	};

	return (
		<tbody>
			{selectedTranslations.translations
				.find((e) => e.sectionName.toLowerCase() === translationSection.toLowerCase())
				.translationKeys.map((translation) => (
					<tr key={translation.key} className="Translations__section">
						<td>
							<KeyContainer>
								<RemoveButton onClick={() => removeTranslation(translation.key)}>-</RemoveButton>
								<span>{translation.key}</span>
							</KeyContainer>
						</td>
						<ModifiableCell
							value={translation.value}
							fieldToUpdate="value"
							updateField={(value) => updateField('value', value, translation.key)}
						/>
						<ModifiableCell
							value={translation.description}
							fieldToUpdate="description"
							updateField={(newValue) => updateField('description', newValue, translation.key)}
						/>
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

export default memo(TableBody);

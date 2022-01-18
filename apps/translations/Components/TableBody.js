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
`;

const TableBody = ({ selectedTranslations, translationSection }) => {
	const [addingNewTranslationKey, setAddingNewTranslationKey] = useState(false);

	const addTranslation = () => {
		setAddingNewTranslationKey(false);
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
							<AddNewTranslationKeyInput type="text" />
						</td>
						<td>
							<AddNewTranslationKeyInput type="text" />
						</td>
						<td>
							<AddNewTranslationKeyInput type="text" />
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

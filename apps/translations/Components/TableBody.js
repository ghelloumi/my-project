import styled from 'styled-components';
import PropTypes from 'prop-types';
import { memo } from 'react';
import AddNewTranslationKey from './AddNewTranslationKey';
import ModifiableCell from './ModifiableCell';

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

const TableBody = ({
	translationName,
	section,
	selectedTranslationsSection,
	addNewTranslationKey,
	removeTranslationKey,
	updateTranslationKeyField
}) => (
	<tbody>
		{selectedTranslationsSection.translationKeys.map(({ key, value, description }) => (
			<tr key={key} className="Translations__section">
				<td>
					<KeyContainer>
						<RemoveButton onClick={() => removeTranslationKey(translationName, section, key)}>
							-
						</RemoveButton>
						<span>{key}</span>
					</KeyContainer>
				</td>
				<ModifiableCell
					name="value"
					currentValue={value}
					updateField={(newFieldValue) =>
						updateTranslationKeyField(translationName, section, key, newFieldValue, 'value')
					}
				/>
				<ModifiableCell
					name="description"
					currentValue={description}
					updateField={(newFieldValue) =>
						updateTranslationKeyField(translationName, section, key, newFieldValue, 'description')
					}
				/>
			</tr>
		))}
		<AddNewTranslationKey
			addTranslationKey={(values) => addNewTranslationKey(translationName, section, values)}
		/>
	</tbody>
);

TableBody.propTypes = {
	translationName: PropTypes.string.isRequired,
	section: PropTypes.string.isRequired,
	selectedTranslationsSection: PropTypes.object.isRequired,
	addNewTranslationKey: PropTypes.func.isRequired,
	removeTranslationKey: PropTypes.func.isRequired,
	updateTranslationKeyField: PropTypes.func.isRequired
};

export default memo(TableBody);

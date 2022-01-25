import PropTypes from 'prop-types';
import { useState } from 'react';

const AddNewTranslation = ({ addNewTranslation }) => {
	const [newLocaleName, setNewLocaleName] = useState('');
	const [newTranslationName, setNewTranslationName] = useState('');

	return (
		<div>
			<p>Add New Locale:</p>
			<input
				value={newLocaleName}
				onChange={(event) => setNewLocaleName(event.target.value)}
				placeholder="locale (ex: en)"
			/>
			<input
				value={newTranslationName}
				onChange={(event) => setNewTranslationName(event.target.value)}
				placeholder="translationNAme (ex: en_us)"
			/>
			<button onClick={() => addNewTranslation(newLocaleName, newTranslationName)}>
				Add new translation
			</button>
		</div>
	);
};

AddNewTranslation.propTypes = {
	addNewTranslation: PropTypes.func.isRequired
};

export default AddNewTranslation;

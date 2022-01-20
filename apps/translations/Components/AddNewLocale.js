import PropTypes from 'prop-types';
import { useState } from 'react';

const AddNewLocale = ({ addNewLocale }) => {
	const [newLocale, setNewLocale] = useState('');

	return (
		<div>
			<p>Add New Locale:</p>
			<input value={newLocale} onChange={(event) => setNewLocale(event.target.value)} />
			<button onClick={() => addNewLocale(newLocale)}>Add new locale</button>
		</div>
	);
};

AddNewLocale.propTypes = {
	addNewLocale: PropTypes.func.isRequired
};

export default AddNewLocale;

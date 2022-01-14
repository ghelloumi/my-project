import mongoose from 'mongoose';

const TranslationSchema = new mongoose.Schema({
	locale: {
		type: String,
		required: true
	},
	translations: [
		{
			key: {
				type: String,
				required: true
			},
			value: {
				type: String,
				required: true
			},
			description: {
				type: String,
				default: ''
			}
		}
	]
});

const Translation = mongoose.model('Translation', TranslationSchema);

export default Translation;

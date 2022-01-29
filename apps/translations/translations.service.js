const apiTranslationsBase = process.env.APP_ROUTES_TRANSLATIONS_APP;

export const addNewTranslationService = async (
	newLocaleFixture,
	newTranslationName,
	newLocaleName
) => {
	try {
		const params = {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			mode: 'cors',
			cache: 'default',
			body: JSON.stringify({
				...newLocaleFixture,
				translationName: newTranslationName,
				locale: newLocaleName
			})
		};

		const response = await fetch(`${apiTranslationsBase}add_translation`, params);
		return await response.json();
	} catch (e) {
		return e;
	}
};

export const getTranslationsService = async () => {
	try {
		const params = {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' },
			mode: 'cors',
			cache: 'default'
		};

		const response = await fetch(`${apiTranslationsBase}get_translations`, params);
		return await response.json();
	} catch (e) {
		return e;
	}
};

export const addNewTranslationKeyService = async (
	translationName,
	section,
	newTranslationKeyValues
) => {
	try {
		const params = {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			mode: 'cors',
			cache: 'default',
			body: JSON.stringify({
				...newTranslationKeyValues,
				section,
				translationName
			})
		};

		const res = await fetch(`${apiTranslationsBase}add_translation_key`, params);
		return await res.json();
	} catch (e) {
		return e;
	}
};

export const removeTranslationKeyService = async (translationName, section, key) => {
	try {
		const params = {
			method: 'DELETE',
			headers: { 'Content-Type': 'application/json' },
			mode: 'cors',
			cache: 'default',
			body: JSON.stringify({
				key,
				section,
				translationName
			})
		};

		const res = await fetch(`${apiTranslationsBase}remove_translation_key`, params);
		return await res.json();
	} catch (e) {
		return e;
	}
};

export const updateFieldService = async (translationName, section, key, value, fieldToUpdate) => {
	try {
		const params = {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			mode: 'cors',
			cache: 'default',
			body: JSON.stringify({
				translationName,
				section,
				key,
				value,
				fieldToUpdate
			})
		};

		const res = await fetch(`${apiTranslationsBase}update_translation_key`, params);
		return res.json();
	} catch (e) {
		return e;
	}
};

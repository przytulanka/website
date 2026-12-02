function encode(data) {
	return Object.keys(data)
		.map(key => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
		.join('&');
}

async function formHandler({ name, email, phone, msg, botField }) {
	if (typeof window === 'undefined') return false;

	if (!name.trim()) {
		throw new Error('Wpisz imię i nazwisko');
	}
	if (!email.trim()) {
		throw new Error('Wpisz adres e-mail');
	}
	if (!msg.trim()) {
		throw new Error('Wpisz wiadomość');
	}

	const response = await window.fetch(window.location.pathname || '/', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: encode({
			'form-name': 'contact',
			name,
			email,
			phone,
			msg,
			botField,
		}),
	});

	if (!response.ok) {
		throw new Error(
			'Niestety nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń.',
		);
	}

	return true;
}

export default formHandler;

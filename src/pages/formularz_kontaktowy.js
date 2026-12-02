import React from 'react';

import SEO from 'components/SEO';
import Form from 'views/Form';

const FormPage = () => (
	<>
		<SEO
			title="Formularz kontaktowy"
			description="Skontaktuj się z Niepublicznym Przedszkolem Przytulanka w Sulejówku przez formularz online."
			pathname="/formularz_kontaktowy/"
		/>
		<Form id="formularz" />
	</>
);

export default FormPage;

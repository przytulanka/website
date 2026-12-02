import React from 'react';

import SEO from 'components/SEO';
import Offer from 'views/Offer';

const OfferPage = () => (
	<>
		<SEO
			title="Oferta"
			description="Oferta edukacyjna i zajęcia specjalistyczne w Przedszkolu Przytulanka w Sulejówku — kameralne grupy, rytmika, angielski, logopeda i psycholog."
			pathname="/oferta/"
		/>
		<Offer id="offer" />
	</>
);

export default OfferPage;

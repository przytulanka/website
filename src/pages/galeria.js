import React from 'react';

import SEO from 'components/SEO';
import Gallery from 'views/Gallery';

const GalleryPage = () => (
	<>
		<SEO
			title="Galeria"
			description="Zdjęcia budynku, sal grup Kaczuszek, Misiów i Zajączków oraz placu zabaw Przedszkola Przytulanka w Sulejówku."
			pathname="/galeria/"
		/>
		<Gallery />
	</>
);

export default GalleryPage;

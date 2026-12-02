import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { ThemeProvider } from 'styled-components';
import { theme } from 'assets/styles/theme';
import GlobalStyle from 'assets/styles/global';

import Navbar from 'views/Navbar';
import Footer from 'views/Footer';

const SEASONS = [
	'winter',
	'winter',
	'spring',
	'spring',
	'spring',
	'summer',
	'summer',
	'summer',
	'fall',
	'fall',
	'fall',
	'winter',
];

const Layout = ({ children }) => {
	// Pora roku z gatsby-ssr.js pochodzi z chwili buildu - po hydratacji
	// aktualizujemy klase body do biezacego miesiaca.
	useEffect(() => {
		const currentSeason = SEASONS[new Date().getMonth()];
		const { classList } = document.body;
		if (!classList.contains(currentSeason)) {
			classList.remove('winter', 'spring', 'summer', 'fall');
			classList.add(currentSeason);
		}
	}, []);

	return (
		<ThemeProvider theme={theme}>
			<GlobalStyle />
			<Navbar />
			<main>{children}</main>
			<Footer />
		</ThemeProvider>
	);
};

Layout.propTypes = {
	children: PropTypes.node.isRequired,
};

export default Layout;

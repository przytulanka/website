import React from 'react';
import { Helmet } from 'react-helmet';
import PropTypes from 'prop-types';
import { useStaticQuery, graphql } from 'gatsby';

const SEO = ({ title, description, pathname, article }) => {
	const { site, ogImage } = useStaticQuery(graphql`
		{
			site {
				siteMetadata {
					defaultTitle: title
					defaultDescription: description
					siteUrl: url
				}
			}
			ogImage: file(name: { eq: "hero" }) {
				childImageSharp {
					resize(width: 1200, height: 630, cropFocus: CENTER, quality: 80) {
						src
					}
				}
			}
		}
	`);

	const { defaultTitle, defaultDescription, siteUrl } = site.siteMetadata;
	const normalizedPath = pathname || '/';
	const fullTitle = title ? `${title} | Przytulanka` : defaultTitle;
	const ogImageSrc = ogImage?.childImageSharp?.resize?.src || '';

	const seo = {
		title: fullTitle,
		description: description || defaultDescription,
		image: ogImageSrc ? `${siteUrl}${ogImageSrc}` : null,
		url: `${siteUrl}${normalizedPath}`,
		type: article ? 'article' : 'website',
		html: {
			lang: 'pl-PL',
		},
	};

	const isHome = normalizedPath === '/';
	const jsonLd = isHome
		? {
			'@context': 'https://schema.org',
			'@type': 'Preschool',
			name: 'Niepubliczne Przedszkole Klub Maluszka „Przytulanka”',
			url: siteUrl,
			image: seo.image,
			description: defaultDescription,
			telephone: ['+48506121072', '+48508347408'],
			email: 'przedszkole@przedszkoleprzytulanka.pl',
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'ul. Kolbego 10b',
				addressLocality: 'Sulejówek',
				postalCode: '05-070',
				addressCountry: 'PL',
			},
			geo: {
				'@type': 'GeoCoordinates',
				latitude: 52.240482531907524,
				longitude: 21.268575255830775,
			},
			openingHoursSpecification: {
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
				opens: '07:30',
				closes: '17:00',
			},
			sameAs: ['https://www.facebook.com/PrzedszkolePrzytulanka/'],
		}
		: null;

	return (
		<Helmet title={seo.title} htmlAttributes={seo.html}>
			<meta name="description" content={seo.description} />
			<link rel="canonical" href={seo.url} />
			{seo.image && <meta name="image" content={seo.image} />}
			<meta property="og:url" content={seo.url} />
			<meta property="og:type" content={seo.type} />
			<meta property="og:title" content={seo.title} />
			<meta property="og:description" content={seo.description} />
			{seo.image && <meta property="og:image" content={seo.image} />}
			<meta property="og:locale" content="pl_PL" />
			{jsonLd && (
				<script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
			)}
		</Helmet>
	);
};

export default SEO;

SEO.propTypes = {
	title: PropTypes.string,
	description: PropTypes.string,
	pathname: PropTypes.string,
	article: PropTypes.bool,
};

SEO.defaultProps = {
	title: null,
	description: null,
	pathname: null,
	article: false,
};

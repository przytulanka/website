import React from 'react';
import { Link } from 'gatsby';
import SEO from 'components/SEO';
import { SectionWrapper, SectionTitle, SectionText } from 'components/Share';

const NotFoundPage = () => (
	<SectionWrapper>
		<SEO title="404: Strony nie odnaleziono" pathname="/404/" />
		<SectionTitle as="h1" bg="violet">
			404: Strony nie odnaleziono
		</SectionTitle>
		<SectionText style={{ maxWidth: '600px', textAlign: 'center' }}>
			<p>Przepraszamy, podany adres nie istnieje lub został przeniesiony.</p>
			<p>
				<Link to="/">Wróć na stronę główną</Link>
			</p>
		</SectionText>
	</SectionWrapper>
);

export default NotFoundPage;

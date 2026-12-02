import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'gatsby';

import SEO from 'components/SEO';
import { SectionText } from 'components/Share';
import ModalClose from 'components/ModalClose';
import { PageWrapper, ModalReference, Signature } from './styles';

const ReferenceTemplate = ({ data, location }) => {
	const { title } = data.markdownRemark.frontmatter;
	const { slug } = data.markdownRemark.fields;
	const text = data.markdownRemark.html;
	const isModal = location?.state?.modal;

	const handleModalClose = () => {
		window.history.back();
	};

	const handleBackdropClick = e => {
		if (e.target === e.currentTarget) {
			handleModalClose();
		}
	};

	useEffect(() => {
		if (!isModal) return undefined;
		const handleKeyDown = e => {
			if (e.key === 'Escape') {
				handleModalClose();
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [isModal]);

	const content = (
		<>
			<SectionText dangerouslySetInnerHTML={{ __html: text }} />
			<Signature as={isModal ? 'h2' : 'h1'}>{title}</Signature>
		</>
	);

	if (isModal) {
		return (
			<>
				<SEO title={`Referencja — ${title}`} pathname={`${slug}/`} />
				<ModalReference
					role="dialog"
					aria-modal="true"
					aria-label={`Referencja — ${title}`}
					onClick={handleBackdropClick}
				>
					<div>
						<ModalClose color="green" onClick={handleModalClose} />
						{content}
					</div>
				</ModalReference>
			</>
		);
	}

	return (
		<>
			<SEO title={`Referencja — ${title}`} pathname={`${slug}/`} />
			<PageWrapper>{content}</PageWrapper>
		</>
	);
};

ReferenceTemplate.propTypes = {
	data: PropTypes.objectOf(PropTypes.shape()).isRequired,
	location: PropTypes.shape({
		state: PropTypes.shape({
			modal: PropTypes.bool,
		}),
	}).isRequired,
};

export default ReferenceTemplate;

export const query = graphql`
	query ReferenceTemplate($id: String!) {
		markdownRemark(id: { eq: $id }) {
			html
			fields {
				slug
			}
			frontmatter {
				title
			}
		}
	}
`;

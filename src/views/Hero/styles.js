import styled from 'styled-components';

export const Wrapper = styled.section`
	margin: 0 auto;
`;

export const VisuallyHiddenTitle = styled.h1`
	position: absolute;
	width: 1px;
	height: 1px;
	margin: -1px;
	padding: 0;
	overflow: hidden;
	white-space: nowrap;
	border: 0;
	clip: rect(0 0 0 0);
`;

export const Image = styled.div`
	min-height: 30vh;

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center center !important;
		transform-origin: center center !important;
	}
`;

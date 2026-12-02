import styled from 'styled-components';

export const Wrapper = styled.section`
	background: ${({ theme, bg }) => theme.background[`transparent${bg}`]};
`;

export const StyledText = styled.div`
	max-width: 900px;
	margin: 2em auto;
	text-align: center;

	a {
		color: inherit;
	}

	.call-button {
		display: inline-block;
		margin: 8px 6px;
		padding: 10px 16px;
		color: #4d7000;
		font-weight: 700;
		font-size: 16px;
		text-decoration: none;
		background-color: #f9fff3;
		border: 2px solid rgb(130, 185, 0);
		border-radius: 8px;
		transition: 0.2s ease-in-out;

		&:hover {
			color: #fff;
			background-color: rgb(130, 185, 0);
		}
	}

	.call-button--violet {
		color: ${({ theme }) => theme.color.violet};
		background-color: #fbf5fd;
		border-color: ${({ theme }) => theme.color.violet};

		&:hover {
			color: #fff;
			background-color: ${({ theme }) => theme.color.violet};
		}
	}
`;

export const MapWrapper = styled.div`
	position: relative;
	height: 400px;
	max-height: 40vh;
`;

export const StyledMap = styled.div`
	z-index: 1;
	width: 100%;
	height: 100%;
`;

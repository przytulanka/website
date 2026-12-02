import styled from 'styled-components';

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

export const VideoWrapper = styled.div`
	max-width: 1000px;
	min-height: 197px;
	margin: 0 auto;
	outline: none;

	${({ theme }) => theme.mq.mobileMid} {
		min-height: 323px;
	}
	${({ theme }) => theme.mq.tablet} {
		min-height: 363px;
	}
	${({ theme }) => theme.mq.tabletMid} {
		min-height: 479px;
	}
	${({ theme }) => theme.mq.tabletBig} {
		min-height: 560px;
	}

	iframe {
		min-height: 197px;

		${({ theme }) => theme.mq.mobileMid} {
			min-height: 323px;
		}
		${({ theme }) => theme.mq.tablet} {
			min-height: 363px;
		}
		${({ theme }) => theme.mq.tabletMid} {
			min-height: 479px;
		}
		${({ theme }) => theme.mq.tabletBig} {
			min-height: 560px;
		}
	}
`;

export default VideoWrapper;

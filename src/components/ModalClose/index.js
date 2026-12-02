import React from 'react';
import PropTypes from 'prop-types';

import { Wrapper, Cross } from './styles';

const ModalClose = ({ color, onClick }) => (
	<Wrapper type="button" aria-label="Zamknij" onClick={onClick}>
		<Cross bg={color} aria-hidden="true" />
	</Wrapper>
);

ModalClose.propTypes = {
	color: PropTypes.string.isRequired,
	onClick: PropTypes.func.isRequired,
};

export default ModalClose;

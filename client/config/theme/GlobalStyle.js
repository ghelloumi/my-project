import { createGlobalStyle } from 'styled-components';

import './Roboto.scss';

const GlobalStyle = createGlobalStyle`
	body {
		font-family: 'Roboto', serif;
		margin: 0;
		padding: 0;
	}
`;

export default GlobalStyle;

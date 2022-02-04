import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
	body {
		font-family: 'Roboto', serif;
		margin: 0;
		padding: 0;
		height: 100vh;
		width: 100vw;

		#root {
			height: 100%;
			width: 100%;
		}

		p {
			margin: 0;
		}
	}
`;

export default GlobalStyle;

const projectName = process.env.APP_NAME || 'my-app';

export default (markup) => `<!doctype html>
      <html lang="en">
      <head>
      <meta charset="utf-8">
      <title>${projectName}</title>
			<link
				href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700&display=swap"
				rel="stylesheet"
			>
      </head>
      <body>
      <div id="root">${markup}</div>
      <noscript>
      You need to enable JavaScript to run this app.
      </noscript>
      <script type="text/javascript" src="../../dist/client_app.bundle.js">
      </script>
      </body>
  </html>`;

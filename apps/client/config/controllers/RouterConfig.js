import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import routes from '../../UI/Pages';
import Test from '../../UI/Pages/Test';

const RouterConfig = () => (
	// const routeMap = {};
	//
	// // console.log(routes);
	// routes.forEach((route) => {
	// 	routeMap[route] = lazy(() => import(`../../UI/Pages/${route}`));
	// });

	// function withSuspense(WrappedComponent) {
	// 	return (props) => (
	// 		<Suspense fallback={<div>Loading...</div>}>
	// 			<WrappedComponent {...props} />
	// 		</Suspense>
	// 	);
	// }

	// const Router = () => <BrowserRouter />;
	<BrowserRouter>
		<Routes>
			<Route path="/" element={<Test />} />
			<Route path="/home" element={<div>Home</div>} />
			<Route path="/about" element={<div>About</div>} />
		</Routes>
	</BrowserRouter>
);
RouterConfig.propTypes = {};

export default RouterConfig;

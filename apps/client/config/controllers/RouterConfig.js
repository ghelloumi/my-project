import { BrowserRouter, Route, Routes } from 'react-router-dom';
import routes from '../../routes';
import NotFound from '../../UI/Pages/NotFound';

const RouterConfig = () => (
	<BrowserRouter>
		<Routes>
			{routes.map((route) => {
				const { path, component: C } = route;

				return <Route key={path} path={path} element={<C />} />;
			})}
			<Route path="*" element={<NotFound />} />
		</Routes>
	</BrowserRouter>
);
RouterConfig.propTypes = {};

export default RouterConfig;

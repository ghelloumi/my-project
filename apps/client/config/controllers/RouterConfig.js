import { BrowserRouter, Route, Routes } from 'react-router-dom';
import routes from '../../routes';
import NotFound from '../../UI/Pages/NotFound';
import MenuBar from '../../UI/Layout/MenuBar';
import RoutesContainer from '../../UI/Layout/RoutesContainer';
import GlobalContainer from '../../UI/Layout/GlobalContainer';

const RouterConfig = () => (
	<GlobalContainer>
		<BrowserRouter>
			<MenuBar />
			<RoutesContainer>
				<Routes>
					{routes.map((route) => {
						const { path, component: C } = route;

						return <Route key={path} path={path} element={<C />} />;
					})}
					<Route path="*" element={<NotFound />} />
				</Routes>
			</RoutesContainer>
		</BrowserRouter>
	</GlobalContainer>
);

RouterConfig.propTypes = {};

export default RouterConfig;

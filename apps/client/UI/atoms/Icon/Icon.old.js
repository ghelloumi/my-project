import PropTypes from 'prop-types';

export const keys = Object.keys(svgPaths);

const svgCmp = (path, onClick, css) => (
	<svg
		className={css}
		focusable="false"
		viewBox="0 0 24 24"
		aria-hidden="true"
		role="presentation"
		onClick={onClick || null}>
		<path d={path} />
	</svg>
);

const IconOld = (args) => {
	const { id, name, size, theme, tooltip, disabled, onClick, className } = args;
	const path = svgPaths[name] || null;

	if (!path) {
		console.error(`Invalid icon name "${name}".`);
	}
	if (theme === 'none') {
		return svgCmp(path, onClick, className);
	}
	const props = {
		className: `crud-icon ${size} ${args.className} ${theme}${disabled ? ' disabled' : ''}`,
		'data-id': id || name
	};
	if (id) {
		props.id = id;
	}
	if (onClick && !disabled) {
		props.tabIndex = 0;
		props.onClick = onClick;
		props.onKeyUp = (evt) => {
			if (evt.keyCode === 13) {
				onClick(evt);
			}
		};
	}

	return (
		<i {...props}>
			{svgCmp(path)}
			{tooltip ? <div>{tooltip}</div> : null}
		</i>
	);
};

IconOld.propTypes = {
	name: PropTypes.oneOf([
		'account',
		'add',
		'add2',
		'alert',
		'apps',
		'bars',
		'browse',
		'calendar',
		'cards',
		'check',
		'chevron-down',
		'chevron-up',
		'close',
		'collapse',
		'comment',
		'comments',
		'compare',
		'copy',
		'clone',
		'dashboard',
		'delete',
		'dots',
		'dots-v',
		'down',
		'download',
		'drag',
		'edit',
		'error',
		'expand',
		'export',
		'favorite',
		'filter',
		'help',
		'hide',
		'import',
		'info',
		'json',
		'list',
		'list-bulleted',
		'lock',
		'clock-open',
		'map-marker',
		'paperclip',
		'pie',
		'print',
		'remove',
		'save',
		'search',
		'settings',
		'show',
		'sort',
		'stats',
		'treemap',
		'undo',
		'up',
		'upload'
	]).isRequired,
	size: PropTypes.oneOf(['tiny', 'small', 'medium', 'large', 'big', 'huge', 'none']),
	theme: PropTypes.oneOf(['light', 'dark', 'none']),
	tooltip: PropTypes.string,
	disabled: PropTypes.bool,
	onClick: PropTypes.func
};

IconOld.defaultProps = {
	size: 'medium',
	theme: 'light',
	disabled: false
};

export default IconOld;

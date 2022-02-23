export const square = (w, h = w) => `
  width: ${w};
  height: ${h};
`;

export const hover = (intensity = '85%') => `
	filter: brightness(${intensity});
`;

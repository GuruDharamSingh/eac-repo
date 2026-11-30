var R = window.React;
function jsx(type, props, key) {
  var p = {};
  for (var k in props) p[k] = props[k];
  if (key !== undefined) p.key = key;
  return R.createElement(type, p);
}
module.exports = { jsx: jsx, jsxs: jsx, jsxDEV: jsx, Fragment: R.Fragment };

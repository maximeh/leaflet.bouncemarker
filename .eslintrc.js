module.exports = {
  'env': {
    'browser': true,
    'es2021': true,
  },
  'extends': 'google',
  'overrides': [
  ],
  'parserOptions': {
    'ecmaVersion': 'latest',
    'sourceType': 'module',
  },
  'rules': {
    // The keyframes in the CSS template literal read best one per line.
    'max-len': ['error', {
      'code': 80,
      'tabWidth': 2,
      'ignoreUrls': true,
      'ignoreTemplateLiterals': true,
    }],
  },
};

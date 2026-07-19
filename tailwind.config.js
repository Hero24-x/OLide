module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#1e1e1e',
        'dark-secondary': '#2d2d30',
        'dark-tertiary': '#3e3e42',
        primary: '#007acc',
        'primary-dark': '#005a9e',
        accent: '#00d4ff',
        success: '#4ec9b0',
        warning: '#ffa630',
        error: '#f48771',
      },
      fontFamily: {
        code: ['"Fira Code"', 'monospace'],
        sans: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

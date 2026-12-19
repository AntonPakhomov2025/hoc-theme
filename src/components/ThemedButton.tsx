import React, { forwardRef } from 'react';
import { ThemeType } from '../types';
import withTheme from '../hoc/withTheme';

type ThemedButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  theme: ThemeType;
  children: React.ReactNode;
};

const THEMES: Record<ThemeType, React.CSSProperties> = {
  light: {
    backgroundColor: '#f0f2f5',
    color: '#333333',
    border: '1px solid #cccccc',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  dark: {
    backgroundColor: '#282c34',
    color: '#eeeeee',
    border: '1px solid #555555',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
};

function ThemedButton(
  { theme, children, ...rest }: ThemedButtonProps,
  ref: React.Ref<HTMLButtonElement>
) {
  return (
    <button ref={ref} style={THEMES[theme]} {...rest}>
      {children}
    </button>
  );
}

export default withTheme(forwardRef(ThemedButton));

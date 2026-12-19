import React, { forwardRef, ComponentType } from 'react';
import { ThemeType } from '../types';

type WithThemeProps = { theme: ThemeType };

function getDisplayName<P>(WrappedComponent: ComponentType<P>): string {
  return WrappedComponent.displayName || WrappedComponent.name || 'Component';
}

export default function withTheme<P extends WithThemeProps>(
  WrappedComponent: ComponentType<P>
) {
  const WithTheme = forwardRef<unknown, P>((props, ref) => {
    return <WrappedComponent {...props} ref={ref} />;
  });

  WithTheme.displayName = `WithTheme(${getDisplayName(WrappedComponent)})`;

  return WithTheme;
}

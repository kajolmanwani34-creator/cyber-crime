import type * as React from 'react';

/**
 * Lets a sub-component render as a different element via `as`, keeping the
 * props of whatever it renders as. Used by every `*.Icon` sub-component.
 */
type AsProp<T extends React.ElementType> = { as?: T };

type PropsToOmit<T extends React.ElementType, P> = keyof (AsProp<T> & P);

export type PolymorphicComponentProps<
  T extends React.ElementType,
  Props = Record<never, never>,
> = React.PropsWithChildren<Props & AsProp<T>> &
  Omit<React.ComponentPropsWithoutRef<T>, PropsToOmit<T, Props>>;

export type PolymorphicRef<T extends React.ElementType> =
  React.ComponentPropsWithRef<T>['ref'];

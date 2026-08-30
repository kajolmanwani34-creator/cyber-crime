import * as React from 'react';

/**
 * Pushes a compound component's `variant` / `mode` / `size` down to its named
 * sub-components, however deeply they are nested, without a context provider.
 * A sub-component opts in by setting a static `displayName` that appears in
 * `targets`.
 *
 * `asChild` needs care: Radix's `Slot` accepts exactly one element child, and
 * `React.Children.map` would hand it an array. In that case we clone into the
 * single child's own children instead, so an icon nested inside a wrapped
 * `<Link>` still inherits its parent's variants and `Slot` still sees one child.
 */
export function recursiveCloneChildren(
  children: React.ReactNode,
  sharedProps: Record<string, unknown>,
  targets: string[],
  uniqueId: string,
  asChild?: boolean,
): React.ReactNode {
  if (asChild) {
    const only = singleElement(children);
    // Not a lone element — hand it back untouched and let Slot report it.
    if (!only) return children;
    const inner = (only.props as { children?: React.ReactNode }).children;
    return React.cloneElement(
      only,
      undefined,
      recursiveCloneChildren(inner, sharedProps, targets, uniqueId, false),
    );
  }

  const shouldForward = (child: React.ReactElement) => {
    const name = (child.type as { displayName?: string })?.displayName;
    return !!name && targets.includes(name);
  };

  return React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;

    const props = child.props as { children?: React.ReactNode };
    const nested = recursiveCloneChildren(
      props.children,
      sharedProps,
      targets,
      uniqueId,
      false,
    );

    // Inherit only what the sub-component did not set for itself: an explicit
    // prop at the call site must beat the value cascading from the root.
    const forwarded = shouldForward(child) ? onlyUnset(child.props, sharedProps) : {};

    return React.cloneElement(
      child,
      { ...forwarded, key: `${uniqueId}-${String(child.key)}` } as never,
      nested,
    );
  });
}

/** The shared props the child has not already set explicitly. */
function onlyUnset(
  childProps: unknown,
  sharedProps: Record<string, unknown>,
): Record<string, unknown> {
  const own = (childProps ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(sharedProps)) {
    if (own[key] === undefined) out[key] = sharedProps[key];
  }
  return out;
}

/** The lone element child, ignoring whitespace and nullish siblings. */
function singleElement(children: React.ReactNode): React.ReactElement | null {
  const elements = React.Children.toArray(children).filter(React.isValidElement);
  return elements.length === 1 ? elements[0] : null;
}

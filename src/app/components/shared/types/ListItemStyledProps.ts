import type { OverrideProps } from '@mui/material/OverridableComponent';
import type { ListItemButtonTypeMap } from '@mui/material/ListItemButton';
import type React from 'react';

type ListItemButtonBaseProps = OverrideProps<ListItemButtonTypeMap<Record<string, unknown>, 'div'>, 'div'>;

export type ListItemStyledProps = ListItemButtonBaseProps & {
    href?: string;
    rel?: string;
    target?: string;
    component?: React.ElementType;
};
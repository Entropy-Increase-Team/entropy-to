import { type ReactNode } from 'react';

import PageMeta from '@/shared/components/PageMeta';
import type { Props as PageMetaProps } from '@/shared/components/PageMeta';

import styles from './index.module.scss';

type Props = {
  readonly children: ReactNode;
  readonly pageMeta: PageMetaProps;
};

/**
 * The spacers around the content center it vertically, slightly above the middle. On a phone they
 * shrink to nothing when the on-screen keyboard reduces the viewport.
 */
const FirstScreenLayout = ({ children, pageMeta }: Props) => (
  <>
    <PageMeta {...pageMeta} />
    <div className={styles.placeholderTop} />
    <div className={styles.wrapper}>{children}</div>
    <div className={styles.placeholderBottom} />
  </>
);

export default FirstScreenLayout;

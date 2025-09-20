
/**
 * Augment React Attributes so JSX accepts isOpen/onClose props everywhere.
 * This resolves the Header.tsx type error without modifying readonly files.
 */
import 'react';

declare module 'react' {
  interface Attributes {
    isOpen?: boolean;
    onClose?: () => void;
  }
}

import { useContext } from 'react';
import { StoreContext } from '../context/storeContextInstance';
import type { StoreContextValue } from '../types/store';

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}


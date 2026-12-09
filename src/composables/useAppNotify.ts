import { useQuasar } from 'quasar';

export function useAppNotify() {
  const $q = useQuasar();

  function success(message: string) {
    $q.notify({ type: 'positive', message, position: 'top', icon: 'check_circle' });
  }

  function error(message: string) {
    $q.notify({ type: 'negative', message, position: 'top', icon: 'error' });
  }

  return { success, error };
}

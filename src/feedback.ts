import { toast, type ToastVariant } from 'panelui-native/components/toast';

let lastToastId: string | undefined;

export function showActionToast(
  label: string,
  description?: string,
  variant: ToastVariant = 'success',
) {
  if (lastToastId) toast.hide(lastToastId);
  lastToastId = toast.show({
    variant,
    label,
    description,
    placement: 'bottom',
    duration: 1800,
    closable: false,
  });
}

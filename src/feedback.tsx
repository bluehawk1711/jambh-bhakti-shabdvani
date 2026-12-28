import { Toast, toast, type ToastVariant } from 'panelui-native/components/toast';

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
    component: ({ hide }) => (
      <Toast
        variant={variant}
        onHide={hide}
        className="w-[88%] max-w-[320px] self-center gap-2 rounded-xl px-3 py-2"
      >
        <Toast.Indicator />
        <Toast.Content>
          <Toast.Title className="text-xs leading-4">{label}</Toast.Title>
          {description ? <Toast.Description className="text-xs leading-4">{description}</Toast.Description> : null}
        </Toast.Content>
      </Toast>
    ),
  });
}

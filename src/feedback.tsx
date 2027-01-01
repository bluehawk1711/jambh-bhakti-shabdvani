import { Toast, toast, type ToastVariant } from 'panelui-native/components/toast';
import { translate } from './i18n';
import { useAppStore } from './store';

let lastToastId: string | undefined;

export function showActionToast(
  label: string,
  description?: string,
  variant: ToastVariant = 'success',
) {
  const language = useAppStore.getState().language;
  const translatedLabel = translate(label, language);
  const translatedDescription = description ? translate(description, language) : undefined;
  if (lastToastId) toast.hide(lastToastId);
  lastToastId = toast.show({
    variant,
    label: translatedLabel,
    description: translatedDescription,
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
          <Toast.Title className="text-xs leading-4">{translatedLabel}</Toast.Title>
          {translatedDescription ? <Toast.Description className="text-xs leading-4">{translatedDescription}</Toast.Description> : null}
        </Toast.Content>
      </Toast>
    ),
  });
}

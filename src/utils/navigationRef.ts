// utils/navigationRef.ts
import {
  CommonActions,
  createNavigationContainerRef,
  ParamListBase,
} from '@react-navigation/native';

export const navigationRef =
  createNavigationContainerRef<ParamListBase>();

export function navigate(
  name: string,
  params?: object,
): void {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name as any, params as any);
  }
}

interface ResetScreen {
  name: string;
  params?: object;
}

export function resetAndNavigate(
  screens: ResetScreen[] = [],
  callback?: () => void,
): void {
  callback?.();

  if (!navigationRef.isReady()) return;

  navigationRef.dispatch(
    CommonActions.reset({
      index: screens.length - 1,
      routes: screens.map(screen => ({
        name: screen.name,
        params: screen.params ?? {},
      })),
    }),
  );
}

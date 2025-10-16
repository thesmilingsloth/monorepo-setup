import { ThemeProvider } from "./providers/theme";

type DesignSystemProviderProps = React.PropsWithChildren<{
  theme?: React.ComponentProps<typeof ThemeProvider>;
}>;

export function DesignSystemProvider({
  children,
  theme,
}: DesignSystemProviderProps): React.ReactNode {
  return <ThemeProvider {...theme}>{children}</ThemeProvider>;
}

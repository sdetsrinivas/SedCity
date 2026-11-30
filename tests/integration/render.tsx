import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { Providers } from "@/components/layout/Providers";
import type { Lang } from "@/i18n";

export function renderWithProviders(ui: ReactElement, lang: Lang = "en") {
  return render(<Providers lang={lang}>{ui}</Providers>);
}

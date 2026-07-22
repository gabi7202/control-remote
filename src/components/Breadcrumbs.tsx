import { useTranslations } from '../i18n/utils';
export interface BreadcrumbItem {
  name: string;
  url: string;
}
export default function Breadcrumbs({ items = [], lang = 'es', currentUrl }: { items?: BreadcrumbItem[], lang?: 'es' | 'en', currentUrl?: string }) {
  return null;
}

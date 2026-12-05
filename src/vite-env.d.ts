/// <reference types="vite/client" />

declare const __ASCELYN_MAPS_KEY__: string;
declare const __ASCELYN_APPS_SCRIPT_URL__: string;

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_API_KEY?: string;
  readonly VITE_GOOGLE_APPS_SCRIPT_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

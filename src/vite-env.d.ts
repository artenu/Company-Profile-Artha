/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_USE_MOCK_API?: string;
  readonly VITE_CMS_URL?: string;
  readonly VITE_CAREERS_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

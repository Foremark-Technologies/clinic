// Send staff to the workspace directly. Only that origin handles credentials and session cookies.
const localHosts = ['localhost', '127.0.0.1', '[::1]'];
export const managementOrigin =
  (import.meta.env.VITE_MANAGEMENT_ORIGIN as string | undefined)?.replace(/\/+$/, '') ||
  (typeof window !== 'undefined' && localHosts.includes(window.location.hostname)
    ? 'http://127.0.0.1:5173'
    : 'https://clinic-management-8sc.pages.dev');

export const staffLogin = `${managementOrigin}/login`;

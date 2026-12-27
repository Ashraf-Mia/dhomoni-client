export function hardRedirect(url: string): Promise<never> {
  window.location.assign(url);

  return new Promise<never>(() => {});
}

const REPO = "aidanandrews22/aidanandrews22.github.io";

/** Fetches a file from the content repo, using jsDelivr when GitHub is down. */
export async function fetchContent(path: string): Promise<Response> {
  const response = await fetch(
    `https://raw.githubusercontent.com/${REPO}/main/${path}`,
  ).catch(() => null);
  return response?.ok
    ? response
    : fetch(`https://cdn.jsdelivr.net/gh/${REPO}@main/${path}`);
}

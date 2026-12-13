export function getDistinctSubRole(
  role: string,
  subRole?: string,
): string | undefined {
  const value = subRole?.trim();
  if (!value || value.toLocaleLowerCase() === "member") return undefined;

  const normalize = (text: string) =>
    text
      .replace(/[–—]/g, "-")
      .replace(/\s+/g, " ")
      .trim()
      .toLocaleLowerCase();

  return normalize(value) === normalize(role) ? undefined : value;
}

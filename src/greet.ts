export function greet(name: string): string {
  const normalizedName = name.trim();
  return `Hi, ${normalizedName || "friend"}!`;
}

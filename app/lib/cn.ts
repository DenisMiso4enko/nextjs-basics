type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | Record<string, boolean>
  | ClassValue[];

function toClassList(value: ClassValue, out: string[]) {
  if (!value) return;

  if (typeof value === "string" || typeof value === "number") {
    out.push(String(value));
    return;
  }

  if (Array.isArray(value)) {
    for (const v of value) toClassList(v, out);
    return;
  }

  for (const [key, enabled] of Object.entries(value)) {
    if (enabled) out.push(key);
  }
}

export function cn(...values: ClassValue[]) {
  const classes: string[] = [];
  for (const v of values) toClassList(v, classes);
  return classes.join(" ");
}


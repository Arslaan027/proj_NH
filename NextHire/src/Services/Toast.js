// use-toast.js
export function toast({ title, description, variant }) {
  // Could trigger a global state or a toast component
  console.log(`[${variant || "default"}] ${title}: ${description}`);
}

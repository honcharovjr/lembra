// The UI accent follows the artwork in view (DESIGN: "Adaptive night").
export function setAccent(color: string): void {
  document.documentElement.style.setProperty('--acc', color)
}

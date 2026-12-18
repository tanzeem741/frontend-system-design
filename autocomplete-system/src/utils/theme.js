/**
 * APPROACH A: theme object. Consumers pass { textColor: 'red' }; we translate
 * it into CSS custom properties. Only whitelisted keys are accepted, so a theme
 * can never inject arbitrary CSS.
 */
const THEME_TOKENS = {
  textSize: '--ac-text-size',
  textColor: '--ac-text',
  mutedColor: '--ac-muted',
  backgroundColor: '--ac-surface',
  borderColor: '--ac-border',
  accentColor: '--ac-accent',
  activeBackground: '--ac-hover',
  borderRadius: '--ac-radius',
  fontFamily: '--ac-font',
};

export function themeToStyle(theme) {
  const style = {};
  if (!theme) return style;
  for (const [key, value] of Object.entries(theme)) {
    if (THEME_TOKENS[key] && value != null) style[THEME_TOKENS[key]] = String(value);
  }
  return style;
}
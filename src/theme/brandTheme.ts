import { createTheme, alpha } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const MONTSERRAT = '"Montserrat", sans-serif';
const OPEN_SANS = '"Open Sans", sans-serif';

/**
 * EDGE typography scale — single source of truth.
 * Montserrat for headings/display; Open Sans for body text.
 */
export const edgeTypography = {
  'display-lg': {
    fontFamily: MONTSERRAT,
    fontSize: 96,
    fontWeight: 700,
    lineHeight: 1.167,
    letterSpacing: -1.44,
  },
  'heading-xl': {
    fontFamily: MONTSERRAT,
    fontSize: 60,
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: -0.9,
  },
  'heading-lg': {
    fontFamily: MONTSERRAT,
    fontSize: 48,
    fontWeight: 600,
    lineHeight: 1.167,
    letterSpacing: -0.6,
  },
  'heading-md': {
    fontFamily: MONTSERRAT,
    fontSize: 34,
    fontWeight: 600,
    lineHeight: 1.235,
    letterSpacing: -0.34,
  },
  'heading-sm': {
    fontFamily: MONTSERRAT,
    fontSize: 24,
    fontWeight: 600,
    lineHeight: 1.33,
    letterSpacing: -0.12,
  },
  'heading-xs': {
    fontFamily: MONTSERRAT,
    fontSize: 20,
    fontWeight: 600,
    lineHeight: 1.6,
    letterSpacing: -0.05,
  },
  'body-xl': {
    fontFamily: OPEN_SANS,
    fontSize: 20,
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  'body-lg': {
    fontFamily: OPEN_SANS,
    fontSize: 18,
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  'body-md': {
    fontFamily: OPEN_SANS,
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  'body-md-bold': {
    fontFamily: OPEN_SANS,
    fontSize: 16,
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  'body-sm': {
    fontFamily: OPEN_SANS,
    fontSize: 14,
    fontWeight: 400,
    lineHeight: 1.43,
    letterSpacing: 0.06,
  },
  'body-sm-bold': {
    fontFamily: OPEN_SANS,
    fontSize: 14,
    fontWeight: 600,
    lineHeight: 1.43,
    letterSpacing: 0.06,
  },
  'body-xs': {
    fontFamily: OPEN_SANS,
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: 0.06,
  },
  'body-xs-regular': {
    fontFamily: OPEN_SANS,
    fontSize: 12,
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: 0.06,
  },
  'body-xs-italic': {
    fontFamily: OPEN_SANS,
    fontSize: 12,
    fontWeight: 600,
    fontStyle: 'italic',
    lineHeight: 1.5,
    letterSpacing: 0.06,
  },
  // Figma `typography/caption` — a distinct style from body-xs (pre-2026-08-11 code
  // conflated the two: body-xs held caption's values under the wrong name).
  'caption': {
    fontFamily: OPEN_SANS,
    fontSize: 12,
    fontWeight: 400,
    lineHeight: 1.66,
    letterSpacing: 0.48,
  },
  'overline': {
    fontFamily: OPEN_SANS,
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 2.66,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  /** Figma `typography/overline-xs`: overline at 8px (StatusTag Small). */
  'overline-xs': {
    fontFamily: OPEN_SANS,
    fontSize: 8,
    fontWeight: 600,
    lineHeight: 2.66,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
} as const satisfies Record<string, CSSProperties>;

/** Figma `button/label-*` — semi-bold uppercase labels derived from the body scale. */
const buttonLabelSm: CSSProperties = {
  ...edgeTypography['body-xs'],
  fontWeight: 600,
  // Pinned independently of body-xs's own line-height (1.5 as of the 2026-08-11 Figma
  // correction, previously 1.66) so this already-shipped button size doesn't silently
  // re-render as a side effect of the typography audit.
  lineHeight: 1.66,
  letterSpacing: 0.6,
  textTransform: 'uppercase',
};
const buttonLabelMd: CSSProperties = {
  ...edgeTypography['body-sm'],
  fontWeight: 600,
  letterSpacing: 0.7,
  textTransform: 'uppercase',
};
const buttonLabelLg: CSSProperties = {
  ...edgeTypography['body-md'],
  fontWeight: 600,
  letterSpacing: 0.8,
  textTransform: 'uppercase',
};

declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    filters: true;
  }
}

declare module '@mui/material/Accordion' {
  interface AccordionPropsVariantOverrides {
    filters: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    subtle: true;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsSizeOverrides {
    icon: true;
  }
}

declare module '@mui/material/styles' {
  interface PaletteColor {
    active: string;
    subtle: string;
    selectedText: string;
  }
  interface SimplePaletteColorOptions {
    active?: string;
    subtle?: string;
    selectedText?: string;
  }

  interface TypeAction {
    disabledBackground: string;
  }

  interface TypeText {
    brand: string;
    brandDark: string;
  }

  interface Palette {
    surface: {
      default: string;
      paper: string;
      disabled: string;
      subtle: string;
    };
  }
  interface PaletteOptions {
    surface?: {
      default?: string;
      paper?: string;
      disabled?: string;
      subtle?: string;
    };
  }

  interface TypographyVariants {
    'display-lg': CSSProperties;
    'heading-xl': CSSProperties;
    'heading-lg': CSSProperties;
    'heading-md': CSSProperties;
    'heading-sm': CSSProperties;
    'heading-xs': CSSProperties;
    'body-xl': CSSProperties;
    'body-lg': CSSProperties;
    'body-md': CSSProperties;
    'body-sm': CSSProperties;
    'body-xs': CSSProperties;
    'body-md-bold': CSSProperties;
    'body-sm-bold': CSSProperties;
    'body-xs-regular': CSSProperties;
    'body-xs-italic': CSSProperties;
    'overline-xs': CSSProperties;
  }

  interface TypographyVariantsOptions {
    'display-lg'?: CSSProperties;
    'heading-xl'?: CSSProperties;
    'heading-lg'?: CSSProperties;
    'heading-md'?: CSSProperties;
    'heading-sm'?: CSSProperties;
    'heading-xs'?: CSSProperties;
    'body-xl'?: CSSProperties;
    'body-lg'?: CSSProperties;
    'body-md'?: CSSProperties;
    'body-sm'?: CSSProperties;
    'body-xs'?: CSSProperties;
    'body-md-bold'?: CSSProperties;
    'body-sm-bold'?: CSSProperties;
    'body-xs-regular'?: CSSProperties;
    'body-xs-italic'?: CSSProperties;
    'overline-xs'?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    'display-lg': true;
    'heading-xl': true;
    'heading-lg': true;
    'heading-md': true;
    'heading-sm': true;
    'heading-xs': true;
    'body-xl': true;
    'body-lg': true;
    'body-md': true;
    'body-sm': true;
    'body-xs': true;
    'body-md-bold': true;
    'body-sm-bold': true;
    'body-xs-regular': true;
    'body-xs-italic': true;
    'overline-xs': true;
  }
}

// EDGE-owned copies of the generic Material tonal scales, sourced directly
// from Figma's `Colors` variable collection (not from @mui/material/colors)
// so a future MUI version bump can't silently move these values. One real,
// intentional divergence from MUI's own published palette, confirmed live
// in Figma: `blue[700]` (#0057b2) is a deliberately overridden custom
// info-blue, not canonical MUI blue/700 (#1976d2) — matches `info.main`
// below, which independently uses this same value. (`orange[900]` used to
// duplicate `orange[800]` instead of MUI's own #e65100 — corrected in
// Figma's `Colors/orange/900` and here on 2026-08-13, since nothing
// depended on the duplicate other than Figma's own `warning/dark`, which
// re-resolves naturally now that the primitive is fixed.)
const red = {
  50: '#feebee', 100: '#fecdd2', 200: '#ef9a9a', 300: '#e57373', 400: '#ef5350',
  500: '#f44336', 600: '#e53935', 700: '#d32f2f', 800: '#c62828', 900: '#b71c1c',
};
const blue = {
  50: '#e3f2fd', 100: '#bbdefb', 200: '#90caf9', 300: '#64b5f6', 400: '#42a5f5',
  500: '#2196f3', 600: '#1e88e5', 700: '#0057b2', 800: '#1565c0', 900: '#0d47a1',
};
const amber = {
  50: '#fff8e1', 100: '#ffecb3', 200: '#ffe082', 300: '#ffd54f', 400: '#ffca28',
  500: '#ffc107', 600: '#ffb300', 700: '#ffa000', 800: '#ff8f00', 900: '#ff6f00',
};
const green = {
  50: '#e8f5e9', 100: '#c8e6c9', 200: '#a5d6a7', 300: '#81c784', 400: '#66bb6a',
  500: '#4caf50', 600: '#43a047', 700: '#388e3c', 800: '#2e7d32', 900: '#1b5e20',
};
const grey = {
  50: '#fafafa', 100: '#f5f5f5', 200: '#eeeeee', 300: '#e0e0e0', 400: '#bdbdbd',
  500: '#9e9e9e', 600: '#757575', 700: '#616161', 800: '#424242', 900: '#212121',
};
const blueGrey = {
  50: '#eceff1', 100: '#cfd8dc', 200: '#b0bec5', 300: '#90a4ae', 400: '#78909c',
  500: '#607d8b', 600: '#546e7a', 700: '#455a64', 800: '#37474f', 900: '#263238',
};
const orange = {
  50: '#fff3e0', 100: '#ffe0b2', 200: '#ffcc80', 300: '#ffb74d', 400: '#ffa726',
  500: '#ff9800', 600: '#fb8c00', 700: '#f57c00', 800: '#ef6c00', 900: '#e65100',
};

// 1. Unified Color Warehouse
// EDGE-owned tonal scales (sourced from Figma's `Colors` collection, see
// above) plus EDGE's own brand-specific scales.
export const colors = {
  red,
  blue,
  amber,
  grey,
  blueGrey,
  green,
  orange,
  // Synced to Figma `EDGE-Turquoise/*` on 2026-09-24 — 50, 100, 200, 400, 700,
  // 800 and 900 had drifted (unused by components at the time, so no render change).
  edgeTurquoise: {
    50: '#ecfdfe',
    100: '#bce8e9',
    200: '#8ad3d4',
    300: '#07bebe',
    400: '#26afad',
    500: '#009f9b',
    600: '#00918c',
    700: '#0e837d',
    800: '#00726d',
    900: '#04554e',
    subtle: '#ecfdfe', // Figma/Shared/Subtle
    active: '#0e837d', // Figma/Shared/Active
  },
  // Synced to Figma `EDGE-Blue/*` on 2026-09-24 — 50–400, 700 and 900 had
  // drifted to MUI blueGrey values (unused at the time, so no render change).
  edgeBlue: {
    50: '#e2e1e0',
    100: '#c6c9cb',
    200: '#a8aeb3',
    300: '#8a949d',
    400: '#75828e',
    500: '#5e6e7d',
    600: '#515f6c',
    700: '#414c56',
    800: '#323940',
    900: '#21252a',
  },
  // Figma `EDGE-Red/500` — Certifications accent on <HubAccessCard>.
  edgeRed: {
    500: '#ac0235',
  },
  // Figma `Neutral/Slate/50` — the Components/Card/Content/BG/Subtle surface.
  slate: {
    50: '#f8fafb',
  },
  // Figma `Platforms/Brand/*` + `Platforms/Glyph` — brand colors of the other
  // EDGE platforms. Deliberately raw values, not aliases of our own scales:
  // they belong to other products. Only for <PlatformIcon>, never UI chrome.
  platforms: {
    insights: '#00918c',
    knowledge: '#515f6c',
    connections: '#005b60',
    certifications: '#b0003a',
    compliance: '#333a42',
    payTool: '#334756',
    glyph: '#ffffff',
  },
  overlay: {
    scrim: 'rgba(0, 0, 0, 0.5)', // Semantic/Overlay/Scrim, now aliases Neutral/Black/50 (was a literal)
    scrimBlur: 'rgba(0, 0, 0, 0.25)', // Components/Backdrop/Fill/Blur, now aliases Neutral/Black/25 (was a literal)
    invertedScrim: 'rgba(255, 255, 255, 0.6)', // Components/Backdrop/Fill/Inverted (literal, RGB matches Brand/White but alpha differs — out of scope for the Neutral primitive pass)
  },
};

// 2. Strict Semantic Mapping
const baseTheme = createTheme({
  palette: {
    primary: {
      main: colors.edgeTurquoise[500],
      dark: colors.edgeTurquoise[600],
      active: colors.edgeTurquoise.active,
      subtle: colors.edgeTurquoise.subtle,
      // Components/List/ListItem/Selected/Text → Brand/Primary/800. Text on
      // the selected-row tint: 5.4:1, where 700 would only reach ~4.3:1.
      selectedText: colors.edgeTurquoise[800],
      contrastText: '#ffffff',
    },
    secondary: {
      main: colors.edgeBlue[500],
      dark: colors.edgeBlue[600],
      contrastText: '#ffffff',
    },
    error: {
      main: colors.red[700],
      dark: colors.red[800],
      contrastText: '#ffffff',
    },
    warning: {
      main: colors.amber[800], // was colors.orange[800] — Chip/Alert's MuiChip/MuiAlert overrides below already hardcode colors.amber directly, so Button's warning.main was the one component silently rendering a different hue
      contrastText: '#ffffff',
    },
    info: {
      main: '#0057b2', // from Figma variables
      dark: colors.blue[900],
      contrastText: '#ffffff',
    },
    success: {
      main: colors.green[800],
      dark: colors.green[900],
      contrastText: '#ffffff',
    },
    text: {
      primary: '#212121', // Semantic/Text/Primary, now aliases Neutral/Grey/900 (previously aliased material/colors::grey/900 directly, a foreign/ungoverned collection)
      // Semantic/Text/Secondary in Figma aliases material/colors::grey/700 (#616161), a solid grey —
      // a pre-existing drift from this literal alpha-black value (#666666-equivalent), left as-is and
      // NOT touched by the 2026-08 Neutral primitive pass (deliberately out of scope: a value change,
      // not a structural rename). Flagged for a deliberate future fix, not silently resolved here.
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: colors.grey[500], // Semantic/Text/Disabled -> #9e9e9e (not part of the Neutral primitive pass; still borrows material/colors grey/500 in Figma)
      brand: colors.edgeTurquoise[500], // Semantic/Text/Brand -> Brand/Primary/500, ~3.3:1 on white, large text only
      brandDark: colors.edgeTurquoise[800], // Semantic/Text/BrandDark -> Brand/Primary/800, ~5.8:1 on white, non-clickable titles/headers at any size
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    grey: colors.grey,
    divider: 'rgba(0, 0, 0, 0.12)', // Semantic/Border/Divider, now aliases Neutral/Black/12 (was a literal)
    action: {
      active: colors.edgeTurquoise.active,
      hover: alpha(colors.edgeTurquoise[300], 0.08),
      selected: colors.grey[100], // no dedicated Figma Semantic/State token; code-only, equivalent to Neutral/Grey/100
      disabled: colors.grey[500], // code-only, equivalent to Neutral/Grey/500
      disabledBackground: colors.grey[300], // code-only, equivalent to Neutral/Grey/300
      focus: alpha(colors.edgeTurquoise[300], 0.12),
    },
    surface: {
      default: colors.grey[50], // Semantic/Surface/Default, now aliases Neutral/Grey/50 (previously aliased material/colors::grey/50 directly)
      paper: '#ffffff',
      disabled: colors.grey[300], // Semantic/Surface/Disabled, now aliases Neutral/Grey/300 (previously aliased material/colors::grey/300 directly)
      subtle: colors.grey[100], // Semantic/Surface/Subtle, now aliases Neutral/Grey/100 (previously aliased material/colors::grey/100 directly)
    },
  },
  typography: {
    fontFamily: `${OPEN_SANS}, "Helvetica", "Arial", sans-serif`,
    ...edgeTypography,
    // Legacy MUI aliases — keep existing component overrides working
    // h1/h3 corrected 2026-08-11 to match Figma's own h1/h3 bindings exactly
    // (display-lg / heading-lg) — the prior mapping (heading-xl / heading-md) pointed
    // one visual tier too small. Zero regression: no code anywhere used variant="h1"
    // or variant="h3" explicitly.
    h1: edgeTypography['display-lg'],
    h3: edgeTypography['heading-lg'],
    h5: edgeTypography['heading-sm'],
    h6: edgeTypography['heading-xs'],
    body1: edgeTypography['body-md'],
    body2: edgeTypography['body-sm'],
    subtitle2: {
      fontFamily: OPEN_SANS,
      fontSize: 12,
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: 0.06,
    },
    button: {
      ...buttonLabelMd,
    },
    // caption and overline are no longer remapped here — as of 2026-08-11 they're real
    // edgeTypography keys in their own right, so the `...edgeTypography` spread above
    // already sets them correctly.
  },
  shape: {
    borderRadius: 4,
  },
  spacing: 8,
});

// <Chip> colour map, one entry per Figma Color, resolved from the
// Components/Chip/<Color>/* tokens (Filled, Outlined, Subtle). Subtle reuses
// the Outlined border and text tokens, as the Figma variants do.
type ChipTone = {
  filledBg: string; filledHover: string; filledText: string;
  border: string; text: string; outlinedHover: string;
  subtleBg: string; subtleHover: string;
};
const chipTones: Record<'Default' | 'Primary' | 'Secondary' | 'Error' | 'Warning' | 'Info' | 'Success', ChipTone> = {
  Default: { filledBg: colors.grey[100], filledHover: colors.grey[200], filledText: colors.grey[900], border: colors.grey[300], text: colors.grey[900], outlinedHover: colors.grey[200], subtleBg: colors.grey[50], subtleHover: colors.grey[200] },
  // Filled → Primary/700 (hover 800) and Outlined/Text → 800 so labels pass AA
  // on white and on the teal 50 tint.
  Primary: { filledBg: colors.edgeTurquoise[700], filledHover: colors.edgeTurquoise[800], filledText: '#ffffff', border: colors.edgeTurquoise[500], text: colors.edgeTurquoise[800], outlinedHover: colors.edgeTurquoise[50], subtleBg: colors.edgeTurquoise[50], subtleHover: colors.edgeTurquoise[100] },
  Secondary: { filledBg: colors.edgeBlue[500], filledHover: colors.edgeBlue[600], filledText: '#ffffff', border: colors.edgeBlue[500], text: colors.edgeBlue[700], outlinedHover: colors.edgeBlue[50], subtleBg: colors.edgeBlue[50], subtleHover: colors.edgeBlue[100] },
  Error: { filledBg: colors.red[800], filledHover: colors.red[900], filledText: '#ffffff', border: colors.red[500], text: colors.red[900], outlinedHover: colors.red[100], subtleBg: colors.red[50], subtleHover: colors.red[100] },
  Warning: { filledBg: colors.amber[800], filledHover: colors.amber[500], filledText: '#ffffff', border: colors.amber[500], text: colors.amber[900], outlinedHover: colors.amber[100], subtleBg: colors.amber[50], subtleHover: colors.amber[100] },
  Info: { filledBg: colors.blue[800], filledHover: colors.blue[900], filledText: '#ffffff', border: colors.blue[500], text: colors.blue[900], outlinedHover: colors.blue[100], subtleBg: colors.blue[50], subtleHover: colors.blue[100] },
  Success: { filledBg: colors.green[800], filledHover: colors.green[900], filledText: '#ffffff', border: colors.green[500], text: colors.green[900], outlinedHover: colors.green[100], subtleBg: colors.green[50], subtleHover: colors.green[100] },
};
const chipColor = (t: ChipTone) => ({
  '&.MuiChip-filled': {
    backgroundColor: t.filledBg,
    color: t.filledText,
    '&.MuiChip-clickable:hover, &.Mui-focusVisible': { backgroundColor: t.filledHover },
  },
  '&.MuiChip-outlined': {
    borderColor: t.border,
    borderWidth: '1px',
    color: t.text,
    '&.MuiChip-clickable:hover, &.Mui-focusVisible': { backgroundColor: t.outlinedHover },
  },
  '&.MuiChip-subtle': {
    border: `1px solid ${t.border}`,
    backgroundColor: t.subtleBg,
    color: t.text,
    '&.MuiChip-clickable:hover, &.Mui-focusVisible': { backgroundColor: t.subtleHover },
  },
});

const brandTheme = createTheme(baseTheme, {
  components: {
    // Page-level scrollbar hiding, scoped to the two real scrolling
    // regions in the app rather than a blanket `*` selector. `*` would
    // also silently reach into things like code blocks (CodeBlock's
    // horizontal-scroll <pre>) and any future component that legitimately
    // wants a visible scrollbar, and a universal selector with this many
    // `!important` declarations is expensive for the browser to match on
    // every element, every paint. `html`/`body` covers the app's one real
    // page-level scroll (the `main` content area has no overflow of its
    // own — it scrolls via body); the sidebar's own internal scroll region
    // is handled directly on that Box in styleguide/layout.tsx, since
    // that's a specific, identifiable element rather than an unknown one.
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': {
          scrollbarWidth: 'none !important', // Firefox
          msOverflowStyle: 'none !important', // IE, Edge
        },
        'html::-webkit-scrollbar, body::-webkit-scrollbar': {
          display: 'none !important', // Chrome, Safari, Opera
          width: '0px !important',
          height: '0px !important',
          background: 'transparent !important',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          ...buttonLabelMd,
          borderRadius: baseTheme.shape.borderRadius,
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
          '&:active': { boxShadow: 'none' },
          '&:focus-visible': { boxShadow: 'none' },
        },
        sizeSmall: {
          ...buttonLabelSm,
          padding: '4px 12px',
          '& .MuiButton-startIcon': {
            marginRight: baseTheme.spacing(1),
            marginLeft: 0,
          },
          '& .MuiButton-endIcon': {
            marginLeft: baseTheme.spacing(1),
            marginRight: 0,
          },
        },
        sizeMedium: {
          ...buttonLabelMd,
          padding: '8px 16px',
          '& .MuiButton-startIcon': {
            marginRight: baseTheme.spacing(1.25),
            marginLeft: 0,
          },
          '& .MuiButton-endIcon': {
            marginLeft: baseTheme.spacing(1.25),
            marginRight: 0,
          },
        },
        sizeLarge: {
          ...buttonLabelLg,
          padding: '10px 16px',
          '& .MuiButton-startIcon': {
            marginRight: baseTheme.spacing(1.25),
            marginLeft: 0,
          },
          '& .MuiButton-endIcon': {
            marginLeft: baseTheme.spacing(1.25),
            marginRight: 0,
          },
        },
        sizeIcon: {
          width: 44,
          height: 44,
          borderRadius: '50%',
          minWidth: 0,
          padding: 0,
          '& > *:nth-of-type(1)': { fontSize: '1.5rem' },
        },
        // Primary buttons sit one or more steps darker than primary.main so
        // every label passes AA: Components/Button/Primary/BG/Default →
        // Primary/700, BG/Hover → 800, BG/Active → 900; Outlined/Border,
        // Outlined/Text and Text/Text → 700. primary.main (500) stays the
        // brand colour for large titles, icons and indicators.
        containedPrimary: {
          backgroundColor: colors.edgeTurquoise[700],
          color: baseTheme.palette.primary.contrastText,
          '&:hover': { backgroundColor: colors.edgeTurquoise[800] },
          '&:active': { backgroundColor: colors.edgeTurquoise[900] },
          '&.Mui-disabled': {
            backgroundColor: `${baseTheme.palette.action.disabledBackground} !important` as unknown as string,
            color: `${baseTheme.palette.text.disabled} !important` as unknown as string,
          },
        },
        containedSecondary: {
          backgroundColor: baseTheme.palette.secondary.main,
          color: baseTheme.palette.secondary.contrastText,
          '&:hover': { backgroundColor: baseTheme.palette.secondary.dark },
          '&.Mui-disabled': {
            backgroundColor: `${baseTheme.palette.action.disabledBackground} !important` as unknown as string,
            color: `${baseTheme.palette.text.disabled} !important` as unknown as string,
          },
        },
        containedError: {
          backgroundColor: baseTheme.palette.error.main,
          color: baseTheme.palette.error.contrastText,
          '&:hover': { backgroundColor: baseTheme.palette.error.dark },
          '&.Mui-disabled': {
            backgroundColor: `${baseTheme.palette.action.disabledBackground} !important` as unknown as string,
            color: `${baseTheme.palette.text.disabled} !important` as unknown as string,
          },
        },
        containedWarning: {
          // Figma Components/Button/Warning/BG/Default|Hover → orange/800|900
          // (Button-only; palette.warning.main stays amber for Chip/Alert).
          backgroundColor: colors.orange[800],
          color: baseTheme.palette.warning.contrastText,
          '&:hover': { backgroundColor: colors.orange[900] },
          '&.Mui-disabled': {
            backgroundColor: `${baseTheme.palette.action.disabledBackground} !important` as unknown as string,
            color: `${baseTheme.palette.text.disabled} !important` as unknown as string,
          },
        },
        containedInfo: {
          backgroundColor: baseTheme.palette.info.main,
          color: baseTheme.palette.info.contrastText,
          '&:hover': { backgroundColor: baseTheme.palette.info.dark },
          '&.Mui-disabled': {
            backgroundColor: `${baseTheme.palette.action.disabledBackground} !important` as unknown as string,
            color: `${baseTheme.palette.text.disabled} !important` as unknown as string,
          },
        },
        containedSuccess: {
          backgroundColor: baseTheme.palette.success.main,
          color: baseTheme.palette.success.contrastText,
          '&:hover': { backgroundColor: baseTheme.palette.success.dark },
          '&.Mui-disabled': {
            backgroundColor: `${baseTheme.palette.action.disabledBackground} !important` as unknown as string,
            color: `${baseTheme.palette.text.disabled} !important` as unknown as string,
          },
        },
        outlinedPrimary: {
          borderColor: colors.edgeTurquoise[700],
          color: colors.edgeTurquoise[700],
          borderWidth: '1px',
          '&:hover': {
            backgroundColor: baseTheme.palette.primary.subtle,
            borderColor: colors.edgeTurquoise[700],
            borderWidth: '1px',
          },
          '&:active': {
            borderColor: baseTheme.palette.primary.active,
            color: baseTheme.palette.primary.active,
            borderWidth: '1px',
          },
          '&.Mui-disabled': {
            borderColor: baseTheme.palette.action.disabledBackground,
            color: baseTheme.palette.text.disabled,
            borderWidth: '1px',
          },
        },
        // Outlined/Text label + border colors follow Figma's Button tokens:
        // label = Components/Button/<Color>/Text (900 shades; Secondary uses
        // Brand/Secondary/500), border = Components/Button/<Color>/Border
        // (500 shades; Secondary uses Brand/Secondary/300). Icons inherit the
        // label color via currentColor.
        outlinedSecondary: {
          borderColor: colors.edgeBlue[300],
          color: baseTheme.palette.secondary.main,
          borderWidth: '1px',
          '&:hover': {
            backgroundColor: alpha(baseTheme.palette.secondary.main, 0.06),
            borderWidth: '1px',
          },
          '&.Mui-disabled': {
            borderColor: baseTheme.palette.action.disabledBackground,
            color: baseTheme.palette.text.disabled,
            borderWidth: '1px',
          },
        },
        outlinedError: {
          borderColor: colors.red[500],
          color: colors.red[900],
          borderWidth: '1px',
          '&:hover': {
            backgroundColor: alpha(baseTheme.palette.error.main, 0.06),
            borderWidth: '1px',
          },
          '&.Mui-disabled': {
            borderColor: baseTheme.palette.action.disabledBackground,
            color: baseTheme.palette.text.disabled,
            borderWidth: '1px',
          },
        },
        outlinedWarning: {
          borderColor: colors.amber[500],
          color: colors.amber[900],
          borderWidth: '1px',
          '&:hover': {
            backgroundColor: alpha(baseTheme.palette.warning.main, 0.06),
            borderWidth: '1px',
          },
          '&.Mui-disabled': {
            borderColor: baseTheme.palette.action.disabledBackground,
            color: baseTheme.palette.text.disabled,
            borderWidth: '1px',
          },
        },
        outlinedInfo: {
          borderColor: colors.blue[500],
          color: colors.blue[900],
          borderWidth: '1px',
          '&:hover': {
            backgroundColor: alpha(baseTheme.palette.info.main, 0.06),
            borderWidth: '1px',
          },
          '&.Mui-disabled': {
            borderColor: baseTheme.palette.action.disabledBackground,
            color: baseTheme.palette.text.disabled,
            borderWidth: '1px',
          },
        },
        outlinedSuccess: {
          borderColor: colors.green[500],
          color: colors.green[900],
          borderWidth: '1px',
          '&:hover': {
            backgroundColor: alpha(baseTheme.palette.success.main, 0.06),
            borderWidth: '1px',
          },
          '&.Mui-disabled': {
            borderColor: baseTheme.palette.action.disabledBackground,
            color: baseTheme.palette.text.disabled,
            borderWidth: '1px',
          },
        },
        textPrimary: {
          color: colors.edgeTurquoise[700],
          '&:hover': { backgroundColor: baseTheme.palette.primary.subtle },
          '&:active': { color: baseTheme.palette.primary.active },
          '&.Mui-disabled': { color: baseTheme.palette.text.disabled },
        },
        textSecondary: {
          color: baseTheme.palette.secondary.main,
          '&:hover': { backgroundColor: alpha(baseTheme.palette.secondary.main, 0.06) },
          '&.Mui-disabled': { color: baseTheme.palette.text.disabled },
        },
        textError: {
          color: colors.red[900],
          '&:hover': { backgroundColor: alpha(baseTheme.palette.error.main, 0.06) },
          '&.Mui-disabled': { color: baseTheme.palette.text.disabled },
        },
        textWarning: {
          color: colors.amber[900],
          '&:hover': { backgroundColor: alpha(baseTheme.palette.warning.main, 0.06) },
          '&.Mui-disabled': { color: baseTheme.palette.text.disabled },
        },
        textInfo: {
          color: colors.blue[900],
          '&:hover': { backgroundColor: alpha(baseTheme.palette.info.main, 0.06) },
          '&.Mui-disabled': { color: baseTheme.palette.text.disabled },
        },
        textSuccess: {
          color: colors.green[900],
          '&:hover': { backgroundColor: alpha(baseTheme.palette.success.main, 0.06) },
          '&.Mui-disabled': { color: baseTheme.palette.text.disabled },
        },
        startIcon: {
          '& > *:nth-of-type(1)': { fontSize: '1.5rem' },
        },
        endIcon: {
          '& > *:nth-of-type(1)': { fontSize: '1.5rem' },
        },
      },
    },
    MuiAccordion: {
      defaultProps: {
        disableGutters: true,
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: baseTheme.palette.surface.default,
          padding: baseTheme.spacing(3),
          '&:before': {
            display: 'none',
          },
          '&.Mui-disabled': {
            backgroundColor: baseTheme.palette.surface.disabled,
          },
        },
      },
      variants: [
        {
          // Mirrors Figma <Accordion> | Filters: a 4px card with a 1px
          // Semantic/Border/Subtle stroke, a 40px header (0 16px padding,
          // Elevation 1) whose title is body-md-bold in Semantic/State/Active
          // and whose chevron is Components/Icon/Fill/Brand. Details hold one
          // group per filter category (body-xs label + small outlined chips),
          // padded spacing 1 top / spacing 2 sides and bottom.
          props: { variant: 'filters' },
          style: {
            borderRadius: 4,
            backgroundColor: baseTheme.palette.surface.paper,
            border: `1px solid ${colors.grey[100]}`, // Semantic/Border/Subtle
            padding: 0,
            overflow: 'hidden',
            '& .MuiAccordionSummary-root': {
              padding: baseTheme.spacing(0, 2),
              minHeight: 40,
              boxShadow: baseTheme.shadows[1],
            },
            '& .MuiAccordionSummary-content .MuiTypography-root': {
              ...edgeTypography['body-md-bold'],
              color: baseTheme.palette.primary.active,
            },
            '& .MuiAccordionSummary-expandIconWrapper': {
              color: baseTheme.palette.primary.main,
            },
            '& .MuiAccordionDetails-root': {
              padding: baseTheme.spacing(1, 2, 2),
            },
          },
        },
      ],
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          padding: 0,
          minHeight: 'auto',
          '&.Mui-expanded': {
            minHeight: 'auto',
          },
          '& .MuiAccordionSummary-content': {
            margin: 0,
            '&.Mui-expanded': {
              margin: 0,
            },
          },
        },
        content: {
          '& .MuiTypography-root': {
            ...edgeTypography['body-md'],
            color: baseTheme.palette.text.primary,
          },
          '&.Mui-disabled .MuiTypography-root': {
            color: baseTheme.palette.text.disabled,
          },
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          padding: `${baseTheme.spacing(3)} 0 0 0`,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          // keep indicator on primary color by default
          // Vertical Tabs keep no divider on inactive tabs (Figma overrides
          // the <Tab> master's bottom stroke off in the vertical variants).
          '&.MuiTabs-vertical .MuiTab-root:not(.Mui-selected)': {
            boxShadow: 'none',
          },
        },
        indicator: {
          // Components/Tab/Active/Primary → Primary/700 (shared with the label).
          backgroundColor: baseTheme.palette.primary.active,
          height: 3,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: baseTheme.typography.button.fontFamily,
          fontWeight: 600,
          fontSize: '0.875rem',
          letterSpacing: 0.5,
          textTransform: 'none',
          color: baseTheme.palette.text.secondary,
          // Figma 2026-09-24: inactive <Tab> masters carry a 1px bottom
          // stroke (INSIDE) in Semantic/Border/Default (grey 300). Drawn as an
          // inset shadow so it takes no layout space, like Figma's inside stroke;
          // the selected tab shows the indicator instead.
          '&:not(.Mui-selected)': {
            boxShadow: `inset 0 -1px 0 ${colors.grey[300]}`,
          },
          '&.Mui-selected': {
            // Components/Tab/Active/Primary → Primary/700 (AA at 14px).
            color: baseTheme.palette.primary.active,
          },
          '&.Mui-disabled': {
            color: baseTheme.palette.text.disabled,
          },
          '&:hover': {
            color: baseTheme.palette.text.primary,
            opacity: 1,
          },
        },
      },
    },
    MuiCheckbox: {
      defaultProps: {
        color: 'primary',
      },
      styleOverrides: {
        root: {
          width: 46,
          height: 46,
          padding: baseTheme.spacing(1.125),
          borderRadius: '50%',
          color: baseTheme.palette.text.primary,
          '& .MuiSvgIcon-root': {
            fontSize: 28,
          },
          '&.Mui-checked': {
            color: baseTheme.palette.primary.main,
          },
          '&.MuiCheckbox-indeterminate': {
            color: baseTheme.palette.primary.main,
          },
          '&:hover': {
            backgroundColor: baseTheme.palette.action.hover,
          },
          '&.Mui-focusVisible': {
            backgroundColor: baseTheme.palette.action.focus,
          },
          '&.Mui-disabled': {
            color: baseTheme.palette.text.disabled,
          },
        },
        sizeSmall: {
          width: 38,
          height: 38,
          padding: baseTheme.spacing(1.125),
          '& .MuiSvgIcon-root': {
            fontSize: 20,
          },
        },
        colorPrimary: {
          '&.Mui-checked': {
            color: baseTheme.palette.primary.main,
          },
          '&.MuiCheckbox-indeterminate': {
            color: baseTheme.palette.primary.main,
          },
        },
      },
    },
    // MuiRadio: verified directly against node_modules/@mui/material/Radio/Radio.js before
    // writing this (same discipline as Fab's own "zero color overrides needed" finding). Two
    // real, verified findings meant most of the Figma-approved mapping needs zero code at all:
    // (1) Stock Radio.js already colors the checked dot for every named status (primary/
    //     secondary/error/warning/info/success) via its own internal `theme.palette[color].main`
    //     loop -- already confirmed byte-identical to the approved
    //     Semantic/Status/{Neutral,Error,Warning,Info,Success}/Main + Brand/Primary/500 targets
    //     from the Figma pass, so no colorX override is needed here (unlike MuiCheckbox above,
    //     whose colorPrimary override duplicates behavior stock Checkbox already provides too).
    // (2) Stock Radio.js's default icon color (unchecked, and Color="default" even when
    //     checked, since MUI's own generic palette loop excludes the non-palette "default" key)
    //     reads directly from `theme.palette.text.secondary`, already `'rgba(0, 0, 0, 0.6)'` in
    //     this theme -- an exact match to the new Figma Components/Radio/Icon/Default token, so
    //     no override is needed for the Default axis either.
    // Hover/Focus are deliberately kept as the same flat, global action.hover/action.focus this
    // codebase already uses on MuiCheckbox above, rather than attempting a genuine per-status
    // reconstruction of all 14 approved Components/Checkbox/Ripple/* values in code -- that
    // richness is real and already reused directly on the Figma side (see
    // docs/Radio_Figma_Web_Audit.md), but Checkbox's own shipped code already simplifies the
    // same tier down to one flat overlay, and matching that existing precedent is lower-risk
    // than guessing at exact per-color opacity math this theme's `colors` module doesn't expose
    // predictably. Flagged, not silently mismatched.
    MuiRadio: {
      defaultProps: {
        color: 'primary',
      },
      styleOverrides: {
        root: {
          // Geometry: Figma's real Medium size (42px = 9px padding + 24px icon) and Small size
          // (38px = 9px padding + 20px icon) already equal MUI's own stock Radio defaults
          // exactly -- verified against Figma's live geometry before writing, not guessed.
          // Written explicitly anyway, matching MuiCheckbox's own defensive-explicit style.
          width: 42,
          height: 42,
          padding: baseTheme.spacing(1.125),
          '& .MuiSvgIcon-root': {
            fontSize: 24,
          },
          '&:hover': {
            backgroundColor: baseTheme.palette.action.hover,
          },
          '&.Mui-focusVisible': {
            backgroundColor: baseTheme.palette.action.focus,
          },
        },
        sizeSmall: {
          width: 38,
          height: 38,
          padding: baseTheme.spacing(1.125),
          '& .MuiSvgIcon-root': {
            fontSize: 20,
          },
        },
      },
    },
    // No MuiRadioGroup entry: verified directly against
    // node_modules/@mui/material/RadioGroup/RadioGroup.js that <RadioGroup> renders
    // `<FormGroup role="radiogroup" ...>` directly, with no separate styled wrapper or distinct
    // `.MuiRadioGroup-root` class of its own -- so the existing MuiFormGroup `gap: 8` override
    // above already applies to every RadioGroup automatically. The Figma-side Label/Helper-text
    // tokens (Components/Radio/Label/*) belong to <FormLabel>/<FormHelperText>, which
    // <RadioGroup>'s Figma master happens to compose but which have no MuiFormLabel/
    // MuiFormHelperText brandTheme entry yet -- out of scope for this pass, same class of
    // exclusion as Autocomplete's Select/MenuItem/ListSubheader deferral.
    // Custom Switch geometry, matching the EDGE-DS Figma `<Switch>` component
    // set rather than stock MUI's thin-track/small-thumb default. Figma spec
    // (docs/components/Switcher.md): Medium track 58x32, thumb 24x24, 4px
    // inset; Small track 44x22, thumb 18x18, 2px inset.
    //
    // Geometry mechanics (why these exact numbers): MUI's SwitchTrack is a
    // normal-flow flex child, so it always fills root's content box exactly
    // — root padding is set to 0 here so root === the visible track, with no
    // separate (larger) touch-target box. SwitchBase (the thumb's wrapper)
    // is absolutely positioned relative to root's outer edge (root padding
    // does NOT offset it — only switchBase's own padding does), and its
    // rendered box is a (thumb + 2×padding) square. For the thumb to look
    // correctly vertically centered and horizontally inset, that square's
    // side must equal the track height — which is exactly Figma's own
    // relationship (trackHeight = thumbSize + 2×inset: 32 = 24+2×4,
    // 22 = 18+2×2). The checked-state `translateX` distance is then simply
    // `trackWidth − trackHeight` (58−32=26, 44−22=22) so the thumb ends up
    // flush against the opposite edge, mirroring its flush-start rest
    // position. Verified against MUI's own Switch.js source before writing
    // these values, not guessed.
    MuiSwitch: {
      // Stock ripple disabled: hover/focus feedback is the circular Focus
      // Halo below instead, matching Figma's actual mechanism (confirmed
      // live against the file, not the "outline around the Track" the
      // Documentation frame's own copy currently — incorrectly — describes).
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          width: 58,
          height: 32,
          padding: 0,
          overflow: 'visible',
        },
        switchBase: {
          padding: 4,
          '&.Mui-checked': {
            transform: 'translateX(26px)',
          },
          // color="default" (base/unnamed) checked state: BOTH track and
          // thumb go near-black — this is the one specifically-Figma'd
          // exception (confirmed against the real component: the Default
          // color's checked knob is near-black, not white). Named colors
          // (colorPrimary, etc. below) override the thumb rule back to
          // white — MUI applies those slots after these root styles, same
          // resolution order stock Switch.js itself relies on, so the
          // override is reliable regardless of source order here.
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: colors.grey[900],
          },
          '&.Mui-checked .MuiSwitch-thumb': {
            backgroundColor: colors.grey[900],
          },
          // Disabled thumb/track are muted lighter greys regardless of
          // color/checked state, so a disabled switch reads as visibly
          // non-interactive rather than identical to an enabled one.
          '&.Mui-disabled .MuiSwitch-thumb': {
            backgroundColor: colors.grey[200],
          },
          '&.Mui-disabled + .MuiSwitch-track': {
            backgroundColor: colors.grey[100],
            opacity: 1,
          },
          // Focus/Hover Halo: a circle centered behind the Knob, diameter
          // = knob size × 5/3 (24×5/3=40 Medium, 18×5/3=30 Small — exact
          // ratio read off the live Figma ellipse geometry, which is
          // identical at both sizes). Track color never changes on
          // hover/focus — verified via the file's own bound variables,
          // every Track fill (Track/Off, Track/Primary/On, etc.) resolves
          // identically across Enabled/Hovered/Focused. All interactive
          // feedback lives in this halo alone.
          //
          // Base (unchecked, or checked with color="default") halo is
          // black: 8% opacity on Hover, 12% on Focus — exact values read
          // from the Figma asset's own `fill-opacity` (not estimated).
          // Named colors (colorPrimary, etc. below) override both the
          // halo's color AND its opacity scale to 12%/20% for their
          // checked state — also read directly off the Figma asset
          // (Color=Primary, Checked=True: fill-opacity 0.12 Hovered,
          // 0.2 Focused).
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 40,
            height: 40,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: '#000000',
            opacity: 0,
            pointerEvents: 'none',
            transition: 'opacity 0.15s ease',
          },
          '&:hover::before': {
            opacity: 0.08,
          },
          '&.Mui-focusVisible::before': {
            opacity: 0.12,
          },
          '&.Mui-disabled::before': {
            opacity: '0 !important',
          },
        },
        thumb: {
          width: 24,
          height: 24,
          boxShadow: baseTheme.shadows[1],
          // Off-state (base) thumb fill: grey/50 (#fafafa), matching Figma's
          // `components/switch/knobFillEnabled` token exactly (confirmed
          // live against the file) — not pure white. Every checked named
          // color still overrides this back to pure `#ffffff` via the
          // colorX slots below (per explicit spec: Off = near-white
          // grey/50, checked-colored = pure white); `color="default"`
          // checked keeps the near-black exception via switchBase above.
          backgroundColor: colors.grey[50],
        },
        track: {
          borderRadius: 16,
          // Off-track fill: components/switch/slideFill → grey/400 (#bdbdbd).
          // Deliberately darker than Indeterminate's grey/300 (see
          // slideFillIndeterminate on the IndeterminateSwatch, page.tsx) —
          // Off is a real, determinate choice the user made, Indeterminate
          // is a lighter, "not yet decided" pre-interaction state that can
          // never be returned to once the user acts. slideFill previously
          // routed through Semantic/Surface/Disabled (grey/300) before this
          // flip; it now points directly at grey/400 instead, since "Off"
          // and "Disabled" are different concepts that only coincidentally
          // shared a color before.
          backgroundColor: colors.grey[400],
          opacity: 1, // solid fills throughout, not stock MUI's translucent black/38%
        },
        sizeSmall: {
          width: 44,
          height: 22,
          padding: 0,
          '& .MuiSwitch-switchBase': {
            padding: 2,
            '&.Mui-checked': {
              transform: 'translateX(22px)',
            },
            '&::before': {
              width: 30,
              height: 30,
            },
          },
          '& .MuiSwitch-thumb': {
            width: 18,
            height: 18,
          },
          '& .MuiSwitch-track': {
            borderRadius: 11,
          },
        },
        // Per-color checked-track fills — solid `main`, matching the
        // pattern already established for MuiButton/MuiChip in this theme
        // (resolved brand color, not stock MUI's translucent overlay).
        // Each named color slot also overrides the thumb rule back to white
        // for its checked state, and the Focus Halo's color + opacity scale
        // (12% Hover / 20% Focus, vs the neutral 8%/12% default) for its
        // checked state. `switchBase`'s own `'&.Mui-checked
        // .MuiSwitch-thumb'` rule (above) darkens the thumb for the
        // color="default" case — these slots are resolved AFTER root/base
        // styles by MUI's overridesResolver (ownerState.color !== 'default'
        // appends `styles['color' + capitalize(color)]` last), so this
        // reliably wins regardless of source order here.
        colorPrimary: {
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: baseTheme.palette.primary.main,
          },
          '&.Mui-checked .MuiSwitch-thumb': {
            backgroundColor: '#ffffff',
          },
          '&.Mui-checked::before': {
            backgroundColor: baseTheme.palette.primary.main,
          },
          '&.Mui-checked:hover::before': {
            opacity: 0.12,
          },
          '&.Mui-checked.Mui-focusVisible::before': {
            opacity: 0.2,
          },
        },
        colorSecondary: {
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: baseTheme.palette.secondary.main,
          },
          '&.Mui-checked .MuiSwitch-thumb': {
            backgroundColor: '#ffffff',
          },
          '&.Mui-checked::before': {
            backgroundColor: baseTheme.palette.secondary.main,
          },
          '&.Mui-checked:hover::before': {
            opacity: 0.12,
          },
          '&.Mui-checked.Mui-focusVisible::before': {
            opacity: 0.2,
          },
        },
        colorError: {
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: baseTheme.palette.error.main,
          },
          '&.Mui-checked .MuiSwitch-thumb': {
            backgroundColor: '#ffffff',
          },
          '&.Mui-checked::before': {
            backgroundColor: baseTheme.palette.error.main,
          },
          '&.Mui-checked:hover::before': {
            opacity: 0.12,
          },
          '&.Mui-checked.Mui-focusVisible::before': {
            opacity: 0.2,
          },
        },
        colorWarning: {
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: baseTheme.palette.warning.main,
          },
          '&.Mui-checked .MuiSwitch-thumb': {
            backgroundColor: '#ffffff',
          },
          '&.Mui-checked::before': {
            backgroundColor: baseTheme.palette.warning.main,
          },
          '&.Mui-checked:hover::before': {
            opacity: 0.12,
          },
          '&.Mui-checked.Mui-focusVisible::before': {
            opacity: 0.2,
          },
        },
        colorInfo: {
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: baseTheme.palette.info.main,
          },
          '&.Mui-checked .MuiSwitch-thumb': {
            backgroundColor: '#ffffff',
          },
          '&.Mui-checked::before': {
            backgroundColor: baseTheme.palette.info.main,
          },
          '&.Mui-checked:hover::before': {
            opacity: 0.12,
          },
          '&.Mui-checked.Mui-focusVisible::before': {
            opacity: 0.2,
          },
        },
        colorSuccess: {
          '&.Mui-checked + .MuiSwitch-track': {
            backgroundColor: baseTheme.palette.success.main,
          },
          '&.Mui-checked .MuiSwitch-thumb': {
            backgroundColor: '#ffffff',
          },
          '&.Mui-checked::before': {
            backgroundColor: baseTheme.palette.success.main,
          },
          '&.Mui-checked:hover::before': {
            opacity: 0.12,
          },
          '&.Mui-checked.Mui-focusVisible::before': {
            opacity: 0.2,
          },
        },
      },
    },
    // Stock MuiFormControlLabel has no real gap between the control and its
    // label - `marginLeft: -11`/`marginRight: 16` on the root only offset
    // the whole [control, label] unit externally, they don't sit *between*
    // the two. The apparent spacing pre-EDGE-DS came entirely from stock
    // MUI Switch's own 12px root padding (a bigger invisible touch-target
    // box); zeroing that padding in the MuiSwitch override above (to match
    // Figma's exact track geometry) collapsed it, so the label now needs an
    // explicit gap of its own. `gap` (not a one-sided margin) is used
    // because FormControlLabelRoot flips `flexDirection` per
    // labelPlacement (row / row-reverse / column / column-reverse) - a flex
    // `gap` inserts the same visual space between control and label
    // regardless of which side the label ends up on, matching the 8px
    // (`sizing/1`) token the Figma `Dual` variant already uses (see
    // FormControlLabel.tsx's `DualRoot`, itemSpacing note in
    // FormControlLabel.figma.tsx).
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          gap: baseTheme.spacing(1),
        },
      },
    },
    // Stock MuiFormGroup has no built-in spacing between stacked items (e.g.
    // a column of <FormControlLabel><Switch/></FormControlLabel> rows sit
    // flush against each other with zero gap). EDGE-DS default: 8px vertical
    // gap so items never touch/overlap - matches the spacing already used
    // elsewhere for control-adjacent elements (see FormControlLabel.tsx's
    // `dual` gap, also theme.spacing(1) = 8px).
    MuiFormGroup: {
      styleOverrides: {
        root: {
          gap: 8,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        // Geometry: fully padding-driven, no fixed height — mirrors Figma's
        // `Hug contents` rule. MUI's default Chip uses a hardcoded height
        // (32/24) instead of vertical padding, so we unset it here and let
        // root padding + line-height determine the box, same as MuiButton.
        root: {
          height: 'auto',
          borderRadius: '100px',
          boxSizing: 'border-box',
        },
        // `.MuiChip-label` normally carries MUI's default horizontal padding
        // (12px/8px). We zero it out so root's padding below is the single
        // source of truth for spacing — avoids double horizontal padding.
        // Chips with a leading `avatar` or `icon` need that left padding
        // restored, though: MUI's own `.MuiChip-avatar`/`.MuiChip-icon`
        // ship a built-in negative right margin (-6px medium / -4px small)
        // that assumes the label still carries its native left padding to
        // net out to a small, intentional gap. With that padding zeroed
        // out here, the negative margin landed directly on top of the
        // label text instead — the same class of overlap as the
        // deletable-icon fix below, just on the leading edge.
        label: {
          padding: 0,
          '.MuiChip-avatar + &, .MuiChip-icon + &': {
            paddingLeft: '12px',
          },
        },
        sizeMedium: {
          height: 'auto',
          padding: '4px 12px',
          // Deletable chips (onDelete set → MUI's own `.MuiChip-deletable`
          // class) need the label's right edge pulled back in, because
          // `.MuiChip-deleteIcon` ships a built-in negative left margin
          // (~-6px) that assumes the label still carries its native
          // right padding. With that padding zeroed out above for the
          // common (non-deletable) case, the icon's negative margin was
          // landing directly on top of the label text — the "delete icon
          // overlaps chip label" bug reported in Autocomplete tag chips.
          // Restoring padding scoped to `.MuiChip-deletable` only fixes
          // the overlap without reintroducing the double-padding this
          // block was originally written to avoid.
          '&.MuiChip-deletable .MuiChip-label': {
            paddingRight: '10px',
          },
        },
        sizeSmall: {
          height: 'auto',
          padding: '3px 8px',
          '&.MuiChip-deletable .MuiChip-label': {
            paddingRight: '8px',
          },
          // Small avatar/icon use a smaller negative margin (-4px vs -6px);
          // this overrides the medium-sized restore above with equivalent
          // specificity via the extra `.MuiChip-sizeSmall` ancestor class.
          '& .MuiChip-avatar + .MuiChip-label, & .MuiChip-icon + .MuiChip-label': {
            paddingLeft: '8px',
          },
        },
        // Per-colour mapping from chipTones (Figma Components/Chip/<Color>/*).
        // Each colour slot targets the variant classes (.MuiChip-filled /
        // -outlined / -subtle) that sit on the root next to it.
        colorDefault: chipColor(chipTones.Default),
        colorPrimary: chipColor(chipTones.Primary),
        colorSecondary: chipColor(chipTones.Secondary),
        colorError: chipColor(chipTones.Error),
        colorWarning: chipColor(chipTones.Warning),
        colorInfo: chipColor(chipTones.Info),
        colorSuccess: chipColor(chipTones.Success),
        // Selected (Figma Selected=True on Outlined/Subtle): MUI Chip has no
        // selected prop, so a toggle chip sets aria-pressed="true". Same look
        // for every Color: Components/Chip/Selected/BG/Default (Primary/50),
        // BG/Hover (100), Border (500), Text (Primary/900, AA on both tints),
        // Icon (Primary/700). Placed after the colour slots so it wins.
        clickable: {
          '&[aria-pressed="true"]': {
            backgroundColor: colors.edgeTurquoise[50],
            border: `1px solid ${colors.edgeTurquoise[500]}`,
            color: colors.edgeTurquoise[900],
            // Check and delete icons: Components/Chip/Selected/Icon (Primary/700,
            // icons need 3:1) at full strength, so the delete reads as
            // clickable (stock MUI dims it to 26%). The label stays 900.
            '& .MuiChip-icon': { color: colors.edgeTurquoise[700] },
            '& .MuiChip-deleteIcon': {
              color: colors.edgeTurquoise[700],
              '&:hover': { color: colors.edgeTurquoise[700] },
            },
            '&:hover, &.Mui-focusVisible': { backgroundColor: colors.edgeTurquoise[100] },
          },
          // Focused: Components/Chip/Shared/Focus (Semantic/Border/Focus,
          // Primary/500) as a 2px outside ring, like Figma's Focused variants.
          '&.Mui-focusVisible': {
            outline: `2px solid ${colors.edgeTurquoise[500]}`,
            outlineOffset: 0,
          },
        },
        // Optional check (Figma Check?, off by default): consumers pass
        // icon={<CheckIcon />}; it takes the label colour.
        icon: { color: 'inherit' },
        // Disabled state intentionally has NO overrides here — per the Figma
        // gap analysis, Chip.Mui-disabled relies on MUI's native opacity
        // layer (action.disabledOpacity, 0.38) rather than swapped colors,
        // matching real MUI Chip behavior (unlike MuiButton, which does
        // swap to distinct disabled colors above).
      },
    },
    // Badge color tokens, migrated 2026-08-03 from the real Figma <Badge>
    // component set (Components/Badge/{Color}/BG/Default + /Text, plus a
    // standalone Border token), inserted next to MuiChip since Badge shares
    // the same brand-pair-plus-four-status color family shape. Primary and
    // Secondary alias Brand/Primary/500 and Brand/Secondary/500 directly
    // (same Chip precedent as MuiChip's colorPrimary/colorSecondary above,
    // kept as two literal brand colors rather than collapsed into Neutral).
    // Error/Warning/Info/Success alias Semantic/Status/{Status}/Icon, the
    // same ramp-800 tier already consumed by MuiAlert's filled variant and
    // MuiChip's Filled/BG/Default below, so colors.red/amber/blue/green[800]
    // is used directly rather than baseTheme.palette.{status}.main (which
    // diverges from the real Semantic/Status tier for warning/info, same
    // divergence already documented on MuiAlert above). Text on every
    // colored badge is Semantic/Text/Inverse (white). The Default (no
    // color) badge has no background token at all in Figma, just
    // Semantic/Text/Primary text on a transparent fill, an explicit
    // "flag it, keep it empty" decision made during the Figma migration
    // rather than fabricated to match stock MUI Badge's grey pill.
    MuiBadge: {
      styleOverrides: {
        badge: {
          // Components/Badge/Border, aliasing Brand/White: the 2px ring
          // that separates a colored badge from whatever it is anchored on,
          // present on every color in the real Figma "<Badge> | With
          // Instance" set.
          border: '2px solid #ffffff',
          fontFamily: baseTheme.typography.body2.fontFamily,
        },
        colorDefault: {
          backgroundColor: 'transparent',
          color: baseTheme.palette.text.primary,
        },
        colorPrimary: {
          backgroundColor: baseTheme.palette.primary.main,
          color: '#ffffff',
        },
        colorSecondary: {
          backgroundColor: baseTheme.palette.secondary.main,
          color: '#ffffff',
        },
        colorError: {
          backgroundColor: colors.red[800],
          color: '#ffffff',
        },
        colorWarning: {
          backgroundColor: colors.amber[800],
          color: '#ffffff',
        },
        colorInfo: {
          backgroundColor: colors.blue[800],
          color: '#ffffff',
        },
        colorSuccess: {
          backgroundColor: colors.green[800],
          color: '#ffffff',
        },
      },
    },
    // Alert color tokens, migrated 2026-07-29 from the legacy "MUI palette"
    // Figma collection onto Components/Alert/{Status}/* (Text, Icon, Border,
    // Background, BG/Default, BG/OnFill/Text), each aliasing the shared
    // Semantic/Status/{Status}/* tier — same tier Chip and Status Tag already
    // consume, so Alert's colors now intentionally match those components
    // (see docs/figma-component-structure.md §2.3 / the Alert migration
    // pass). Values below are that tier's real resolved hex, read directly
    // off the Figma variables, not approximated from stock MUI Alert colors.
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: baseTheme.shape.borderRadius,
          boxShadow: 'none',
          padding: '6px 16px',
        },
        icon: {
          fontSize: 22,
        },
        // Standard — light tint background, dark-on-tint text/icon.
        // Background: Semantic/Status/{Status}/Background (ramp step 100).
        // Text: Semantic/Status/{Status}/Text (ramp step 900).
        // Icon: Semantic/Status/{Status}/Icon (ramp step 800).
        standardError: {
          backgroundColor: colors.red[100],
          color: colors.red[900],
          '& .MuiAlert-icon': { color: colors.red[800] },
        },
        standardWarning: {
          backgroundColor: colors.amber[100],
          color: colors.amber[900],
          '& .MuiAlert-icon': { color: colors.amber[800] },
        },
        standardInfo: {
          backgroundColor: colors.blue[100],
          color: colors.blue[900],
          '& .MuiAlert-icon': { color: colors.blue[800] },
        },
        standardSuccess: {
          backgroundColor: colors.green[100],
          color: colors.green[900],
          '& .MuiAlert-icon': { color: colors.green[800] },
        },
        // Outlined — white/transparent background, 1px border at the ramp's
        // 500 step (Semantic/Status/{Status}/Border), text/icon same as Standard.
        outlinedError: {
          backgroundColor: 'transparent',
          border: `1px solid ${colors.red[500]}`,
          color: colors.red[900],
          '& .MuiAlert-icon': { color: colors.red[800] },
        },
        outlinedWarning: {
          backgroundColor: 'transparent',
          border: `1px solid ${colors.amber[500]}`,
          color: colors.amber[900],
          '& .MuiAlert-icon': { color: colors.amber[800] },
        },
        outlinedInfo: {
          backgroundColor: 'transparent',
          border: `1px solid ${colors.blue[500]}`,
          color: colors.blue[900],
          '& .MuiAlert-icon': { color: colors.blue[800] },
        },
        outlinedSuccess: {
          backgroundColor: 'transparent',
          border: `1px solid ${colors.green[500]}`,
          color: colors.green[900],
          '& .MuiAlert-icon': { color: colors.green[800] },
        },
        // Filled — solid ramp-800 background (Components/Alert/{Status}/BG/Default,
        // aliasing Semantic/Status/{Status}/Icon, matching Chip's Filled/BG/Default),
        // white text/icon/action on top (BG/OnFill/Text, aliasing Brand/White).
        filledError: {
          backgroundColor: colors.red[800],
          color: '#ffffff',
          '& .MuiAlert-icon': { color: '#ffffff' },
        },
        filledWarning: {
          backgroundColor: colors.amber[800],
          color: '#ffffff',
          '& .MuiAlert-icon': { color: '#ffffff' },
        },
        filledInfo: {
          backgroundColor: colors.blue[800],
          color: '#ffffff',
          '& .MuiAlert-icon': { color: '#ffffff' },
        },
        filledSuccess: {
          backgroundColor: colors.green[800],
          color: '#ffffff',
          '& .MuiAlert-icon': { color: '#ffffff' },
        },
      },
    },
    MuiAlertTitle: {
      styleOverrides: {
        root: {
          ...edgeTypography['body-md'],
          fontWeight: 500,
          marginTop: 0,
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        // The options dropdown (`.MuiAutocomplete-listbox`, wrapped in
        // `.MuiAutocomplete-paper`) renders inside a Popper that portals to
        // `document.body` by default — it is NOT a DOM descendant of the
        // Autocomplete root element, even though it's a descendant in the
        // React tree. Component-level `sx` selectors like `& .MuiAutocomplete-listbox`
        // compile to a scoped CSS rule (`.css-xxxx & .MuiAutocomplete-listbox`)
        // that only matches actual DOM descendants, so they silently never
        // apply to the portaled node — this is why the scrollbar kept
        // showing even after adding that rule to the doc page's `sx`.
        // Theme `styleOverrides` don't have this problem: MUI applies the
        // resulting class straight onto each slot's own DOM node wherever
        // it ends up rendering, portal or not. Fixing it here also means
        // every Autocomplete in the app gets the same treatment, not just
        // this doc page.
        paper: {
          overflow: 'hidden',
          scrollbarWidth: 'none !important', // Firefox
          '&::-webkit-scrollbar': {
            display: 'none !important', // Chrome, Safari, Opera
          },
        },
        listbox: {
          // Bounded height (rather than growing unbounded with the option
          // count) so the panel always scrolls internally instead of ever
          // pushing past the viewport edge — most visible at small window
          // sizes, where an unbounded listbox has more room to overflow.
          maxHeight: '40vh',
          overflowY: 'auto !important',
          scrollbarWidth: 'none !important', // Firefox
          msOverflowStyle: 'none !important', // IE, Edge
          '&::-webkit-scrollbar': {
            display: 'none !important', // Chrome, Safari, Opera
            width: '0px !important',
            height: '0px !important',
            background: 'transparent !important',
          },
        },
      },
    },
    MuiBackdrop: {
      defaultProps: {
        // Matches MUI's own stock default; named explicitly since Figma's
        // canvas is static and has no motion token to diverge from, so
        // there is nothing to override, only to make explicit.
        transitionDuration: { enter: 225, exit: 195 },
      },
      styleOverrides: {
        root: {
          // Default (Dark Scrim) style. Previously this was MUI's stock
          // hardcoded rgba(0,0,0,0.5), coincidentally identical to Figma's
          // token but not actually wired to it. Now sourced from
          // colors.overlay.scrim, matching Components/Backdrop/Fill/Default
          // (aliasing Semantic/Overlay/Scrim) on the Figma side.
          backgroundColor: colors.overlay.scrim,
          // Menu/Select/Popover render an *invisible* backdrop just to catch
          // outside clicks. Stock MUI keeps it transparent, but the scrim
          // above overrode that too and greyed out the page behind every
          // dropdown (found 2026-09-29 while syncing <EmpowerAccountMenu>).
          '&.MuiBackdrop-invisible': { backgroundColor: 'transparent' },
        },
      },
    },
    // Fab's own migration (2026-08-05) found that MUI's stock Fab already
    // renders every bound color/state token correctly with zero
    // overrides: its generic `Object.entries(theme.palette)` variants loop
    // already produces Primary/Secondary/Error/Warning/Info/Success
    // background+text from palette.{color}, matching
    // Components/Button/{Primary,Neutral,Error,Warning,Info,Success},
    // which this same palette already backs (confirmed by direct hex
    // comparison when the 4 status colors' Figma variants were added
    // 2026-08-06, see FAB_Figma_Web_Audit.md), its base style's
    // grey[300]/grey.A100 background already matches
    // Components/Button/Inherit/BG/Default+Hover for both Default and
    // Inherit, and its disabled override already uses
    // action.disabled/action.disabledBackground, the same pair
    // Components/Button/Disabled/Text+BG alias. The one real gap is the
    // white focusRipple ring Figma's Focused state shows on every color,
    // which stock Fab has no visual equivalent for.
    MuiFab: {
      styleOverrides: {
        root: {
          [`&.Mui-focusVisible`]: {
            // Components/Fab/Shared/FocusRing, aliasing Semantic/Surface/Paper
            // (Brand/White), the same alias chain as Components/Switch/Knob/FocusRing.
            boxShadow: `0 0 0 3px #ffffff, ${baseTheme.shadows[6]}`,
          },
        },
      },
    },
    // Figma's <IconButton> Color=Default glyph is Components/Icon/Fill/Default
    // → Semantic/Icon/Default (Neutral/Black/70). Stock IconButton colors its
    // default glyph with palette.action.active, which this theme keeps teal
    // for other components, so the default color is set here instead.
    // Hovered/Focused backgrounds are Components/IconButton/Hover/* (4%) and
    // Components/IconButton/Focus/* (30%; Default/Inherit alias Neutral/Black/12).
    // Figma paints focus as a flat overlay, so the stock currentColor focus
    // ripple is disabled to avoid stacking a second tint on top. Warning uses
    // amber/800, matching palette.warning.main and Components/IconButton/Icon/Warning.
    // Figma's Inherit (white) has no code-side color prop and is not mapped.
    MuiIconButton: {
      defaultProps: {
        disableFocusRipple: true,
      },
      styleOverrides: {
        root: {
          variants: [
            {
              props: { color: 'default' },
              style: { color: 'rgba(0, 0, 0, 0.70)' },
            },
            ...(
              [
                ['default', '#000000', 0.12],
                ['inherit', '#000000', 0.12],
                ['primary', colors.edgeTurquoise[300], 0.3],
                ['secondary', colors.edgeBlue[500], 0.3],
                ['error', colors.red[700], 0.3],
                ['warning', colors.amber[800], 0.3],
                ['info', '#0057b2', 0.3],
                ['success', colors.green[800], 0.3],
              ] as const
            ).map(([color, hue, focusOpacity]) => ({
              props: { color },
              style: {
                '&:hover': { backgroundColor: alpha(hue, 0.04) },
                '&.Mui-focusVisible': { backgroundColor: alpha(hue, focusOpacity) },
              },
            })),
          ],
        },
      },
    },
    // Figma's <Link> master models Color=Primary*/Inherit as two real,
    // single-role tokens (no per-state color variation across
    // Enabled/Hovered/Focused) — see docs/Link_Figma_Web_Audit.md for the
    // Components/Link/* tier rationale versus Drawer/Icons' direct-to-Semantic
    // precedent.
    MuiLink: {
      defaultProps: {
        underline: 'always',
      },
      styleOverrides: {
        root: {
          // Components/Link/Text/Primary, aliasing Brand/Primary/700
          // (#0e837d, the same value as palette.primary.active). Re-aliased
          // from 500 on 2026-10-12: 500 is 3.26:1 on white and fails AA for
          // body-size link text, 700 is 4.6:1.
          color: baseTheme.palette.primary.active,
        },
      },
      variants: [
        {
          props: { color: 'inherit' },
          style: {
            // Components/Link/Text/Inherit, aliasing Semantic/Text/Primary
            // (#212121, same as palette.text.primary). Disclosed as a near
            // match, not exact: Figma's source is a translucent black
            // rgba(0,0,0,0.87), this is its solid composited equivalent,
            // ~0.0006 delta.
            color: baseTheme.palette.text.primary,
          },
        },
      ],
    },
    // List itself carries no distinct EDGE token beyond what
    // MuiListItem/MuiListItemText/MuiListSubheader below already cover —
    // named explicitly so there's nothing to override, only to make
    // explicit, same pattern as MuiFab's own comment above.
    MuiList: {
      styleOverrides: {
        root: {},
      },
    },
    // Figma's own <ListItem> master bakes Hovered/Focus/Selected states
    // directly onto itself (MUI's pre-v5 shape — see
    // docs/List_Figma_Web_Audit.md §3), so these overrides are scoped to
    // MuiListItem itself rather than the MuiListItemButton the current
    // MUI API would normally carry them on. Deliberately scoped here
    // rather than touching the existing global palette.action.hover/
    // focus/selected above: those are an unrelated, pre-existing EDGE
    // customization (teal-tinted) other components already depend on,
    // and List's own Figma-matched values are genuinely different
    // (black-tinted Hover/Focus) — leaking one into the other would
    // regress whichever component didn't ask for the change.
    MuiListItem: {
      styleOverrides: {
        root: {
          '&:hover': {
            // Components/List/ListItem/Hover (literal #000000 @ 4%)
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '&.Mui-focusVisible': {
            // Components/List/ListItem/Focus (literal #000000 @ 12%)
            backgroundColor: 'rgba(0, 0, 0, 0.12)',
          },
          '&.Mui-selected': {
            // Components/List/ListItem/Selected, mirrors Brand/Primary/300
            // (colors.edgeTurquoise[300]) at 8% opacity — MUI's own
            // primary-scoped raw value, not the generic grey action.selected.
            backgroundColor: alpha(colors.edgeTurquoise[300], 0.08),
            // Components/List/ListItem/Selected/Text (Brand/Primary/800)
            // plus the SemiBold body style, same as the Figma Selected state.
            color: colors.edgeTurquoise[800],
            '& .MuiListItemText-primary': { fontWeight: 600 },
            '&:hover': {
              backgroundColor: alpha(colors.edgeTurquoise[300], 0.08),
            },
          },
        },
      },
    },
    // No Figma-approved master exists for MuiListItemButton itself — added
    // for NavigationMenu (src/components/NavigationMenu.tsx), which uses
    // ListItemButton (the modern clickable-row API) rather than the legacy
    // ListItem MuiListItem overrides above target. Mirrors MuiListItem's
    // own Figma-approved values verbatim: NavigationMenu is a navigational
    // list context (black-tinted Hover/Focus, teal-300-at-8% Selected),
    // not a dropdown-menu context, so MuiMenuItem's different teal-300-at-4%
    // Selected value is not the right precedent here.
    MuiListItemButton: {
      styleOverrides: {
        root: {
          '&:hover': {
            // Components/List/ListItem/Hover (literal #000000 @ 4%)
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '&.Mui-focusVisible': {
            // Components/List/ListItem/Focus (literal #000000 @ 12%)
            backgroundColor: 'rgba(0, 0, 0, 0.12)',
          },
          '&.Mui-selected': {
            // Components/List/ListItem/Selected, mirrors Brand/Primary/300
            // (colors.edgeTurquoise[300]) at 8% opacity — MUI's own
            // primary-scoped raw value, not the generic grey action.selected.
            backgroundColor: alpha(colors.edgeTurquoise[300], 0.08),
            // Components/List/ListItem/Selected/Text (Brand/Primary/800)
            // plus the SemiBold body style, same as the Figma Selected state.
            color: colors.edgeTurquoise[800],
            '& .MuiListItemText-primary': { fontWeight: 600 },
            '&:hover': {
              backgroundColor: alpha(colors.edgeTurquoise[300], 0.08),
            },
          },
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        // Semantic/Text/Secondary (#616161, colors.grey[700]) — Figma's
        // disclosed near-match target. Scoped here rather than the
        // global palette.text.secondary above, which is still the older
        // raw rgba(0,0,0,0.6) literal; changing that shared value is out
        // of scope for this pass.
        secondary: {
          color: colors.grey[700],
        },
      },
    },
    MuiListSubheader: {
      styleOverrides: {
        root: {
          // Semantic/Text/Secondary (#616161, colors.grey[700]), same
          // token and same scoping rationale as MuiListItemText above.
          color: colors.grey[700],
        },
      },
    },
    // Verified directly against node_modules/@mui/material/MenuItem/MenuItem.js
    // (v7.3.9): stock hover/selected both key off the shared action/primary
    // palette (action.hover, alpha(primary.main, action.selectedOpacity)),
    // which in this theme resolves teal-tinted — not Figma's approved
    // Components/MenuItem/Hover/BG (black @ 4%) or Selected/BG (Brand/
    // Primary/300 @ 4%, a different shade+opacity than List's own Selected
    // token). Scoped to MuiMenuItem itself rather than the global
    // palette.action.hover/selected above, same reasoning as MuiListItem's
    // own scoping comment. Base label text color already matches
    // (Semantic/Text/Primary === this theme's text.primary); MenuItem's
    // disabled state dims via palette.action.disabledOpacity (an opacity
    // multiply) rather than a discrete color swap the way Figma's
    // Semantic/Text/Disabled does, close enough in rendered effect that no
    // override was added for it.
    // One real live usage exists: ButtonGroup's split-button dropdown
    // (src/app/styleguide/components/button-group/page.tsx, SplitButtonDemo)
    // sets `selected` on the active save-option MenuItem — checked directly,
    // this override does visibly change that dropdown's hover/selected tint
    // (previously teal-500-at-8%/action.hover, now the Figma-approved
    // black-4%/teal-300-at-4%), a deliberate, disclosed change, not a
    // regression.
    MuiMenuItem: {
      styleOverrides: {
        root: {
          '&:hover': {
            // Components/MenuItem/Hover/BG (literal #000000 @ 4%)
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '&.Mui-selected': {
            // Components/MenuItem/Selected/BG, aliases Brand/Primary/300
            // (colors.edgeTurquoise[300]) at 4% opacity.
            backgroundColor: alpha(colors.edgeTurquoise[300], 0.04),
            '&:hover': {
              backgroundColor: alpha(colors.edgeTurquoise[300], 0.04),
            },
          },
        },
      },
    },
    // Verified directly against node_modules/@mui/material/Select/SelectInput.js
    // and NativeSelectInput.js (v7.3.9): the dropdown icon's stock color is
    // theme.palette.action.active (Enabled) / action.disabled (Disabled).
    // Figma's own Select master originally used the raw MUI action/active
    // and action/disabled variables for this exact role too, but this
    // theme's own action.active/disabled (above) are customized to a teal
    // tint and opaque grey respectively for other components' sake, not the
    // translucent-black values Figma's Semantic/Icon/Default (0.70, now
    // aliases Neutral/Black/70 — see the 2026-08 Neutral primitive pass) and
    // the new Components/Select/Icon/Disabled (0.38, still a literal — not
    // one of the discrete Neutral/Black/* steps that pass created, since
    // 38% wasn't yet a value in use anywhere else) resolve to. Underlying OutlinedInput/
    // FilledInput/Input border and fill colors needed no override at all —
    // checked directly against OutlinedInput.js/FilledInput.js/Input.js:
    // 4 of the 6 new Components/Input/* tokens are byte-exact stock MUI
    // defaults (rgba(0,0,0,0.23)/0.06/0.09/0.42), the remaining 2 hover-
    // border values differ only between literal #000000 and this theme's
    // text.primary #212121, an imperceptible delta not worth forcing.
    MuiSelect: {
      styleOverrides: {
        icon: {
          // Semantic/Icon/Default, now aliases Neutral/Black/70 (#000000 @ 70%)
          color: 'rgba(0, 0, 0, 0.70)',
          '&.MuiSelect-disabled': {
            // Components/Select/Icon/Disabled (#000000 @ 38%)
            color: 'rgba(0, 0, 0, 0.38)',
          },
        },
      },
    },
    // Unlike Radio/FAB, this one DOES need explicit overrides — verified
    // directly against node_modules/@mui/material/Rating/Rating.js (v7.3.9):
    // stock root color is a hardcoded '#faaf00' (not an EDGE token, and not
    // byte-identical to Figma's approved #FFB400 either), and the empty-star
    // color comes from theme.palette.action.disabled, which in this theme
    // resolves to the opaque colors.grey[500] above — nothing like Figma's
    // translucent rgba(0,0,0,0.23) outline. Size, however, already matches
    // exactly (small/medium/large -> 18/24/30px, same as the real Figma
    // variants) and needed no override.
    MuiRating: {
      styleOverrides: {
        root: {
          // Components/Rating/Star/Active, literal #FFB400.
          color: '#FFB400',
        },
        iconEmpty: {
          // Components/Rating/Star/Border, literal rgba(0,0,0,0.23),
          // light-mode value only (Figma's own dark-mode value,
          // rgba(255,255,255,0.23), was dropped — this palette collection
          // is single-mode throughout, same disclosed simplification as
          // every other literal token in this pass).
          color: 'rgba(0, 0, 0, 0.23)',
        },
      },
    },
    // <Skeleton>'s Figma set was extracted from an untouched MUI-for-Figma
    // v5.14.0 import and bound to the old action.hover fill (light #000000
    // @4%, dark #FFFFFF @8%). Checked directly against node_modules/@mui/
    // material/Skeleton/Skeleton.js (v7.0.0): stock v7 computes the
    // background as alpha(text.primary, mode === 'light' ? 0.11 : 0.13)
    // instead — a different, newer default. This override forces the v7
    // default back to Figma's approved value rather than the reverse, same
    // treatment as the documented MuiRating deviation above.
    // Components/Skeleton/BG, literal rgba(0,0,0,0.04) — a true gap, no
    // Semantic-tier translucent-tint token exists to alias to (Semantic/
    // Surface/Hover resolves to a solid grey/200, the wrong shape). Same
    // literal already used by 3 sibling Components-tier tokens for the
    // identical reason (Checkbox/Ripple/Default/Hover, List/ListItem/Hover,
    // MenuItem/Hover/BG). Single mode only, matching this file's palette
    // convention — MUI's own dark-mode value (#FFFFFF @8%) has no EDGE-side
    // equivalent yet, a pre-existing gap, not specific to Skeleton.
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(0, 0, 0, 0.04)',
        },
      },
    },
    // <Slider>'s Figma set was extracted from an untouched MUI-for-Figma
    // v5.14.0 import. Checked directly against node_modules/@mui/material/
    // Slider/Slider.js (v7.3.9): almost every visual aspect already matches
    // Figma's approved design with zero divergence, so this override is
    // deliberately small —
    //   - Rail/Track color: stock 'currentColor' resolves through
    //     palette.primary.main / palette.secondary.main, the exact same
    //     values Brand/Primary/500 and Brand/Secondary/500 alias to
    //     (confirmed by matching alias targets before rebinding).
    //   - Disabled fill: stock uses palette.grey[400] — the same underlying
    //     value new Components/Slider/Disabled/Fill aliases via
    //     Neutral/Grey/400 (both are MUI's own default grey scale).
    //   - ValueLabel (tooltip) background: stock uses palette.grey[600],
    //     same value new Components/Slider/Tooltip/Background aliases via
    //     Neutral/Grey/600, for the same reason.
    //   - Mark "active" background: stock uses palette.background.paper,
    //     the same value Semantic/Surface/Paper resolves to (white).
    //   - Medium track's 6px vs rail's 4px is not a Figma-specific
    //     override — stock Track already adds a 1px+1px currentColor
    //     border on top of the inherited 4px height (removed only at
    //     size="small"), producing 6px with no CSS needed to reproduce it.
    // The one real divergence: stock Thumb hover/focus/dragging feedback is
    // a color-tinted alpha(color.main, 0.16) halo; Figma's approved Thumb
    // states show a solid white/paper halo instead (new
    // Components/Slider/Thumb/FocusRing, aliasing Semantic/Surface/Paper)
    // — the same fix Components/Switch/Knob/FocusRing and
    // Components/Fab/Shared/FocusRing already needed. Same spread radii as
    // stock (8px hover/focus, 14px dragging), just recolored, and left
    // color-independent (Figma's ring is flat white regardless of
    // Primary/Secondary) rather than re-deriving per-color like stock does.
    //
    // Track (Figma boolean, default true) is a documentation-only
    // convenience for the real MUI prop it demonstrates — track={false} —
    // already fully implemented by stock Slider.js with no override needed.
    //
    // Inverted (track="inverted") was previously modeled via a
    // TrackDirection INSTANCE_SWAP property on <Slider>, swapping the
    // _SliderTrackSlot sub-component between Normal/Inverted variants. That
    // property was removed 2026-08-18: it had a single shared defaultValue
    // across all 48 non-Range variants (a Figma component-property
    // limitation, not a flaw in the original design intent), so no
    // independent per-variant default was possible, and every real
    // <Slider> instance's properties panel would have permanently shown a
    // Direction toggle. Since track="inverted" is a decision made in code,
    // never by reading a Figma instance's toggle state, the property added
    // ongoing panel clutter with no functional payoff — each of the 48
    // non-Range variants' _SliderTrackSlot now hardcodes its own correct
    // Size+Orientation target directly instead. track="inverted" remains a
    // fully real, already-implemented MUI prop; Figma just no longer has a
    // variant demonstrating it.
    MuiSlider: {
      styleOverrides: {
        thumb: {
          '&:hover, &.Mui-focusVisible': {
            boxShadow: `0px 0px 0px 8px ${baseTheme.palette.background.paper}`,
          },
          '&.Mui-active': {
            boxShadow: `0px 0px 0px 14px ${baseTheme.palette.background.paper}`,
          },
        },
      },
    },
    // Tooltip — Components/Tooltip/Background aliases Neutral/Grey/800
    // (#424242, solid) since 2026-12-10. Stock MUI uses grey[700] at 92%
    // alpha, which read too light over page content (Pay Tool sidebar).
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: colors.grey[800] },
        arrow: { color: colors.grey[800] },
      },
    },
  },
});

export default brandTheme;

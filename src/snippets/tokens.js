// Token export snippets — referenced by the Colors page.

export const cssTokens = `:root {
  /* Parkway — Primary: Atomic Tangerine */
  --pk-tangerine-01: #F9956B;  --pk-tangerine-02: #FAAA89;
  --pk-tangerine-03: #FBBFA6;  --pk-tangerine-04: #FDD5C4;
  --pk-tangerine-05: #FEEAE1;  --pk-tangerine-06: #C77756;
  --pk-tangerine-07: #955940;  --pk-tangerine-08: #643C2B;
  --pk-tangerine-09: #321E15;

  /* Parkway — Secondary: Rich Grey */
  --pk-grey-01: #121212;  --pk-grey-02: #999999;
  --pk-grey-03: #C6C6C6;  --pk-grey-04: #DDDDDD;
  --pk-grey-05: #EFEFEF;  --pk-grey-06: #FBFBFB;
  --pk-grey-07: #BBBBBB;  --pk-grey-08: #868686;
  --pk-grey-09: #444444;  --pk-grey-10: #1F1F1F;
  --pk-grey-11: #171616;  --pk-grey-12: #000000;
  --pk-grey-13: #6B6B6B;  /* secondary text — 5.3:1 on white (WCAG AA) */
  --pk-white-01: #FFFFFF;

  /* Parkway — Alternative: Buff */
  --pk-buff-01: #F2DC8E;  --pk-buff-02: #F5E3A5;
  --pk-buff-03: #F7EABB;  --pk-buff-04: #FAF1D2;
  --pk-buff-05: #FCF8E8;  --pk-buff-06: #C2B072;
  --pk-buff-07: #918455;  --pk-buff-08: #615839;
  --pk-buff-09: #302C1C;

  /* Messaging — one red, one green; both pass WCAG AA (4.5:1) on white and on
     their own tints. They flip in dark mode (see below). */
  --pk-success: #1A7431;
  --pk-error:   #CC0000;

  /* Spacing — 8px base unit */
  --pk-space-1: 8px;   --pk-space-2: 16px;  --pk-space-3: 24px;
  --pk-space-4: 32px;  --pk-space-5: 40px;  --pk-space-6: 48px;
  --pk-space-7: 56px;  --pk-space-8: 64px;

  /* Semantic surfaces — components reference these; they flip in dark mode */
  --pk-surface: var(--pk-white-01);
  --pk-field-bg: var(--pk-white-01);
  --pk-field-bg-disabled: var(--pk-grey-06);
  --pk-border: var(--pk-grey-04);
  --pk-label: var(--pk-grey-09);
  --pk-text: var(--pk-grey-01);
  --pk-text-muted: var(--pk-grey-13);
  --pk-placeholder: var(--pk-grey-13);
  --pk-track-off: var(--pk-grey-04);
  --pk-knob: var(--pk-white-01);
  --pk-toast-bg: var(--pk-grey-11);
  --pk-focus-ring: rgba(249, 149, 107, .20);

  /* Accent text — tangerine for TEXT on light surfaces. Tangerine-01 is only
     2.2:1 on white, so text uses Tangerine-07 (5.5:1). Fills keep Tangerine-01. */
  --pk-accent-text: var(--pk-tangerine-07);
  --pk-accent-text-hover: var(--pk-tangerine-08);
  --pk-accent-text-pressed: var(--pk-tangerine-09);
  /* Accent line — the same brown for thin tangerine indicators (borders, rings,
     carets, small icons) so they reach 3:1. Large fills keep Tangerine-01. */
  --pk-accent-line: var(--pk-tangerine-07);

  /* Radius */
  --pk-radius-xs: 4px;     /* text inputs, dropdown trigger */
  --pk-radius-sm: 6px;     /* checkbox, menu options */
  --pk-radius-md: 8px;     /* mobile buttons, PIN boxes, filters, menus, CTAs */
  --pk-radius-lg: 10px;    /* toast, amount pill, feedback message */
  --pk-radius-pill: 999px; /* desktop buttons, badges, toggles, keys, tabs */

  /* Motion */
  --pk-duration-fast: 150ms;  /* colour, border, background changes */
  --pk-duration-base: 200ms;  /* transforms: carets, knobs, sliding pills */
  --pk-ease: ease;

  /* Elevation — floating overlays only (menus, popovers, modals) */
  --pk-shadow-md: 0 4px 6px -1px rgba(18,18,18,.08), 0 2px 4px -2px rgba(18,18,18,.08);
  --pk-shadow-lg: 0 10px 15px -3px rgba(18,18,18,.08), 0 4px 6px -4px rgba(18,18,18,.08);
  --pk-shadow-xl: 0 20px 25px -5px rgba(18,18,18,.10), 0 8px 10px -6px rgba(18,18,18,.10);

  /* Status badge pairs */
  --pk-badge-success-bg: #E7F7EA;          --pk-badge-success-fg: var(--pk-success);
  --pk-badge-failed-bg:  #FDECEC;          --pk-badge-failed-fg:  var(--pk-error);
  --pk-badge-pending-bg: var(--pk-buff-04); --pk-badge-pending-fg: var(--pk-buff-08);
  --pk-badge-alt-bg:     var(--pk-grey-05); --pk-badge-alt-fg:     var(--pk-grey-09);

  /* Wallet component surfaces (ParkwayWallet Figma) */
  --pk-key-bg: #F0F0F0;                         /* keypad keys */
  --pk-pill-bg: #F4F4F4;                        /* amount pill, default */
  --pk-pill-selected-bg: rgba(249, 149, 107, .10);
  --pk-feedback-error-bg: rgba(255, 0, 0, .10); --pk-feedback-error-fg: var(--pk-error);
  --pk-feedback-success-bg: #DCF5E3;            --pk-feedback-success-fg: var(--pk-success);
  --pk-calendar-weekday: var(--pk-text-muted);
  --pk-calendar-muted: var(--pk-grey-03);       /* out-of-range dates */
  --pk-calendar-selected-bg: var(--pk-tangerine-05);

  /* Transaction filters */
  --pk-filter-type-bg: #F0F0F0;              --pk-filter-type-text: var(--pk-grey-01);
  --pk-filter-stat-bg: var(--pk-grey-06);    --pk-filter-stat-text: var(--pk-grey-09);

  /* Tabs toggle */
  --pk-tabs-toggle-bg: #F9F9F9;
  --pk-tabs-toggle-pill-bg: var(--pk-white-01);
  --pk-tabs-toggle-pill-border: var(--pk-accent-line);
  --pk-tabs-toggle-text: var(--pk-grey-12);
}

/* Dark mode — set data-theme="dark" on <html>. Only the semantic layer (and the
   two messaging colours) flip; the brand palette above stays constant. */
:root[data-theme="dark"] {
  --pk-success: #6BBF74;
  --pk-error: #FF6166;
  --pk-accent-text: var(--pk-tangerine-01);
  --pk-accent-text-hover: var(--pk-tangerine-03);
  --pk-accent-text-pressed: var(--pk-tangerine-04);
  --pk-accent-line: var(--pk-tangerine-01);

  --pk-surface: #161616;
  --pk-field-bg: transparent;
  --pk-field-bg-disabled: transparent;
  --pk-border: #3A3A38;
  --pk-label: #F2F2F0;
  --pk-text: #F2F2F0;
  --pk-text-muted: #999999;
  --pk-placeholder: #999999;
  --pk-track-off: #3A3A38;
  --pk-knob: #FFFFFF;
  --pk-toast-bg: #0E0E0E;
  --pk-focus-ring: rgba(249, 149, 107, .28);

  --pk-badge-success-bg: #16331C;  --pk-badge-success-fg: var(--pk-success);
  --pk-badge-failed-bg:  #3A1D1E;  --pk-badge-failed-fg:  var(--pk-error);
  --pk-badge-pending-bg: #2A2414;  --pk-badge-pending-fg: #D8B86A;
  --pk-badge-alt-bg:     #262626;  --pk-badge-alt-fg:     #A5A5A0;

  --pk-key-bg: #242424;
  --pk-pill-bg: #242424;
  --pk-pill-selected-bg: rgba(249, 149, 107, .16);
  --pk-feedback-error-bg: rgba(255, 97, 102, .14); --pk-feedback-error-fg: var(--pk-error);
  --pk-feedback-success-bg: #16331C;               --pk-feedback-success-fg: var(--pk-success);
  --pk-calendar-weekday: var(--pk-text-muted);
  --pk-calendar-muted: #555552;
  --pk-calendar-selected-bg: rgba(249, 149, 107, .18);

  --pk-filter-type-bg: #242424;           --pk-filter-type-text: var(--pk-white-01);
  --pk-filter-stat-bg: var(--pk-grey-10); --pk-filter-stat-text: var(--pk-white-01);

  --pk-tabs-toggle-bg: #242424;
  --pk-tabs-toggle-pill-bg: #242424;
  --pk-tabs-toggle-pill-border: var(--pk-tangerine-01);
  --pk-tabs-toggle-text: var(--pk-white-01);
}`;

export const tailwindTokens = `// tailwind.config.js — Parkway design tokens
module.exports = {
  theme: {
    extend: {
      colors: {
        tangerine: {
          DEFAULT: "#F9956B", 100: "#FEEAE1", 200: "#FDD5C4",
          300: "#FBBFA6", 400: "#FAAA89", 500: "#F9956B",
          600: "#C77756", 700: "#955940", 800: "#643C2B", 900: "#321E15",
        },
        buff: {
          DEFAULT: "#F2DC8E", 100: "#FCF8E8", 200: "#FAF1D2",
          300: "#F7EABB", 400: "#F5E3A5", 500: "#F2DC8E",
          600: "#C2B072", 700: "#918455", 800: "#615839", 900: "#302C1C",
        },
        ink: {
          DEFAULT: "#121212", 50: "#FBFBFB", 100: "#EFEFEF",
          200: "#DDDDDD", 300: "#C6C6C6", 400: "#BBBBBB",
          500: "#999999", 600: "#868686", 700: "#444444",
          650: "#6B6B6B", 800: "#1F1F1F", 900: "#121212",
        },
        success: "#1A7431",
        error: "#CC0000",
      },
      borderRadius: { xs: "4px", sm: "6px", md: "8px", lg: "10px", pill: "999px" },
      boxShadow: {
        md: "0 4px 6px -1px rgba(18,18,18,.08), 0 2px 4px -2px rgba(18,18,18,.08)",
        lg: "0 10px 15px -3px rgba(18,18,18,.08), 0 4px 6px -4px rgba(18,18,18,.08)",
        xl: "0 20px 25px -5px rgba(18,18,18,.10), 0 8px 10px -6px rgba(18,18,18,.10)",
      },
      transitionDuration: { fast: "150ms", base: "200ms" },
      spacing: { 1: "8px", 2: "16px", 3: "24px", 4: "32px",
                 5: "40px", 6: "48px", 7: "56px", 8: "64px" },
      fontFamily: {
        display: ['"PP Right Gothic"', "sans-serif"],
        sans: ["Manrope", "sans-serif"],
      },
    },
  },
};`;

export const flutterTokens = `// parkway_tokens.dart — Parkway design tokens
import 'package:flutter/material.dart';

abstract class PkColors {
  // Primary — Atomic Tangerine
  static const tangerine01 = Color(0xFFF9956B);
  static const tangerine02 = Color(0xFFFAAA89);
  static const tangerine03 = Color(0xFFFBBFA6);
  static const tangerine04 = Color(0xFFFDD5C4);
  static const tangerine05 = Color(0xFFFEEAE1);
  static const tangerine06 = Color(0xFFC77756);
  static const tangerine07 = Color(0xFF955940);
  static const tangerine08 = Color(0xFF643C2B);
  static const tangerine09 = Color(0xFF321E15);

  // Secondary — Rich Grey
  static const grey01 = Color(0xFF121212);
  static const grey02 = Color(0xFF999999);
  static const grey03 = Color(0xFFC6C6C6);
  static const grey04 = Color(0xFFDDDDDD);
  static const grey05 = Color(0xFFEFEFEF);
  static const grey06 = Color(0xFFFBFBFB);
  static const grey07 = Color(0xFFBBBBBB);
  static const grey08 = Color(0xFF868686);
  static const grey09 = Color(0xFF444444);
  static const grey10 = Color(0xFF1F1F1F);
  static const grey11 = Color(0xFF171616);
  static const grey12 = Color(0xFF000000);
  static const grey13 = Color(0xFF6B6B6B); // secondary text, WCAG AA
  static const white01 = Color(0xFFFFFFFF);

  // Alternative — Buff
  static const buff01 = Color(0xFFF2DC8E);
  static const buff02 = Color(0xFFF5E3A5);
  static const buff03 = Color(0xFFF7EABB);
  static const buff04 = Color(0xFFFAF1D2);
  static const buff05 = Color(0xFFFCF8E8);
  static const buff06 = Color(0xFFC2B072);
  static const buff07 = Color(0xFF918455);
  static const buff08 = Color(0xFF615839);
  static const buff09 = Color(0xFF302C1C);

  // Messaging — light-mode values; use PkSurfaceLight/Dark.success/error to flip
  static const success = Color(0xFF1A7431);
  static const error = Color(0xFFCC0000);
}

// Semantic surfaces — resolve by Theme.of(context).brightness (the dark layer).
abstract class PkSurfaceLight {
  static const field = PkColors.white01;        // background
  static const border = PkColors.grey04;
  static const label = PkColors.grey09;
  static const text = PkColors.grey01;
  static const textMuted = PkColors.grey13;
  static const placeholder = PkColors.grey13;
  static const trackOff = PkColors.grey04;
  static const toast = PkColors.grey11;
  static const surface = PkColors.white01;
  static const success = PkColors.success;
  static const error = PkColors.error;
  static const accentText = PkColors.tangerine07;        // tangerine TEXT on light surfaces
  static const accentTextHover = PkColors.tangerine08;
  static const accentTextPressed = PkColors.tangerine09;
  static const accentLine = PkColors.tangerine07;          // thin tangerine indicators
  // Badges (bg / fg)
  static const badgeSuccessBg = Color(0xFFE7F7EA);
  static const badgeFailedBg = Color(0xFFFDECEC);
  static const badgePendingBg = PkColors.buff04;
  static const badgePendingFg = PkColors.buff08;
  static const badgeAltBg = PkColors.grey05;
  static const badgeAltFg = PkColors.grey09;
  // Transaction filters + tabs toggle
  static const filterTypeBg = Color(0xFFF0F0F0);
  static const filterTypeText = PkColors.grey01;
  static const filterStatBg = PkColors.grey06;
  static const filterStatText = PkColors.grey09;
  static const tabsToggleBg = Color(0xFFF9F9F9);
  static const tabsTogglePillBg = PkColors.white01;
  static const tabsTogglePillBorder = PkColors.tangerine07;
  static const tabsToggleText = PkColors.grey12;
  // Wallet component surfaces
  static const keyBg = Color(0xFFF0F0F0);
  static const pill = Color(0xFFF4F4F4);
  static const pillSelected = Color(0x1AF9956B);       // tangerine @ 10%
  static const feedbackErrorBg = Color(0x1AFF0000);    // red @ 10%
  static const feedbackErrorFg = PkColors.error;
  static const feedbackSuccessBg = Color(0xFFDCF5E3);
  static const feedbackSuccessFg = PkColors.success;
  static const calendarWeekday = PkColors.grey13;
  static const calendarMuted = PkColors.grey03;
  static const calendarSelected = PkColors.tangerine05;
}

abstract class PkSurfaceDark {
  static const field = Color(0x00000000);       // transparent
  static const border = Color(0xFF3A3A38);
  static const label = Color(0xFFF2F2F0);
  static const text = Color(0xFFF2F2F0);
  static const textMuted = Color(0xFF999999);
  static const placeholder = Color(0xFF999999);
  static const trackOff = Color(0xFF3A3A38);
  static const toast = Color(0xFF0E0E0E);
  static const surface = Color(0xFF161616);
  static const success = Color(0xFF6BBF74);
  static const error = Color(0xFFFF6166);
  static const accentText = PkColors.tangerine01;
  static const accentTextHover = PkColors.tangerine03;
  static const accentTextPressed = PkColors.tangerine04;
  static const accentLine = PkColors.tangerine01;
  static const badgeSuccessBg = Color(0xFF16331C);
  static const badgeFailedBg = Color(0xFF3A1D1E);
  static const badgePendingBg = Color(0xFF2A2414);
  static const badgePendingFg = Color(0xFFD8B86A);
  static const badgeAltBg = Color(0xFF262626);
  static const badgeAltFg = Color(0xFFA5A5A0);
  static const filterTypeBg = Color(0xFF242424);
  static const filterTypeText = PkColors.white01;
  static const filterStatBg = PkColors.grey10;
  static const filterStatText = PkColors.white01;
  static const tabsToggleBg = Color(0xFF242424);
  static const tabsTogglePillBg = Color(0xFF242424);
  static const tabsTogglePillBorder = PkColors.tangerine01;
  static const tabsToggleText = PkColors.white01;
  static const keyBg = Color(0xFF242424);
  static const pill = Color(0xFF242424);
  static const pillSelected = Color(0x29F9956B);
  static const feedbackErrorBg = Color(0x24FF6166);
  static const feedbackErrorFg = Color(0xFFFF6166);
  static const feedbackSuccessBg = Color(0xFF16331C);
  static const feedbackSuccessFg = Color(0xFF6BBF74);
  static const calendarWeekday = Color(0xFF999999);
  static const calendarMuted = Color(0xFF555552);
  static const calendarSelected = Color(0x2EF9956B);
}

abstract class PkSpacing {
  static const double s1 = 8, s2 = 16, s3 = 24, s4 = 32,
                      s5 = 40, s6 = 48, s7 = 56, s8 = 64;
}

abstract class PkRadius {
  static const double xs = 4, sm = 6, md = 8, lg = 10, pill = 999;
}

abstract class PkMotion {
  static const fast = Duration(milliseconds: 150); // colour, border, background
  static const base = Duration(milliseconds: 200); // transforms
  static const curve = Curves.ease;
}

abstract class PkShadows {
  static const md = <BoxShadow>[
    BoxShadow(color: Color(0x14121212), blurRadius: 6, spreadRadius: -1, offset: Offset(0, 4)),
    BoxShadow(color: Color(0x14121212), blurRadius: 4, spreadRadius: -2, offset: Offset(0, 2)),
  ];
  static const lg = <BoxShadow>[
    BoxShadow(color: Color(0x14121212), blurRadius: 15, spreadRadius: -3, offset: Offset(0, 10)),
    BoxShadow(color: Color(0x14121212), blurRadius: 6, spreadRadius: -4, offset: Offset(0, 4)),
  ];
  static const xl = <BoxShadow>[
    BoxShadow(color: Color(0x1A121212), blurRadius: 25, spreadRadius: -5, offset: Offset(0, 20)),
    BoxShadow(color: Color(0x1A121212), blurRadius: 10, spreadRadius: -6, offset: Offset(0, 8)),
  ];
}`;

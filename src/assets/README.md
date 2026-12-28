# Branding assets

- `noteninja-logo.png`: existing transparent header logo for dark mode.
- `noteninja-logo-light.png`: transparent header logo for light mode. Only the “Note” lettering is darkened; no CSS color filter is applied to either logo.
- `noteninja-icon.png`: existing browser-tab icon, unchanged.
- `apple-touch-icon-v3.png`: current 180 × 180 iPhone home-screen icon with transparent background and opaque mascot, mask, and eyes. Background transparency restores the ability for iOS to apply its own light/dark background treatment. Appearance is controlled by iOS, not the website theme toggle.
- `apple-touch-icon-v2.png`: previous white-background icon, preserved as a source variant.

The light logo and iPhone icons were edited with the built-in imagegen tool using the existing logo and icon as references. The generated iPhone images were resized to 180 × 180 using macOS `sips`. The current v3 icon preserves its alpha channel; v2 has no alpha channel. The existing source assets are preserved.

After deployment, remove the old iPhone home-screen bookmark and add the site again from Safari. Check the result outside the dimmed long-press menu. iOS appearance settings can also affect icon presentation.

## Imagegen prompts

### Transparent iPhone home-screen icon (current)

Use case: background-extraction. Edit this exact teal ninja musical-note icon. Remove ONLY the outer white background, replacing it with actual alpha=0 transparency. Preserve the mascot shape, pose, size, position, margins, teal colors, dark black mask and bright white eyes unchanged. The eyes are FOREGROUND: keep both eyes SOLID OPAQUE WHITE, not transparent holes. Keep the entire black mask SOLID OPAQUE near-black. All interior mascot pixels must be fully opaque; only edge antialiasing may have partial alpha. Background around and between headband tails and inside the musical flag cutout should be fully transparent. No checkerboard drawn into image, no glow, no halo, no redesign, no text. Square PNG.

### Light header logo

Use case: precise-object-edit. Edit target: existing horizontal NoteNinja header logo. Create a LIGHT MODE variant of this EXACT logo with actual transparent background. Change ONLY the letters 'Note' from white to dark charcoal #202a32. Keep exact word 'NoteNinja', same font, letter shape, slant, spacing, scale, layout and canvas aspect 3:1. Preserve the teal color of the musical-note ninja mascot and 'Ninja' lettering, keep mascot's mask opaque near-black #10181e and eyes solid bright white #ffffff. All foreground parts must be opaque, never translucent. Clean antialiased edges with no speckles, particles, glow, halos or background residue. Preserve original position and overall canvas dimensions 2172 by 724 if possible. Transparent PNG, no background, no redesign.

### iPhone home-screen icon

Use case: precise-object-edit. Edit target: teal ninja musical-note icon. Create an iPhone home screen icon using this exact mascot, same shape, pose and teal color. Place it centered on a SOLID PURE WHITE #ffffff square background, opaque across every pixel. Make ninja mask SOLID OPAQUE near-black #10181e with bright SOLID WHITE #ffffff eyes. Preserve teal head, note stem, flag and headband. Remove surrounding dark glow/halo, do not fade or wash out any foreground. Crisp clean antialiased edges. No lettering. No rounded corners, no border, no device mockup. Leave approximately 10% outer white safety margin. Intended final asset 180 by 180 pixels, export exactly that size if possible. PNG.

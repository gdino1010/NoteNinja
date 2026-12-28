# Branding assets

- `noteninja-logo.png`: existing transparent header logo for dark mode.
- `noteninja-logo-light.png`: transparent header logo for light mode. Only the “Note” lettering is darkened; no CSS color filter is applied to either logo.
- `noteninja-icon.png`: existing browser-tab icon, unchanged.
- `apple-touch-icon-v2.png`: dedicated opaque 180 × 180 iPhone home-screen icon on white. A new filename avoids reusing the previous icon URL.

The light logo and iPhone icon were edited with the built-in imagegen tool using the existing logo and icon as references. The generated iPhone image was resized to 180 × 180 using macOS `sips`; its final PNG has no alpha channel. The existing source assets are preserved.

After deployment, remove the old iPhone home-screen bookmark and add the site again from Safari. Check the result outside the dimmed long-press menu. iOS appearance settings can also affect icon presentation.

## Imagegen prompts

### Light header logo

Use case: precise-object-edit. Edit target: existing horizontal NoteNinja header logo. Create a LIGHT MODE variant of this EXACT logo with actual transparent background. Change ONLY the letters 'Note' from white to dark charcoal #202a32. Keep exact word 'NoteNinja', same font, letter shape, slant, spacing, scale, layout and canvas aspect 3:1. Preserve the teal color of the musical-note ninja mascot and 'Ninja' lettering, keep mascot's mask opaque near-black #10181e and eyes solid bright white #ffffff. All foreground parts must be opaque, never translucent. Clean antialiased edges with no speckles, particles, glow, halos or background residue. Preserve original position and overall canvas dimensions 2172 by 724 if possible. Transparent PNG, no background, no redesign.

### iPhone home-screen icon

Use case: precise-object-edit. Edit target: teal ninja musical-note icon. Create an iPhone home screen icon using this exact mascot, same shape, pose and teal color. Place it centered on a SOLID PURE WHITE #ffffff square background, opaque across every pixel. Make ninja mask SOLID OPAQUE near-black #10181e with bright SOLID WHITE #ffffff eyes. Preserve teal head, note stem, flag and headband. Remove surrounding dark glow/halo, do not fade or wash out any foreground. Crisp clean antialiased edges. No lettering. No rounded corners, no border, no device mockup. Leave approximately 10% outer white safety margin. Intended final asset 180 by 180 pixels, export exactly that size if possible. PNG.

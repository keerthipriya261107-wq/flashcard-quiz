// Central design tokens. Change colours here and the whole app follows.
export const fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semibold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
};

export const palettes = {
  light: {
    primary: '#6C63FF',
    secondary: '#F3F0FF',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#F8F7FF',
    text: '#1E1B4B',
    textMuted: '#6E6A94',
    border: '#E8E5F8',
    success: '#16A34A',
    successSoft: '#DCFCE7',
    danger: '#E5484D',
    dangerSoft: '#FDE8E8',
    onPrimary: '#FFFFFF',
    shadow: '#6C63FF',
  },
  dark: {
    primary: '#8B84FF',
    secondary: '#2A2657',
    background: '#15133A',
    surface: '#1F1C4A',
    surfaceAlt: '#1A1842',
    text: '#F4F3FF',
    textMuted: '#A7A3CF',
    border: '#2E2A5C',
    success: '#34D399',
    successSoft: '#123D2E',
    danger: '#F87171',
    dangerSoft: '#3B1F2E',
    onPrimary: '#FFFFFF',
    shadow: '#000000',
  },
};

export const splashColor = '#1E1B4B';

export const radius = { sm: 10, md: 16, lg: 24, pill: 999 };

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const shadow = (color) => ({
  shadowColor: color,
  shadowOpacity: 0.12,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
});

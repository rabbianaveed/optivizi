// ----------------------------------------------------------------------

export default function Tab (theme) {
  return {
    MuiTab: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            color: theme.palette.secondary.darker,
            fontWeight: 600
          }
        }
      }
    }
  }
}

// ----------------------------------------------------------------------

export default function Input (theme) {
  return {
    MuiInputBase: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': {
            '& svg': { color: theme.palette.text.disabled }
          }
        },
        input: {
          '&::placeholder': {
            opacity: 1,
            color: theme.palette.text.disabled,
            fontSize: '13px'
          },
          padding: '9px 10px !important'
        }
      }
    },
    MuiInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#EBEBEB',
          borderRadius: '100px',
          paddingLeft: '20px',
          paddingRight: '15px'
        },
        underline: {
          '&:before': {
            border: 0
          }
        }
      }
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          paddingTop: '0px !important',
          borderRadius: '10px !important',
          backgroundColor: theme.palette.grey[500_12],
          '&:hover': {
            backgroundColor: theme.palette.grey[500_16]
          },
          '&.Mui-focused': {
            backgroundColor: theme.palette.action.focus
          },
          '&.Mui-disabled': {
            backgroundColor: theme.palette.action.disabledBackground
          }
        },
        underline: {
          '&:before': {
            borderBottomColor: theme.palette.grey[500_56]
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.grey[500_32],
            borderRadius: '5px !important'
          },
          '&.Mui-disabled': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.action.disabledBackground
            }
          },
          borderRadius: '0px !important',
          paddingLeft: '0px 5px !important'
        }
      }
    }
  }
}

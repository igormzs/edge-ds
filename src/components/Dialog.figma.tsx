import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import figma from '@figma/code-connect';

/**
 * Dialog Connection
 * `<Dialog>` (Dialog page, component set 6586:47183) → MUI Dialog.
 * Max Width maps to `maxWidth`. Footer follows `<DialogActions>` Actions=2:
 * Cancel = Outlined, no icon; Confirm = Contained with a check end icon; both Medium.
 */
figma.connect(
  Dialog,
  'https://www.figma.com/design/fLQNXhHQhKBZzWnJGtUcwn/EDGE-Design-System---New?node-id=6586-47183',
  {
    props: {
      maxWidth: figma.enum('Max Width', {
        'extra-small': 'xs',
        small: 'sm',
        medium: 'md',
        large: 'lg',
        'extra-large': 'xl',
      }),
    },
    example: ({ maxWidth }) => (
      <Dialog open maxWidth={maxWidth} fullWidth>
        <DialogTitle>Dialog Title</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This is a description of the dialog content. It can contain text, forms, or other components.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" size="medium">
            Cancel
          </Button>
          <Button variant="contained" size="medium" endIcon={<CheckIcon />}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    ),
  }
);

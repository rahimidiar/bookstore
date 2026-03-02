import { useState } from "react";

import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

function AddBook({ addBook }) {
  const [open, setOpen] = useState(false);
  const [book, setBook] = useState({
    title: "",
    author: "",
    year: "",
    isbn: "",
    price: "",
  });

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setBook({ title: "", author: "", year: "", isbn: "", price: "" });
  };

  const inputChanged = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!book.title || !book.author) return;

    addBook(book);
    handleClose();
  };

  return (
    <>
      <Button variant="outlined" onClick={handleOpen}>
        ADD BOOK
      </Button>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New book</DialogTitle>

        <DialogContent>
          <TextField
            margin="dense"
            label="Title"
            name="title"
            value={book.title}
            onChange={inputChanged}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Author"
            name="author"
            value={book.author}
            onChange={inputChanged}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Year"
            name="year"
            value={book.year}
            onChange={inputChanged}
            fullWidth
          />
          <TextField
            margin="dense"
            label="ISBN"
            name="isbn"
            value={book.isbn}
            onChange={inputChanged}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Price"
            name="price"
            value={book.price}
            onChange={inputChanged}
            fullWidth
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddBook;

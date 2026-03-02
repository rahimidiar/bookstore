import { useEffect, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";

import AddBook from "./AddBook";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import "./App.css";

ModuleRegistry.registerModules([AllCommunityModule]);

const FIREBASE_BASE_URL =
  "https://bookstore-de0e7-default-rtdb.europe-west1.firebasedatabase.app";

function App() {
  const [books, setBooks] = useState([]);

  const fetchBooks = () => {
    fetch(`${FIREBASE_BASE_URL}/books.json`)
      .then((res) => res.json())
      .then((data) => {
        if (!data) {
          setBooks([]);
          return;
        }
        const arr = Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value,
        }));

        setBooks(arr);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = (newBook) => {
    fetch(`${FIREBASE_BASE_URL}/books.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook),
    })
      .then(() => fetchBooks())
      .catch((err) => console.error(err));
  };

  const deleteBook = (id) => {
    fetch(`${FIREBASE_BASE_URL}/books/${id}.json`, { method: "DELETE" })
      .then(() => fetchBooks())
      .catch((err) => console.error(err));
  };

  const [colDefs] = useState([
    { field: "title", sortable: true, filter: true, flex: 1 },
    { field: "author", sortable: true, filter: true, flex: 1 },
    { field: "year", sortable: true, filter: true, width: 120 },
    { field: "isbn", sortable: true, filter: true, width: 160 },
    { field: "price", sortable: true, filter: true, width: 120 },
    {
      headerName: "",
      field: "id",
      width: 90,
      sortable: false,
      filter: false,
      cellRenderer: (params) => (
        <IconButton
          onClick={() => deleteBook(params.value)}
          size="small"
          color="error"
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ]);

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5">Bookstore</Typography>
        </Toolbar>
      </AppBar>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
        <AddBook addBook={addBook} />
      </div>

      <div
        className="ag-theme-quartz"
        style={{ height: 500, width: 900, margin: "16px auto" }}
      >
        <AgGridReact rowData={books} columnDefs={colDefs} />
      </div>
    </>
  );
}

export default App;

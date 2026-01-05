package com.examplestore.bookinventoryapp.controller;

import com.examplestore.bookinventoryapp.model.Book;
import com.examplestore.bookinventoryapp.service.BookService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService service;

    public BookController(BookService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.addBook(book));
    }

    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks() {
        return ResponseEntity.ok(service.getAllBooks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Book> getBook(@PathVariable Long id) {
        return ResponseEntity.ok(service.getBook(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Book>> searchByAuth(@RequestParam String author)
    {
        List<Book> books= service.searchByAuth(author);
        return ResponseEntity.ok(books);
    }
}


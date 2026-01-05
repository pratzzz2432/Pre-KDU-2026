package com.examplestore.bookinventoryapp.service;

import com.examplestore.bookinventoryapp.model.Book;
import com.examplestore.bookinventoryapp.repository.BookRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    private final BookRepository repository;

    public BookService(BookRepository repository) {
        this.repository = repository;
    }

    public Book addBook(Book book) {
        return repository.save(book);
    }
    public List<Book> getAllBooks() {
        return repository.findAll();
    }
    public List<Book> searchByAuth(String author){
        return repository.findByAuth(author);
    }
    public Book getBook(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }
}

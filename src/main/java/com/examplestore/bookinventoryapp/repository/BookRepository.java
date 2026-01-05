package com.examplestore.bookinventoryapp.repository;

import com.examplestore.bookinventoryapp.model.Book;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public class BookRepository {

    private final Map<Long, Book> storage = new HashMap<>();
    private Long currentId = 1L;

    public Book save(Book book) {
        book.setId(currentId++);
        storage.put(book.getId(), book);
        return book;
    }

    public Optional<Book> findById(Long id) {
        return Optional.ofNullable(storage.get(id));
    }

    public List<Book> findAll() {
        return new ArrayList<>(storage.values());
    }

    public List<Book> findByAuth(String author){
        return storage.values().stream()
                .filter(book ->book.getAuthor()!=null && book.getAuthor().equalsIgnoreCase(author) )
                .toList();
    }
}

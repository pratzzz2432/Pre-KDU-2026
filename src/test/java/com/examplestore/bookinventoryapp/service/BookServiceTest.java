package com.examplestore.bookinventoryapp.service;

import com.examplestore.bookinventoryapp.model.Book;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class BookServiceTest {

    @Autowired
    private BookService bookService;
    @Test
    void shouldAddBookSuccessfully() {
        Book book = new Book();
        book.setTitle("Clean Code");
        book.setAuthor("Robert Martin");
        book.setPrice(new BigDecimal("499"));

        Book savedBook = bookService.addBook(book);

        assertNotNull(savedBook.getId());
    }
    @Test
    void shouldFetchBookById() {
        Book book = new Book();
        book.setTitle("Effective Java");
        book.setAuthor("Joshua Bloch");
        book.setPrice(new BigDecimal("699"));

        Book savedBook = bookService.addBook(book);

        Book fetchedBook = bookService.getBook(savedBook.getId());

        assertEquals("Effective Java", fetchedBook.getTitle());
    }
    @Test
    void shouldThrowExceptionWhenBookNotFound() {
        assertThrows(RuntimeException.class, () -> {
            bookService.getBook(999L);
        });
    }
    @Test
    void shouldStoreCorrectBookPrice() {
        Book book = new Book();
        book.setTitle("Design Patterns");
        book.setAuthor("GoF");
        book.setPrice(new BigDecimal("899"));

        Book savedBook = bookService.addBook(book);

        assertEquals(new BigDecimal("899"), savedBook.getPrice());
    }

}

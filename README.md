# Database Exercises - StreamFlix

## 1. SQL Queries

### Query 1: Show All Content with Categories

SELECT content.content_id, content.title, category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id;

### Query 2: Top Performers - Sorted by Popularity

SELECT title, rating, views_in_millions
FROM content
ORDER BY views_in_millions DESC;

---

### Query 3: Category Analytics - Average Rating per Category

SELECT category.category_name, AVG(content.rating) AS average_rating
FROM content
JOIN category
ON content.category_id = category.category_id
GROUP BY category.category_name;

---

### Query 4: High-Rated Content with Filters

SELECT content.title, content.rating, content.views_in_millions, category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id
WHERE content.rating > 8.5
AND content.views_in_millions > 100;

---

### Query 5: Index Demonstration

EXPLAIN ANALYZE
SELECT content.content_id, content.title, category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id;

CREATE INDEX idx_category_id ON content(category_id);

EXPLAIN ANALYZE
SELECT content.content_id, content.title, category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id;
## Index Explanation

In my case, after adding the index, the execution time did not reduce because the table contains only a few records. When the dataset is very small, the database can already scan everything very fast, so the index does not make a big difference. Indexes show their real power when the table contains thousands or millions of records, where searching without an index would be very slow.(As shown in the below screenshot of query 5)


---

## 2. Screenshots of Results

- Screenshot for Query 1: `screenshots/query1.png`
- Screenshot for Query 2: `screenshots/query2.png`
- Screenshot for Query 3: `screenshots/query3.png`
- Screenshot for Query 4: `screenshots/query4.png`
- Screenshot for Query 5: `screenshots/query5.png`

---

## 3. Concept Questions (The 3 Why’s)

### Why #1: Why do we use Foreign Keys?

Foreign keys are used to make sure that data stays correct and connected between tables. For example, if someone tries to insert a content record with a `category_id` that does not exist (like 999), the database will stop it. This prevents wrong or invalid data from entering the system.

---

### Why #2: Why is ACID important for this database?

ACID is important because many users can use the platform at the same time. Imagine 1000 users watching the same show and the view count is getting updated again and again. ACID makes sure that every update happens safely and correctly. Without ACID, some updates could be missed, the view count could become wrong, or the database could end up in a broken state.

---

### Why #3: Why would we create an index on category_id?

An index is created to make searching faster. When the StreamFlix homepage loads, it needs to quickly fetch movies, series, or documentaries based on category. Instead of checking every single row one by one, the index lets the database directly jump to the required data. This makes the website faster and gives users a smooth experience.

---


## 4. Real-World Connection

This exercise reflects real tasks performed in companies like Netflix, Amazon Prime, and Disney+.

- **JOIN queries** are used to combine content and categories just like Netflix shows movies with their genres.
- **Average functions (AVG)** are used by managers to understand which type of content users like the most.
- **Indexes** are used to make applications fast when millions of users are using them.
- **ACID properties** protect the data when many people are watching and interacting at the same time.



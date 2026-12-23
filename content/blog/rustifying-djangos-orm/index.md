---
title: "Rustifying Django’s ORM"
date: "2026-12-23"
featured: true
tags: ["django", "rust", "python", "performance", "benchmarks"]
description: "Fetching a book by its primary key was twice as fast in my Rust port. Adding select_related() made it slower than Django. I wanted to find out why."
---

<img src="/joined-pages.png" width="164" height="164" alt="Two book pages joined at the spine" />

I had two IPython shells open today and was pretty happy with the numbers I was getting for a simple query to fetch a book by its primary key.

```python
Book.objects.get(pk=50000)
```

Django took 133 microseconds. My Rust implementation took 60.1 microseconds.

Then I made a small change. I asked for the author as well.

```python
Book.objects.select_related("author").get(pk=50000)
```

Django took 216 microseconds. Rust took 271 microseconds.

So much for making the ORM faster by rewriting it in Rust. :)

## What am I trying to do?

Earlier this year, I wrote about adding a Rust extension to `json2xml`. I've been trying something similar with Django's ORM. I want to be able to use my existing models, managers and QuerySets and have the ORM do less work for each query. I'd be quite happy if the only change I had to make to an application was to enable the extension.

To try this out, I created two small Django projects using `uv`. One uses stock Django and the other loads the Rust port using PyO3. Both talk to the same PostgreSQL database with 100,000 books and 1,000 authors.

## Where was the time going?

Both versions generated the same SQL. The database call took about 82 microseconds in one case and 83 microseconds in the other. Most of the difference was in preparing the query and generating the SQL.

The interesting bit was what happened before we hit the database. I counted 9 calls to our Python wrappers for a cached primary key lookup. Adding `select_related("author")` took that number to 248.

We had already optimized the first query. The moment I asked for the author, we were back to figuring out the join and compiling the same SQL over and over again.

Now, if I fetch book 1 and then book 2, what has changed? The value of the primary key. Why should I figure out how to join the author table all over again?

## What changed?

I let the existing compiler do the work the first time and reused the SQL and column mapping for subsequent lookups. Each call still goes to PostgreSQL and creates fresh objects.

My favourite test for this change updates a book's author inside a transaction, reads the book again and then rolls the transaction back. The next read has to give me the original author. A fast query that gives me the wrong author is of no use to me.

With the change in place, I restarted both shells and ran the same queries again. Fetching the book and its author now took about 44% less time than it did with stock Django.

| Query | Django | Rust |
| --- | ---: | ---: |
| Fetch a book by primary key | 129 µs | 62.3 µs |
| Fetch the book and its author | 217 µs | 122 µs |
| Repeat the joined lookup for 500 different books | 110 ms | 61.5 ms |

These are warm reads on my Mac using Django 6.1.4, Python 3.13.17 and PostgreSQL 18.7. The last row is 500 individual queries. In an application, if I already had all 500 IDs, I'd use `pk__in` and fetch them together.

## What's next?

The first lookup still has to compile the join. The optimization currently handles one explicit forward foreign key. I want to see how far I can take this with filters and multiple joins, and how much of a difference it makes to a complete Django request.

The project is still private. I'll make it public once I'm happy with the correctness and performance.

(function (global) {
  'use strict';

  global.GRADE1_APP = global.GRADE1_APP || {
    books: [],
    bonusBooks: [],

    registerBook: function (book) {
      if (!book || !book.id) return;
      if (book.category === 'bonus') {
        this.bonusBooks = this.bonusBooks.filter(function (b) { return b.id !== book.id; });
        this.bonusBooks.push(book);
        this.bonusBooks.sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
      } else {
        this.books = this.books.filter(function (b) { return b.id !== book.id; });
        this.books.push(book);
        this.books.sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
      }
    },

    getAllBooks: function () {
      return this.books.concat(this.bonusBooks);
    },

    getSearchableBooks: function () {
      return this.books.concat(this.bonusBooks);
    },

    getBookById: function (bookId) {
      var all = this.getAllBooks();
      for (var i = 0; i < all.length; i++) {
        if (all[i].id === bookId) return all[i];
      }
      return null;
    },

    getChapterById: function (bookId, chapterId) {
      var book = this.getBookById(bookId);
      if (!book || !book.chapters) return null;
      for (var i = 0; i < book.chapters.length; i++) {
        if (book.chapters[i].id === chapterId) return book.chapters[i];
      }
      return null;
    }
  };
})(window);

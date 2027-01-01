const myLibrary = [];

class Book {

  constructor (title ,author ,pages ,read ,id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
  }

  changeReadStatus () {
    if (this.read === true) {
      this.read = false ;
    } else {
      this.read = true ;
    }
  }

}

function addBookToLibrary (title ,author ,pages ,read) {
  const newBook = new Book(title ,author ,pages ,read ,crypto.randomUUID());
  myLibrary.push(newBook);
}

addBookToLibrary('Harry Potter','JK rowling','589',true);
addBookToLibrary('The Alchemist','Paulo Coelho','302', false);

const mainContainer = document.querySelector('.book-grid');
const frag = document.createDocumentFragment();

function displayBooks () {
  for (let book of myLibrary) {
    frag.append(createBookCard(book));
  }
  mainContainer.replaceChildren();
  mainContainer.append(frag);
}

displayBooks();

function createBookCard (book) {
  const bookCard = document.createElement('div');
  bookCard.setAttribute('data-id',book.id);
  bookCard.className = 'book-card';

  const bookCardTitle = document.createElement('h2');
  bookCardTitle.textContent = book.title;

  const bookCardAuthor = document.createElement('p');
  bookCardAuthor.textContent = `Author : ${book.author}`;

  const bookCardPages = document.createElement('p');
  bookCardPages.textContent = `Number of Pages : ${book.pages}`;
  
  const bookCardReadStatus = document.createElement('p');
  book.read === true ? bookCardReadStatus.textContent = 'Already read' : bookCardReadStatus.textContent = 'Not read yet';

  const bookCardRemoveBtn = document.createElement('button');
  bookCardRemoveBtn.textContent = 'Remove';
  bookCardRemoveBtn.setAttribute('data-id',book.id);
  bookCardRemoveBtn.className = 'book-card-btn';
  bookCardRemoveBtn.addEventListener('click', () => {
    const index = myLibrary.findIndex(u => u.id === bookCardRemoveBtn.getAttribute('data-id'));
    if (index !== -1) myLibrary.splice(index, 1);
    const el = document.querySelector(`[data-id='${bookCardRemoveBtn.getAttribute('data-id')}']`);
    el.remove();
  });

  const bookCardChangeReadStatus = document.createElement('button');
  bookCardChangeReadStatus.className = 'book-card-btn';
  book.read === true ? bookCardChangeReadStatus.textContent = 'Mark as unread' : bookCardChangeReadStatus.textContent = 'Mark as read';
  bookCardChangeReadStatus.addEventListener('click', () => {
     book.changeReadStatus();
     book.read === true ? bookCardChangeReadStatus.textContent = 'Mark as unread' : bookCardChangeReadStatus.textContent = 'Mark as read';
     book.read === true ? bookCardReadStatus.textContent = 'Already read' : bookCardReadStatus.textContent = 'Not read yet';
  });

  bookCard.append(bookCardTitle ,bookCardAuthor ,bookCardPages ,bookCardReadStatus ,bookCardRemoveBtn ,bookCardChangeReadStatus);
  return bookCard;
}

const newBookSubmitBtn = document.querySelector('.new-book-submit-btn');
newBookSubmitBtn.addEventListener('click' ,addBookBtn);

const dialog = document.querySelector('.form-pop-up');
const form = document.querySelector('.new-book-form');
const newBookTitle = document.querySelector('#new-book-title');
const newBookAuthor = document.querySelector('#new-book-author');
const newBookPages = document.querySelector('#new-book-pages');
const newBookReadStatus = document.querySelector('#new-book-read-status');

function addBookBtn (event) {
  if (newBookTitle.value!='' && newBookAuthor.value!='' && newBookPages.value!='') {
    addBookToLibrary(newBookTitle.value ,newBookAuthor.value ,newBookPages.value ,newBookReadStatus.checked);
    displayBooks();
    dialog.close();
    form.reset();
  }
  event.preventDefault();
}
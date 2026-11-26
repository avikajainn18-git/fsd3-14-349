// function must return single element
// <> </> : fragements can be used to group multiple elements
// component: any JS function returns HTML directly
// component can be called as HTML tag
// component's first letter must be capital
// the tag must be closed


function Hello(args) {
  return (
    <>
      <img src = {args.imageUrl} alt = {args.name} />
      <h1>{args.name}</h1> 
      <h2>Rs. {args.price}</h2>
      <h3>Author: {args.author}</h3>

    </>
  );
}



export default function App() {
  const books = [
  {
    "name": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "price": 299,
    "rating": 4.5,
    "imageUrl": "https://covers.openlibrary.org/b/title/The%20Great%20Gatsby-L.jpg"
  },
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 499,
    "rating": 4.8,
    "imageUrl": "https://covers.openlibrary.org/b/title/Atomic%20Habits-L.jpg"
  },
  {
    "name": "It Ends with Us",
    "author": "Colleen Hoover",
    "price": 399,
    "rating": 4.2,
    "imageUrl": "https://covers.openlibrary.org/b/title/It%20Ends%20with%20Us-L.jpg"
  },
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 250,
    "rating": 4.6,
    "imageUrl": "https://covers.openlibrary.org/b/title/The%20Alchemist-L.jpg"
  },
  {
    "name": "Harry Potter and the Philosopher's Stone",
    "author": "J.K. Rowling",
    "price": 450,
    "rating": 4.9,
    "imageUrl": "https://covers.openlibrary.org/b/title/Harry%20Potter%20and%20the%20Philosopher%27s%20Stone-L.jpg"
  },
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 350,
    "rating": 4.7,
    "imageUrl": "https://covers.openlibrary.org/b/title/The%20Psychology%20of%20Money-L.jpg"
  },
  {
    "name": "Pride and Prejudice",
    "author": "Jane Austen",
    "price": 199,
    "rating": 4.6,
    "imageUrl": "https://covers.openlibrary.org/b/title/Pride%20and%20Prejudice-L.jpg"
  },
  {
    "name": "The Silent Patient",
    "author": "Alex Michaelides",
    "price": 379,
    "rating": 4.3,
    "imageUrl": "https://covers.openlibrary.org/b/title/The%20Silent%20Patient-L.jpg"
  },
  {
    "name": "Ikigai",
    "author": "Héctor García and Francesc Miralles",
    "price": 299,
    "rating": 4.4,
    "imageUrl": "https://covers.openlibrary.org/b/title/Ikigai-L.jpg"
  },
  {
    "name": "1984",
    "author": "George Orwell",
    "price": 229,
    "rating": 4.7,
    "imageUrl": "https://covers.openlibrary.org/b/title/1984-L.jpg"
  }
]
  return (
    <>
    <h1>Hello React</h1>
      <Hello name = "Let us C" price = "355" author = "Yashwant Kanitkar" />
      <Hello name="Five Survive" price="80" author="Holly Jackson" />
      
      {
        books.map((item) => <Hello{...item }/>)
      }
    </>
  );
}
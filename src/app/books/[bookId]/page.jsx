export const generateStaticParams =async()=>{
    const res = await fetch('http://localhost:5000/books');
    const books = await res.json();

    return books.slice(0,3).map(book => ({bookId: book.id}));

} 



const BookDetails = async ({ params }) => {
  const { bookId } = await params;
  console.log(bookId);

  const res = await fetch(`http://localhost:5000/books/${bookId}`)
  const book = await res.json();
  console.log(book);
  return (
    <div className="card bg-base-100 card-sm shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{book.title}</h2>

        <div className="justify-end card-actions">
          <p>{book.author}</p>
          <p>{book.price}</p>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

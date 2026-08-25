"use client";

import { useState, useEffect, ChangeEvent } from "react"
import BarcodeComp from "./components/barcode"
import RentalButton from "./components/rentalButton";
import EditButton from "./components/editButton";
import RegisterButton from "./components/registerButton";



// async function getBooks(url : string) {
//   try{
//     const res = await fetch(url, { next: { revalidate: 60 } })
//     const books = await res.json()
//     return books
//   } catch (error) {
//     console.log(error)
//   }
// }

// conver this string 2023-06-08T00:00:00.000Z to this 2023-06-08
// '2023-06-08T00:00:00.000Z'.split('T')[0]


export default function Home() {
  const [books, setBooks] = useState<any>([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [firstLoad, setFirstLoad] = useState(true)
  const [userFilter, setUserFilter] = useState(false)
  const [rentedFilter, setRentedFilter] = useState(false)

  const [rentedbyName, setRentedbyName] = useState("")

  const [isNextPage, setIsNextPage] = useState(false)
  const [isPreviousPage, setIsPreviousPage] = useState(false)

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const fetchBooks = async () => {
      setLoading(true);
      setBooks([]);
      const res = await fetch(`http://127.0.0.1:3000/api?page=${page}&search=${search}&usercode=${userFilter}&rented=${rentedFilter}`);
      const books = await res.json();
      setBooks(books);

      const res2 = await fetch(`http://127.0.0.1:3000/api?page=${page + 1}&search=${search}&usercode=${userFilter}&rented=${rentedFilter}`);
      const books2 = await res2.json();
      if (books2.length > 0) {
        setIsNextPage(true)
      } else {
        setIsNextPage(false)
      }

    };

    const delayedFetchBooks = () => {
      timeoutId = setTimeout(fetchBooks, 300);
    };

    if (firstLoad) {
      fetchBooks();
      setFirstLoad(false);
    }
    else {
      delayedFetchBooks();
    }

    return () => {
      clearTimeout(timeoutId);
    };
  }, [page, search, userFilter, rentedFilter]);


  const doPrevious = () => {
    setPage(page - 1)
  }

  const doNext = () => {
    setPage(page + 1)
  }

  const dosearch = (e: ChangeEvent<HTMLInputElement>) => {
    setPage(1)
    setSearch(e.target.value)

  }
  const getname = (by: string) => {
    const fetchName = async () => {
      const res = await fetch(`http://127.0.0.1:3000/api/user?code=${by}`);
      const data = await res.json();

      if (data.length === 0) {
        setRentedbyName("Unknown User")
      }
      else {
        setRentedbyName(data[0].username)
      }
    }
    fetchName()
    return rentedbyName
  }

  return (
    <>
      <div className="bg-white">
        {/* search bar */}

        <div className="grid grid-flow-col items-center p-2">
          <span className="font-bold">FDI DAT 2 by Paul & Thomas</span>
          <div className="flex justify-end mr-5"><RegisterButton /></div>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => dosearch(e)}
            className="border border-gray-300 rounded-l py-2 px-4 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <div>
          <label className="ml-2">
            <input
              type="checkbox"
              checked={userFilter}
              onChange={(e) => setUserFilter(!userFilter)}
              className="mr-1"
            />
            User Filter
          </label>

          <label className="ml-2">
            <input
              type="checkbox"
              checked={rentedFilter}
              onChange={(e) => setRentedFilter(!rentedFilter)}
              className="mr-1"
            />
            Show Rented Only
          </label>

          </div>
        </div>
      </div>

      <div className="flex flex-col items-center">
        {books && books.map((book: any) => (
          <div
            key={book.id}
            className="flex w-full sm:w-1/2 md:w-1/2 lg:w-1/2 xl:w-8/12 bg-white my-4 rounded-lg shadow-xl border-gray-200"
          >
            <div className="flex items-center justify-center w-24 h-24 my-auto p-4">
              <div className="flex items-center justify-center bg-gray-200 w-16 h-16 rounded-full overflow-hidden animate-heartbeat">
                {book.rented === false ? (
                  
                  <div className="w-10 h-10 rounded-full bg-green-500"></div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-red-500"></div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-center flex-grow p-4">
              <div className="">
                <h1 className="text-lg font-bold text-start">{book.title}</h1>
                {book.author !== " " ? (
                  <h1 className="text-sm italic text-start">{book.author}</h1>
                ) : (
                  <h1 className="text-sm italic text-start">Unknown Author</h1>
                )}
              </div>

              <div className="mt-5">
                {book.rented === false ? (<div></div>) : (<div>
                  <h1 className="text-sm text-start">Rented by : {getname(book.by)}</h1>
                  <span className="italic text-red-500">Have to be returned on {book.available_on.split('T')[0]}</span>
                </div>)}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center space-y-5">
              <RentalButton book={book} />
              <EditButton book={book} />
            </div>

            <div className="flex flex-col justify-center p-4">
              <BarcodeComp value={book.bar_code} />
              <h1 className="text-sm text-center">{book.isbn}</h1>
            </div>

          </div>
        ))}
      </div>

      <div className="flex justify-around items-center">
        <div>
          {page > 1 ? (
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={doPrevious}>
              Previous
            </button>
          ) : (<div></div>)}
        </div>
        <span className="text-lg font-bold">
          Page {page}
        </span>
        <div>
          {isNextPage ? (
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={doNext}>
              Next
            </button>
          ) : (<div></div>)}
        </div>
      </div>








    </>
  )
}

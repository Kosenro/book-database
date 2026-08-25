"use client"
import PropTypes, { InferProps } from 'prop-types';
import { useState } from 'react';
import { FaBookmark, FaRegBookmark } from 'react-icons/fa';

interface Book {
  id: number;
  title: string;
  author: string;
  rented: boolean;
  by: string;

}

type RentalButtonProps = {
  book: Book;
};


const RentalButton = ({ book }: RentalButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [userCode, setUserCode] = useState("");
  const handleButtonClick = () => {
    setIsOpen(true);
  };

  const handleModalClose = () => {
    setIsOpen(false);
  };

  const handleRent = async () => {
    const auth = await fetch(`http://127.0.0.1:3000/api/user?code=${userCode}`);
    const authData = await auth.json();

    if (authData.length === 0) {
      alert("Invalid User Code");
      setIsOpen(false);
    } else {
      // post to /api/bookuser with body like { user_code : userCode, book_id : book.id }
      // and then close the modal
      const res = await fetch(`http://127.0.0.1:3000/api/bookuser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ user_code: userCode, book_id: book.id }),
      });
      setIsOpen(false);

    }
    setIsOpen(false);
  }

  const handleReturn = async () => {
    const auth = await fetch(`http://127.0.0.1:3000/api/user?code=${userCode}`);
    const authData = await auth.json();
    if (authData.length === 0) {
      alert("Invalid User Code");
      setIsOpen(false);
    } else {
      if (authData[0].code === book.by) {
        const res = await fetch(`http://127.0.0.1:3000/api/bookuser?id=${book.id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
        });
      }
      setIsOpen(false);
    }
  }

  return (
    <div>
      {book.rented === false ? (
        <button
          className="flex items-center bg-transparent border border-gray-500 text-gray-500 font-semibold py-2 px-4 rounded-full transition duration-300 hover:bg-gray-500 hover:text-white"
          onClick={handleButtonClick}
        >
          <FaRegBookmark className="mr-2" />
          Rent
        </button>
      ) : (
        <button
          className="flex items-center bg-transparent border border-gray-500 text-gray-500 font-semibold py-2 px-4 rounded-full transition duration-300 hover:bg-gray-500 hover:text-white"
          onClick={handleButtonClick}
        >
          <FaBookmark className="mr-2" />
          Return
        </button>
      )}
      {isOpen && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-4">
            {/* Modal content */}
            <h1>{book.rented === false ? 'Rent Modal' : 'Return Modal'}</h1>
            <div className="mb-4">

              {book.rented === false ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700">User Code</label>
                  <input
                    type="text"
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                  />
                  <div className='flex justify-between'>
                    <button
                      className="bg-gray-500 text-white py-2 px-4 rounded-full mt-4"
                      onClick={handleModalClose}
                    >
                      Close
                    </button>
                    <button
                      className="bg-blue-500 text-white px-4 py-2 rounded-full mt-4 hover:bg-blue-600"
                      onClick={handleRent}
                    >
                      Rent
                    </button>
                  </div>
                </div>
              ) :
                (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">User Code</label>
                    <input
                      type="text"
                      value={userCode}
                      onChange={(e) => setUserCode(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                    />
                    <span className='italic mt-2'>Are you sure you want to free this book ?</span>
                    <div className='flex justify-between'>
                      <button
                        className="bg-gray-500 text-white py-2 px-4 rounded-full mt-4"
                        onClick={handleModalClose}
                      >
                        Close
                      </button>
                      <button className='bg-red-500 text-white px-4 py-2 rounded-full mt-4 hover:bg-red-600"' onClick={handleReturn}>Return</button>
                    </div>
                  </div>
                )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

RentalButton.propTypes = {
  rented: PropTypes.object.isRequired,
} as InferProps<RentalButtonProps>;

export default RentalButton;

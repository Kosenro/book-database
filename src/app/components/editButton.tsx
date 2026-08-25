"use client";
import { use, useState } from 'react';
import { FaPencilAlt } from 'react-icons/fa';
import PropTypes, { InferProps } from 'prop-types';


interface Book {
    id: number;
    title: string;
    author: string;
    rented: boolean;
    by: string;

    }

type EditButtonProps = {
    book: Book;
  };
  

const EditButton = ({ book }: EditButtonProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleButtonClick = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [rented, setRented] = useState(book.rented);
  const [by, setBy] = useState(book.by);
  const [userCode, setUserCode] = useState("");

  const handleEdit = async () => {


    const auth = await fetch(`http://127.0.0.1:3000/api/user?code=${userCode}`);
    const authData = await auth.json();
    if (authData.length === 0) {
        alert("Invalid Administrator Code");
        setModalOpen(false);
    } else {
      if (authData[0].role_id === 2) {
        // do a PUT request to /api/book/:${book.id}
        // with a body like { "title": "new title", "author": "new author"}
        // and then close the modal
        const res = await fetch(`http://127.0.0.1:3000/api/book?id=${book.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ title, author, rented }),
        });
        setModalOpen(false);
        } else 
        {
          alert("You are not an administrator")
          setModalOpen(false);
        }
      }
    };

  return (
    <>
      <button
        className="flex items-center bg-transparent border border-gray-500 text-gray-500 font-semibold py-2 px-4 rounded-full transition duration-300 hover:bg-gray-500 hover:text-white"
        onClick={handleButtonClick}
      >
        <FaPencilAlt className="mr-2" />
        Edit
      </button>

      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
          <div className="bg-white p-4 rounded-lg z-10">
            <h2 className="text-lg font-bold mb-2">Edit Book</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Author</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
              />
            </div>

            

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Rented</label>
              <select
                value={rented ? 'true' : 'false'}
                onChange={(e) => setRented(e.target.value === 'true')}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
              >
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Rented By</label>
              <input
                type="password"
                value={by}
                onChange={(e) => setBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Administrator Code</label>
              <input
                type="text"
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
              />
            </div>

            <div className="flex justify-between">
              <button
                className="bg-gray-500 text-white px-4 py-2 rounded-full hover:bg-gray-600"
                onClick={handleCloseModal}
              >
                Cancel
              </button>
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600"
                onClick={handleEdit}
              >
                Save Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

EditButton.propTypes = {
    rented: PropTypes.object.isRequired,
  } as InferProps<EditButtonProps>;


export default EditButton;

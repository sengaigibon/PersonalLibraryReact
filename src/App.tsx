import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';
import * as Api from './Api';

interface Book {
  id: number,
  title: string,
  author: string,
}

export function BookData({title, author}: {title: string, author: string}) {
    return (
        <p>Title: {title} | Author: {author} </p>
    );
}

function PageSelector({currentPage, lastPage, onChange}: {
    currentPage: number, 
    lastPage: number, 
    onChange: (page: number) => void
}) {
    
    const options = [];
    for (let i: number = 1; i <= lastPage; i++) {
        options.push(<option key={i} value={i}>{i}</option>);
    }

    return (
        <div>
            <label>Page: </label>
            <select
                value={currentPage}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(parseInt(e.target.value))}
            >
                {options}
            </select>
        </div>
    );
    
}

function App() {
    const [books, setBooks] = useState<Book[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1)
    
    useEffect(() => {
        const response: Promise<any> = Api.fetchBooksByPage(currentPage);
        response.then((data) => {
            setBooks(data.member);
            let lastPage: string = data.view.last;
            let match = lastPage.match(/page=(\d+)/);
            setLastPage(parseInt(match ? match[1] : '1'));
        })
        .catch((error) => {
            console.error('Error:', error);
        });

    }, [currentPage]);
    
    return (
        <div>
            <h2>Simple books list view.</h2>

            <PageSelector currentPage={currentPage} lastPage={lastPage} onChange={setCurrentPage}/>
            
            {books.length > 0 ? (
                books.map((book) => (
                    <BookData key={book.id} title={book.title} author={book.author}/>
                ))
            ) : (
                <p>Loading books...</p>
            )}
        </div>
    )
}

export default App
